import { company, products } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";
import { JsonLdScript } from "@/components/JsonLdScript";

type ProductJsonLdProps = {
  slug: string;
};

export function ProductJsonLd({ slug }: ProductJsonLdProps) {
  const product = products.find((p) => p.slug === slug);
  if (!product) return null;

  const siteUrl = getSiteUrl();
  const productUrl = `${siteUrl}/products/${product.slug}`;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.longDescription,
    image: `${siteUrl}${product.image}`,
    url: productUrl,
    brand: {
      "@type": "Organization",
      name: company.name,
      url: siteUrl,
    },
    manufacturer: {
      "@type": "Organization",
      name: company.name,
      url: siteUrl,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: company.name,
      },
    },
  };

  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: `${siteUrl}/products`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.title,
        item: productUrl,
      },
    ],
  };

  return <JsonLdScript data={[schema, breadcrumbs]} />;
}
