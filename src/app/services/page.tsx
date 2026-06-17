import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock,
  Cog,
  Headphones,
  Wrench,
} from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { company } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services",
  description:
    "Manufacturing, repair, maintenance, service, and spare parts support for textile and food processing machinery in Noida, India.",
  path: "/services",
});

const services = [
  {
    icon: Cog,
    title: "Manufacturing",
    description:
      "Custom-built jiggers, calenders, hydro extractors, winches, and oil drying machines engineered to your specifications.",
  },
  {
    icon: Wrench,
    title: "Repair",
    description:
      "Expert diagnosis and repair for all makes of textile and food processing machinery to restore peak performance.",
  },
  {
    icon: Clock,
    title: "Maintenance",
    description:
      "Scheduled preventive maintenance programs that reduce breakdowns and extend equipment life.",
  },
  {
    icon: Headphones,
    title: "Service & Spares",
    description:
      "On-site technical support, genuine spare parts supply, and after-sales assistance when you need it most.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        title="Our Services"
        description={`${company.name} provides end-to-end support — from new machine manufacturing to ongoing repair and maintenance.`}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-brand-navy/10">
                <service.icon className="h-7 w-7 text-brand-navy" />
              </div>
              <h2 className="mb-2 text-lg font-bold uppercase text-brand-navy">
                {service.title}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-brand-navy py-12 text-white">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="mb-4 text-2xl font-bold">
            Need Service for Your Machinery?
          </h2>
          <p className="mb-6 text-slate-300">
            Our expert team is ready to assist with repairs, maintenance plans,
            and spare parts for all textile processing equipment.
          </p>
          <Link
            href="/quote"
            className="inline-block rounded-md bg-brand-green px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-600"
          >
            Contact Our Service Team
          </Link>
        </div>
      </section>
    </>
  );
}
