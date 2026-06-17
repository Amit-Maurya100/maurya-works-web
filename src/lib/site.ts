import { company } from "@/lib/data";

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: company.name,
  description:
    "Manufacturer and repairer of textile and food processing machinery — jiggers, calenders, hydro extractors, winches, oil drying machines, repair, maintenance, and spare parts.",
  defaultOgImage: "/images/og-image.jpg",
};
