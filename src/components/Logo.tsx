import Image from "next/image";
import Link from "next/link";
import { company } from "@/lib/data";

type LogoProps = {
  size?: number;
  showText?: boolean;
  className?: string;
};

export function Logo({ size = 48, showText = true, className = "" }: LogoProps) {
  return (
    <Link href="/" className={`flex items-center gap-3 ${className}`}>
      <span
        className="relative shrink-0 overflow-hidden rounded-full"
        style={{ width: size, height: size }}
      >
        <Image
          src="/icon.png"
          alt={`${company.name} logo`}
          fill
          className="object-cover"
          sizes={`${size}px`}
          priority
          unoptimized
        />
      </span>
      {showText && (
        <div className="min-w-0">
          <p className="text-xs font-bold leading-tight text-brand-navy sm:text-base">
            {company.name}
          </p>
          <p className="hidden text-[10px] uppercase tracking-wide text-slate-500 sm:block sm:text-xs">
            {company.tagline}
          </p>
        </div>
      )}
    </Link>
  );
}
