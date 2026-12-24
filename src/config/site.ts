export const siteConfig = {
  name: "Community One Health Development Empowerment Initiative",
  shortName: "COHDEI",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://cohdei.com",
  locale: "en",
  purpose:
    "COHDEI works to strengthen community health and resilience through the One Health approach, with particular attention to underserved, rural and hard-to-reach communities.",
} as const;

export function getPublicContact() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || undefined;
  const partnershipEmail = process.env.NEXT_PUBLIC_PARTNERSHIP_EMAIL?.trim() || undefined;
  const volunteerEmail = process.env.NEXT_PUBLIC_VOLUNTEER_EMAIL?.trim() || undefined;
  const koboVolunteerUrl = process.env.NEXT_PUBLIC_KOBO_VOLUNTEER_URL?.trim() || undefined;

  return {
    contactEmail,
    partnershipEmail,
    volunteerEmail,
    koboVolunteerUrl,
  };
}
