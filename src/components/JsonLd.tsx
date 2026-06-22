import { company, getSameAsLinks, products } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";
import { JsonLdScript } from "@/components/JsonLdScript";

export function JsonLd() {
  const siteUrl = getSiteUrl();

  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    description: company.tagline,
    url: siteUrl,
    telephone: company.phones.map((phone) => phone.display),
    email: company.email,
    image: `${siteUrl}/images/og-image.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.line1,
      postalCode: "201301",
      addressLocality: "Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: "India",
    priceRange: "$$",
    sameAs: getSameAsLinks(),
    makesOffer: products.map((product) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Product",
        name: product.title,
        description: product.description,
        image: `${siteUrl}${product.image}`,
        url: `${siteUrl}/products/${product.slug}`,
      },
    })),
  };

  return <JsonLdScript data={localBusiness} />;
}
