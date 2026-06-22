import Link from "next/link";
import { ProductImage } from "@/components/ProductImage";
import { products } from "@/lib/data";

type ProductGridProps = {
  showAll?: boolean;
  title?: string;
};

export function ProductGrid({
  showAll = false,
  title = "Our Machinery & Services",
}: ProductGridProps) {
  const items = showAll ? products : products.slice(0, 6);

  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-2 text-center text-2xl font-bold uppercase tracking-wide text-brand-navy sm:text-3xl">
          {title}
        </h2>
        <div className="mx-auto mb-10 h-1 w-16 bg-brand-green" />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product, index) => (
            <article
              key={product.slug}
              className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <ProductImage
                  src={product.image}
                  alt={product.imageAlt}
                  className="object-cover transition duration-300 group-hover:scale-105"
                  priority={!showAll && index === 0}
                />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="mb-1 text-lg font-bold uppercase text-brand-navy">
                  {product.title}
                </h3>
                {"subtitle" in product && product.subtitle && (
                  <p className="mb-2 text-xs font-semibold uppercase text-brand-green">
                    {product.subtitle}
                  </p>
                )}
                <p className="mb-4 flex-1 text-sm text-slate-600">
                  {product.description}
                </p>
                <Link
                  href={`/products/${product.slug}`}
                  className="text-sm font-semibold text-brand-navy transition group-hover:text-brand-green"
                >
                  Learn more →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {!showAll && (
          <div className="mt-10 text-center">
            <Link
              href="/products"
              className="inline-block rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-light"
            >
              View All Products
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
