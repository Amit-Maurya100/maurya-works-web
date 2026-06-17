import Link from "next/link";
import { company } from "@/lib/data";

export function Hero() {
  return (
    <section className="bg-gradient-to-b from-slate-50 to-white">
      <div className="mx-auto max-w-3xl px-4 py-8 text-center sm:px-6 sm:py-10">
        <h1 className="mb-3 text-3xl font-bold leading-tight text-brand-navy sm:text-4xl lg:text-5xl">
          {company.name}
        </h1>
        <p className="mb-4 text-lg font-medium uppercase tracking-wide text-slate-600">
          {company.tagline}
        </p>
        <p className="mx-auto mb-6 max-w-2xl text-slate-600">
          Complete solutions for textile and food processing industries —
          from manufacturing and installation to repair, maintenance, and
          spare parts support.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link
            href="/products"
            className="rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-light"
          >
            View Our Machinery
          </Link>
          <Link
            href="/quote"
            className="rounded-md border border-brand-navy px-6 py-3 text-sm font-semibold text-brand-navy transition hover:bg-brand-navy hover:text-white"
          >
            Request a Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
