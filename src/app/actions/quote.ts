"use server";

import { getDb } from "@/lib/db";
import { quoteRequests, QUOTE_STATUS_NEW } from "@/lib/db/schema";
import { quoteInterests, formatPhonesForMessage } from "@/lib/data";
import { getClientIp } from "@/lib/ip";
import { isValidPhone } from "@/lib/phone";
import { and, eq, or } from "drizzle-orm";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";

export type QuoteFormState = {
  success: boolean;
  message: string;
  duplicate?: boolean;
  errors?: Record<string, string[]>;
};

const duplicateMessage = `Your request is already present. We will call you shortly, or you can directly connect to ${formatPhonesForMessage()}.`;

export async function submitQuoteRequest(
  _prevState: QuoteFormState,
  formData: FormData,
): Promise<QuoteFormState> {
  const name = formData.get("name")?.toString().trim() ?? "";
  const email = formData.get("email")?.toString().trim() ?? "";
  const phone = formData.get("phone")?.toString().trim() ?? "";
  const companyName = formData.get("company")?.toString().trim() ?? "";
  const interest = formData.get("interest")?.toString().trim() ?? "";
  const message = formData.get("message")?.toString().trim() ?? "";

  const errors: Record<string, string[]> = {};

  if (!name) errors.name = ["Name is required"];
  if (!phone) {
    errors.phone = ["Phone number is required"];
  } else if (!isValidPhone(phone)) {
    errors.phone = ["Please enter a valid 10-digit phone number"];
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = ["Please enter a valid email address"];
  }
  if (!interest) {
    errors.interest = ["Please select a machine or service"];
  } else if (!quoteInterests.includes(interest)) {
    errors.interest = ["Please select a valid option"];
  }

  if (Object.keys(errors).length > 0) {
    return {
      success: false,
      message: "Please fix the errors below.",
      errors,
    };
  }

  const headersList = await headers();
  const ipAddress = getClientIp(
    headersList.get("x-forwarded-for"),
    headersList.get("x-real-ip"),
  );

  try {
    const db = getDb();

    const duplicateConditions = [
      and(
        eq(quoteRequests.phone, phone),
        eq(quoteRequests.status, QUOTE_STATUS_NEW),
      ),
    ];

    if (ipAddress !== "unknown") {
      duplicateConditions.push(
        and(
          eq(quoteRequests.ipAddress, ipAddress),
          eq(quoteRequests.status, QUOTE_STATUS_NEW),
        ),
      );
    }

    const [existing] = await db
      .select({ id: quoteRequests.id })
      .from(quoteRequests)
      .where(or(...duplicateConditions))
      .limit(1);

    if (existing) {
      return {
        success: true,
        duplicate: true,
        message: duplicateMessage,
      };
    }

    await db.insert(quoteRequests).values({
      name,
      email: email || null,
      phone,
      company: companyName || null,
      interest,
      message: message || null,
      status: QUOTE_STATUS_NEW,
      ipAddress,
    });
  } catch (error) {
    console.error("Quote submission failed:", error);
    return {
      success: false,
      message:
        "Unable to submit your request right now. Please try again or call us directly.",
    };
  }

  try {
    revalidatePath("/quote");
  } catch (error) {
    console.error("Quote revalidation failed:", error);
  }

  return {
    success: true,
    message:
      "Thank you! Your quote request has been submitted. Our team will contact you shortly.",
  };
}
