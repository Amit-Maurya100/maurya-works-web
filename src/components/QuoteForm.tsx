"use client";

import { useActionState } from "react";
import { submitQuoteRequest, type QuoteFormState } from "@/app/actions/quote";
import { quoteInterests } from "@/lib/data";
import { PHONE_DIGITS, sanitizePhoneInput } from "@/lib/phone";

const initialState: QuoteFormState = {
  success: false,
  message: "",
};

export function QuoteForm() {
  const [state, formAction, isPending] = useActionState(
    submitQuoteRequest,
    initialState,
  );

  if (state.success) {
    const isDuplicate = state.duplicate;

    return (
      <div
        className={`rounded-lg border p-8 text-center ${
          isDuplicate
            ? "border-amber-200 bg-amber-50"
            : "border-green-200 bg-green-50"
        }`}
      >
        <div
          className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full text-2xl ${
            isDuplicate ? "bg-amber-100" : "bg-green-100"
          }`}
        >
          {isDuplicate ? "!" : "✓"}
        </div>
        <h3
          className={`mb-2 text-xl font-bold ${
            isDuplicate ? "text-amber-900" : "text-green-800"
          }`}
        >
          {isDuplicate ? "Request Already Received" : "Request Submitted"}
        </h3>
        <p className={isDuplicate ? "text-amber-800" : "text-green-700"}>
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.message && !state.success && (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1 block text-sm font-medium text-slate-700">
            Full Name *
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
            placeholder="Your name"
          />
          {state.errors?.name && (
            <p className="mt-1 text-xs text-red-600">{state.errors.name[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1 block text-sm font-medium text-slate-700">
            Phone *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="numeric"
            required
            minLength={PHONE_DIGITS}
            maxLength={PHONE_DIGITS}
            pattern="[0-9]{10}"
            title="Enter a 10-digit phone number"
            onInput={(event) => {
              event.currentTarget.value = sanitizePhoneInput(event.currentTarget.value);
            }}
            className="w-full rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
            placeholder="10-digit mobile number"
          />
          {state.errors?.phone && (
            <p className="mt-1 text-xs text-red-600">{state.errors.phone[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="w-full rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
            placeholder="you@company.com"
          />
          {state.errors?.email && (
            <p className="mt-1 text-xs text-red-600">{state.errors.email[0]}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="mb-1 block text-sm font-medium text-slate-700">
            Company
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="w-full rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
            placeholder="Company name"
          />
        </div>
      </div>

      <div>
        <label htmlFor="interest" className="mb-1 block text-sm font-medium text-slate-700">
          Machine / Service of Interest *
        </label>
        <select
          id="interest"
          name="interest"
          required
          defaultValue=""
          className="w-full rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
        >
          <option value="" disabled>
            Select an option
          </option>
          {quoteInterests.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        {state.errors?.interest && (
          <p className="mt-1 text-xs text-red-600">{state.errors.interest[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-slate-700">
          Message / Requirements
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          className="w-full rounded-md border border-slate-300 px-4 py-2.5 text-sm outline-none focus:border-brand-navy focus:ring-1 focus:ring-brand-navy"
          placeholder="Describe your requirements, capacity needs, or service request..."
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="w-full rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-light disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isPending ? "Submitting..." : "Submit Quote Request"}
      </button>
    </form>
  );
}
