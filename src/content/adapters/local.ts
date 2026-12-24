import { aboutContent } from "@/content/about";
import { focusAreas } from "@/content/focus-areas";
import { homepageContent } from "@/content/homepage";
import { impactStats } from "@/content/impact";
import { mediaItems } from "@/content/media";
import { footerNavigation, primaryNavigation } from "@/content/navigation";
import { oneHealthContent } from "@/content/one-health";
import { partners } from "@/content/partners";
import { projects } from "@/content/projects";
import { siteSettings } from "@/content/site";
import { stories } from "@/content/stories";
import { teamMembers } from "@/content/team";
import { getContactContent } from "@/content/contact";
import type { FocusAreaSlug, PublicationStatus } from "@/content/types/content";

const publicStatuses: PublicationStatus[] = ["published"];

function isPublic(status: PublicationStatus) {
  return publicStatuses.includes(status);
}

export const localAdapter = {
  async getSiteSettings() {
    return siteSettings;
  },
  async getNavigation() {
    return { primary: primaryNavigation, footer: footerNavigation };
  },
  async getHomepage() {
    return homepageContent;
  },
  async getAboutContent() {
    return aboutContent;
  },
  async getOneHealthContent() {
    return oneHealthContent;
  },
  async getFocusAreas() {
    return focusAreas.filter((area) => isPublic(area.status));
  },
  async getFocusAreaBySlug(slug: string) {
    return focusAreas.find((area) => area.slug === slug && isPublic(area.status)) ?? null;
  },
  async getPublishedProjects() {
    return projects.filter((project) => isPublic(project.status));
  },
  async getProjectBySlug(slug: string) {
    return projects.find((project) => project.slug === slug && isPublic(project.status)) ?? null;
  },
  async getPublishedStories() {
    return stories.filter((story) => isPublic(story.status));
  },
  async getStoryBySlug(slug: string) {
    return stories.find((story) => story.slug === slug && isPublic(story.status)) ?? null;
  },
  async getApprovedMedia() {
    return mediaItems.filter((item) => isPublic(item.status));
  },
  async getVerifiedImpact() {
    return impactStats.filter((stat) => stat.approved);
  },
  async getContactInformation() {
    return getContactContent();
  },
  async getPublishedTeamMembers() {
    return teamMembers;
  },
  async getApprovedPartners() {
    return partners;
  },
};

export type LocalAdapter = typeof localAdapter;
export type { FocusAreaSlug };
