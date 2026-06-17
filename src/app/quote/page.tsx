import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { QuoteForm } from "@/components/QuoteForm";
import { company } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Get a Quote",
  description:
    "Request a quote or contact Maurya Textile Engg. Works for textile and food processing machinery, repair, and service in Noida.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <>
      <PageHeader
        title="Contact Us / Get a Quote"
        description="Fill out the form below and our team will get back to you with pricing and technical details."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h2 className="mb-4 text-xl font-bold text-brand-navy">
              Get in Touch
            </h2>
            <p className="mb-8 text-sm leading-relaxed text-slate-600">
              Whether you need a new machine, repair service, maintenance
              contract, or spare parts — {company.name} is here to help.
            </p>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-navy" />
                <div>
                  <p className="text-sm font-semibold text-brand-navy">Location</p>
                  <p className="text-sm text-slate-600">
                    {company.name}
                    <br />
                    {company.address.line1}
                    <br />
                    {company.address.line2}
                    <br />
                    {company.address.country}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-brand-navy" />
                <div>
                  <p className="text-sm font-semibold text-brand-navy">Phone</p>
                  <a
                    href={company.phoneHref}
                    className="text-sm text-slate-600 hover:text-brand-navy"
                  >
                    {company.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-brand-navy" />
                <div>
                  <p className="text-sm font-semibold text-brand-navy">Email</p>
                  <a
                    href={company.emailHref}
                    className="text-sm text-slate-600 hover:text-brand-navy"
                  >
                    {company.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-3 lg:p-8">
            <h2 className="mb-6 text-xl font-bold text-brand-navy">
              Request a Quote
            </h2>
            <QuoteForm />
          </div>
        </div>
      </section>
    </>
  );
}
