"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type NavLink = {
  href: string;
  label: string;
};

type MobileNavProps = {
  links: NavLink[];
};

export function MobileNav({ links }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open]);

  const menu = open ? (
    <>
      <button
        type="button"
        className="fixed inset-0 z-100 bg-black/40 md:hidden"
        onClick={() => setOpen(false)}
        aria-label="Close menu"
      />
      <nav
        className="fixed left-3 top-24 z-101 w-52 overflow-hidden rounded-lg border border-slate-200 bg-white py-1 shadow-lg md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="flex flex-col">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 hover:text-brand-navy"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </nav>
    </>
  ) : null;

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center justify-center rounded-md border border-slate-200 p-2 text-brand-navy transition hover:bg-slate-50"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {mounted && menu ? createPortal(menu, document.body) : null}
    </div>
  );
}
