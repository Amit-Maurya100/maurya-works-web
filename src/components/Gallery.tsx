import { ProductImage } from "@/components/ProductImage";
import { products } from "@/lib/data";

export function Gallery() {
  const featured = products
    .filter((p) => p.slug !== "repair-service" && p.slug !== "jigger")
    .slice(0, 4);

  return (
    <section className="bg-slate-100 py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-2 text-center text-2xl font-bold uppercase tracking-wide text-brand-navy">
          Our Installations
        </h2>
        <div className="mx-auto mb-8 h-1 w-16 bg-brand-green" />
        <p className="mx-auto mb-10 max-w-2xl text-center text-slate-600">
          Trusted by textile and food processing plants across the region for
          reliable machinery and expert service support.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product) => (
            <div
              key={product.slug}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="relative h-40">
                <ProductImage
                  src={product.image}
                  alt={product.imageAlt}
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <h3 className="px-4 py-3 text-center text-sm font-bold uppercase text-brand-navy">
                {product.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
