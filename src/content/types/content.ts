export type PublicationStatus = "draft" | "approved" | "published" | "archived";

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  mobileSrc?: string;
  mobileAlt?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavItem[];
};

export type FocusAreaSlug =
  "human-health" | "animal-health" | "environmental-health" | "community-empowerment";

export type FocusArea = {
  slug: FocusAreaSlug;
  title: string;
  shortTitle: string;
  summary: string;
  challenge: string;
  whyItMatters: string;
  approach: string[];
  benefits: string[];
  image: ImageAsset;
  contextImage: ImageAsset;
  status: PublicationStatus;
};

export type ProjectRecord = {
  slug: string;
  title: string;
  summary: string;
  status: PublicationStatus;
};

export type StoryRecord = {
  slug: string;
  title: string;
  summary: string;
  status: PublicationStatus;
};

export type MediaRecord = {
  id: string;
  title: string;
  status: PublicationStatus;
};

export type ImpactStat = {
  id: string;
  value: string;
  period: string;
  description: string;
  source: string;
  approved: boolean;
};

export type ContactInformation = {
  contactEmail?: string;
  partnershipEmail?: string;
  volunteerEmail?: string;
  koboVolunteerUrl?: string;
};

export type SiteSettings = {
  name: string;
  shortName: string;
  domain: string;
  purpose: string;
  locale: string;
};
