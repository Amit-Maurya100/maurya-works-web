import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/Logo";
import { MobileNav } from "@/components/MobileNav";
import { company } from "@/lib/data";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/quote", label: "Get a Quote" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="border-b border-slate-100 bg-brand-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-4 py-2 text-xs sm:justify-end sm:gap-x-6 sm:px-6 sm:text-sm">
          <a
            href={company.phoneHref}
            className="flex items-center gap-1.5 transition hover:text-brand-green"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" />
            {company.phone}
          </a>
          <a
            href={company.emailHref}
            className="flex items-center gap-1.5 transition hover:text-brand-green"
          >
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{company.email}</span>
          </a>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:px-6">
        <MobileNav links={navLinks} />

        <Logo className="min-w-0 flex-1 justify-center md:justify-start" />

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-brand-navy"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/quote"
          className="shrink-0 rounded-md bg-brand-navy px-3 py-2 text-xs font-semibold text-white transition hover:bg-brand-navy-light sm:px-4 sm:text-sm"
        >
          Get a Quote
        </Link>
      </div>

      <div className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-[11px] font-semibold uppercase tracking-wider text-brand-navy sm:text-xs">
          {company.services.map((service, index) => (
            <span key={service} className="flex items-center gap-3">
              {index > 0 && <span className="text-slate-300">|</span>}
              {service}
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
