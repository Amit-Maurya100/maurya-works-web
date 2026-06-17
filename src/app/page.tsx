import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { ValueProposition } from "@/components/ValueProposition";
import { company } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: `${company.name} — ${company.tagline}`,
  description:
    "Maurya Textile Engg. Works manufactures and repairs textile and food processing machinery in Noida — jiggers, calenders, hydro extractors, winches, oil drying machines, and on-site service support.",
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <ProductGrid />
      <ValueProposition />
      <Gallery />
    </>
  );
}
