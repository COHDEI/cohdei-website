import type { Metadata } from "next";
import { brand } from "@/config/brand";
import { siteConfig } from "@/config/site";

export function createMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = new URL(path, siteConfig.domain).toString();
  const fullTitle =
    title === siteConfig.shortName
      ? `${siteConfig.shortName} | ${siteConfig.name}`
      : `${title} | ${siteConfig.shortName}`;

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: siteConfig.shortName,
      type: "website",
      locale: "en_GB",
      images: [brand.social],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [brand.social],
    },
  };
}
