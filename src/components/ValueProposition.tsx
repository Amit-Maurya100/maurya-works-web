import {
  BadgeCheck,
  BarChart3,
  Handshake,
  Shield,
} from "lucide-react";
import { valueProps } from "@/lib/data";

const icons = {
  engineering: BadgeCheck,
  shield: Shield,
  handshake: Handshake,
  productivity: BarChart3,
};

export function ValueProposition() {
  return (
    <section className="bg-brand-navy py-12 text-white sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <h2 className="text-xl font-bold uppercase leading-snug sm:text-2xl lg:text-3xl">
            Complete Solutions for{" "}
            <span className="text-brand-green">Textile & Food</span> Processing
            Industries
          </h2>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {valueProps.map((prop) => {
            const Icon = icons[prop.icon];
            return (
              <div key={prop.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-white/10">
                  <Icon className="h-8 w-8 text-brand-green" />
                </div>
                <h3 className="mb-2 text-sm font-bold uppercase tracking-wide">
                  {prop.title}
                </h3>
                <p className="text-sm text-slate-300">{prop.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
