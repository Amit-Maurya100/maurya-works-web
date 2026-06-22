import Link from "next/link";
import Image from "next/image";
import {
  Award,
  Clock,
  Cog,
  Headphones,
} from "lucide-react";
import { company, trustBadges } from "@/lib/data";

const badgeIcons = {
  badge: Award,
  gear: Cog,
  clock: Clock,
  support: Headphones,
};

export function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white">
      <div className="bg-brand-navy py-8 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {trustBadges.map((badge) => {
            const Icon = badgeIcons[badge.icon];
            return (
              <div key={badge.title} className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
                  <Icon className="h-7 w-7" />
                </div>
                <p className="text-xs font-bold uppercase tracking-wide">
                  {badge.title}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 sm:flex-row sm:px-6">
        <div className="flex items-center gap-3">
          <span className="relative block h-10 w-10 shrink-0 overflow-hidden rounded-full">
            <Image
              src="/icon.png"
              alt={`${company.name} logo`}
              fill
              className="object-cover"
              sizes="40px"
              unoptimized
            />
          </span>
          <div>
            <p className="text-sm font-bold text-brand-navy">{company.name}</p>
            <p className="text-xs text-brand-green">{company.motto}</p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-600">
          <Link href="/products" className="hover:text-brand-navy">
            Products
          </Link>
          <Link href="/services" className="hover:text-brand-navy">
            Services
          </Link>
          <Link href="/about" className="hover:text-brand-navy">
            About
          </Link>
          <Link href="/quote" className="hover:text-brand-navy">
            Get a Quote
          </Link>
        </div>

        <p className="text-xs text-slate-500">
          © {new Date().getFullYear()} {company.name}
        </p>
      </div>
    </footer>
  );
}
