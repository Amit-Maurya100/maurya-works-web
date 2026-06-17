import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ProductGrid } from "@/components/ProductGrid";
import { company } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Products",
  description:
    "Explore our range of textile and food processing machinery — jiggers, calenders, hydro extractors, winches, and oil drying machines.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Our Products"
        description="High-performance machinery for textile dyeing, finishing, extraction, and food processing applications."
      />
      <ProductGrid showAll title="Machinery Range" />

      <section className="bg-slate-50 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="mb-4 text-xl font-bold text-brand-navy">
            Need a Custom Solution?
          </h2>
          <p className="mb-6 text-slate-600">
            {company.name} builds and configures machinery to match your plant
            layout, capacity, and production requirements.
          </p>
          <Link
            href="/quote"
            className="inline-block rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-light"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </>
  );
}
