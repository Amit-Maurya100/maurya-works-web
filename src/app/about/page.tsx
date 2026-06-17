import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { ValueProposition } from "@/components/ValueProposition";
import { company, valueProps } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About Us",
  description: `Learn about ${company.name} — engineering excellence in textile and food processing machinery, based in Noida, Uttar Pradesh.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Us"
        description={company.motto}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="mb-4 text-2xl font-bold text-brand-navy">
            {company.name}
          </h2>
          <p className="mb-4 leading-relaxed text-slate-600">
            {company.name} is a trusted manufacturer and repairer of textile
            machinery, serving textile and food processing industries with
            complete engineering solutions. From high-performance jiggers and
            calenders to hydro extractors, winches, and specialized oil drying
            machines, we deliver equipment built for productivity and
            reliability.
          </p>
          <p className="mb-4 leading-relaxed text-slate-600">
            Beyond manufacturing, our expert team provides repair, preventive
            maintenance, on-site service, and genuine spare parts support —
            ensuring your plant runs smoothly with minimal downtime.
          </p>
          <p className="leading-relaxed text-slate-600">
            With a commitment to quality engineering and customer satisfaction,
            we partner with businesses that demand dependable machinery and
            responsive technical support.
          </p>
        </div>
      </section>

      <ValueProposition />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-8 text-center text-2xl font-bold uppercase text-brand-navy">
            Why Choose Us
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {valueProps.map((prop) => (
              <div
                key={prop.title}
                className="rounded-lg border border-slate-200 p-5"
              >
                <h3 className="mb-2 font-bold text-brand-navy">{prop.title}</h3>
                <p className="text-sm text-slate-600">{prop.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/quote"
              className="inline-block rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-light"
            >
              Work With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
