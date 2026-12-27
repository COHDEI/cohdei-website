import type { MetadataRoute } from "next";
import { featureFlags } from "@/config/features";
import { siteConfig } from "@/config/site";
import { contentRepository } from "@/content/repositories/content-repository";

export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const areas = await contentRepository.getFocusAreas();
  const projects = await contentRepository.getPublishedProjects();
  const stories = await contentRepository.getPublishedStories();

  const routes = [
    "/",
    "/about/",
    "/one-health/",
    "/our-work/",
    "/get-involved/",
    "/get-involved/volunteer/",
    "/get-involved/partnerships/",
    "/contact/",
    "/privacy/",
    "/accessibility/",
    ...areas.map((area) => `/our-work/${area.slug}/`),
    ...(featureFlags.projectsEnabled && projects.length
      ? ["/projects/", ...projects.map((project) => `/projects/${project.slug}/`)]
      : []),
    ...(featureFlags.storiesEnabled && stories.length
      ? ["/stories/", ...stories.map((story) => `/stories/${story.slug}/`)]
      : []),
  ];

  return routes.map((path) => ({
    url: new URL(path, siteConfig.domain).toString(),
  }));
}
