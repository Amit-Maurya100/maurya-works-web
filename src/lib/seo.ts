import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";

type BuildMetadataOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  absoluteTitle?: boolean;
};

export function buildMetadata({
  title,
  description,
  path = "",
  image = siteConfig.defaultOgImage,
  absoluteTitle = false,
}: BuildMetadataOptions): Metadata {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path}`;
  const imageUrl = image.startsWith("http") ? image : `${siteUrl}${image}`;

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path || "/",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      url,
      siteName: siteConfig.name,
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: siteConfig.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
