import type { MetadataRoute } from "next";
import { brand } from "@/config/brand";
import { siteConfig } from "@/config/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.purpose,
    start_url: "/",
    display: "browser",
    background_color: brand.white,
    theme_color: brand.purple,
    icons: [
      { src: brand.favicon, type: "image/svg+xml", sizes: "any" },
      { src: brand.png, type: "image/png", sizes: "128x128" },
      { src: brand.apple, type: "image/png", sizes: "180x180" },
    ],
  };
}
