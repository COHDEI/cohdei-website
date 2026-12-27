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
    background_color: "#ffffff",
    theme_color: "#072954",
    icons: [
      { src: brand.favicon, type: "image/svg+xml", sizes: "any" },
      { src: brand.apple, type: "image/png", sizes: "180x180" },
    ],
  };
}
