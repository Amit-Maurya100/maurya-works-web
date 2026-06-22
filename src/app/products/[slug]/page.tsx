import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/PageHeader";
import { ProductImage } from "@/components/ProductImage";
import { ProductJsonLd } from "@/components/ProductJsonLd";
import { products } from "@/lib/data";
import { buildMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };

  return buildMetadata({
    title: product.title,
    description: product.longDescription,
    path: `/products/${product.slug}`,
    image: product.image,
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) notFound();

  return (
    <>
      <ProductJsonLd slug={slug} />
      <PageHeader
        title={product.title}
        description={product.description}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div className="relative h-64 overflow-hidden rounded-xl border border-slate-200 lg:h-80">
            <ProductImage
              src={product.image}
              alt={product.imageAlt}
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div>
            {"subtitle" in product && product.subtitle && (
              <p className="mb-2 text-sm font-semibold uppercase text-brand-green">
                {product.subtitle}
              </p>
            )}
            <p className="mb-6 text-lg leading-relaxed text-slate-600">
              {product.longDescription}
            </p>

            <ul className="mb-8 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="mt-1 text-brand-green">✓</span>
                Built with high-quality engineering standards
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-brand-green">✓</span>
                Designed for reliable, long-term industrial performance
              </li>
              <li className="flex items-start gap-2">
                <span className="mt-1 text-brand-green">✓</span>
                Full installation, service, and spare parts support
              </li>
            </ul>

            <Link
              href="/quote"
              className="inline-block rounded-md bg-brand-navy px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-navy-light"
            >
              Get a Quote for {product.title}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
