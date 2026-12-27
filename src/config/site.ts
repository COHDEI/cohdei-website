import { z } from "zod";

export const siteConfig = {
  name: "Community One Health Development Empowerment Initiative",
  shortName: "COHDEI",
  domain: process.env.NEXT_PUBLIC_SITE_URL || "https://cohdei.com",
  locale: "en",
  purpose:
    "COHDEI is an emerging NGO focused on the health of people, animals and the environment in rural and underserved communities.",
} as const;

const email = z.string().trim().email();
const externalLink = z
  .string()
  .trim()
  .url()
  .refine((value) => {
    const url = URL.parse(value);
    return url?.protocol === "https:" && !url.username && !url.password;
  });

export function getPublicContact() {
  return {
    contactEmail: email.safeParse(process.env.NEXT_PUBLIC_CONTACT_EMAIL).data,
    partnershipEmail: email.safeParse(process.env.NEXT_PUBLIC_PARTNERSHIP_EMAIL).data,
    volunteerEmail: email.safeParse(process.env.NEXT_PUBLIC_VOLUNTEER_EMAIL).data,
    donationUrl: externalLink.safeParse(process.env.NEXT_PUBLIC_DONATION_URL).data,
    donationEmail: email.safeParse(process.env.NEXT_PUBLIC_DONATION_EMAIL).data,
    koboVolunteerUrl: externalLink.safeParse(process.env.NEXT_PUBLIC_KOBO_VOLUNTEER_URL).data,
  };
}
