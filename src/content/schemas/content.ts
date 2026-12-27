import { z } from "zod";

export const publicationStatusSchema = z.enum(["draft", "approved", "published", "archived"]);

export const imageAssetSchema = z.object({
  src: z.string().startsWith("/"),
  alt: z.string().min(8),
  width: z.number().positive(),
  height: z.number().positive(),
  mobileSrc: z.string().startsWith("/").optional(),
  mobileAlt: z.string().min(8).optional(),
});

export const focusAreaSchema = z.object({
  slug: z.enum(["human-health", "animal-health", "environmental-health", "community-empowerment"]),
  title: z.string().min(3),
  shortTitle: z.string().min(3),
  summary: z.string().min(20),
  challenge: z.string().min(20),
  whyItMatters: z.string().min(20),
  approach: z.array(z.string().min(8)).min(3),
  benefits: z.array(z.string().min(8)).min(3),
  image: imageAssetSchema,
  contextImage: imageAssetSchema,
  status: publicationStatusSchema,
});

export const siteSettingsSchema = z.object({
  name: z.string().min(3),
  shortName: z.string().min(3),
  domain: z.string().url(),
  purpose: z.string().min(20),
  locale: z.string().min(2),
});
