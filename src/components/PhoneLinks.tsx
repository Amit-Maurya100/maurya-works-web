import { Phone } from "lucide-react";
import { company } from "@/lib/data";

type PhoneLinksProps = {
  layout?: "inline" | "stack";
  showIcon?: boolean;
  className?: string;
  linkClassName?: string;
};

export function PhoneLinks({
  layout = "stack",
  showIcon = false,
  className = "",
  linkClassName = "",
}: PhoneLinksProps) {
  const defaultLinkClass =
    layout === "inline"
      ? "transition hover:text-brand-green"
      : "text-sm text-slate-600 hover:text-brand-navy";

  const links = company.phones.map((phone, index) => (
    <span key={phone.href} className="inline-flex items-center gap-1.5">
      {layout === "inline" && index > 0 && (
        <span className="text-slate-300">|</span>
      )}
      <a href={phone.href} className={linkClassName || defaultLinkClass}>
        {phone.display}
      </a>
    </span>
  ));

  if (layout === "inline") {
    return (
      <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
        {showIcon && <Phone className="h-3.5 w-3.5 shrink-0" />}
        {links}
      </span>
    );
  }

  return (
    <div className={`space-y-1 ${className}`}>
      {company.phones.map((phone) => (
        <a
          key={phone.href}
          href={phone.href}
          className={`block ${linkClassName || defaultLinkClass}`}
        >
          {phone.display}
        </a>
      ))}
    </div>
  );
}
