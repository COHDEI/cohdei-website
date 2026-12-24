import { siteConfig } from "@/config/site";
import type { SiteSettings } from "@/content/types/content";

export const siteSettings: SiteSettings = {
  name: siteConfig.name,
  shortName: siteConfig.shortName,
  domain: siteConfig.domain,
  purpose: siteConfig.purpose,
  locale: siteConfig.locale,
};
