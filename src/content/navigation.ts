import { featureFlags } from "@/config/features";
import { stories } from "@/content/stories";
import type { NavItem } from "@/content/types/content";

const workLinks = [
  { label: "Human Health", href: "/our-work/human-health/" },
  { label: "Animal Health", href: "/our-work/animal-health/" },
  { label: "Environmental Health", href: "/our-work/environmental-health/" },
  { label: "Community Empowerment", href: "/our-work/community-empowerment/" },
];

export const primaryNavigation: NavItem[] = [
  { label: "About", href: "/about/" },
  { label: "One Health", href: "/one-health/" },
  {
    label: "Our work",
    href: "/our-work/",
    children: workLinks,
  },
  ...(featureFlags.storiesEnabled && stories.some((story) => story.status === "published")
    ? [{ label: "Stories", href: "/stories/" }]
    : []),
  { label: "Contact", href: "/contact/" },
];

export type FooterGroup = { title: string; links: NavItem[] };

export const footerNavigation: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "About COHDEI", href: "/about/" },
      { label: "One Health", href: "/one-health/" },
      { label: "Our work", href: "/our-work/" },
    ],
  },
  {
    title: "Focus areas",
    links: workLinks,
  },
  {
    title: "Get involved",
    links: [
      { label: "Ways to help", href: "/get-involved/" },
      { label: "Volunteer", href: "/get-involved/volunteer/" },
      { label: "Partnerships", href: "/get-involved/partnerships/" },
      { label: "Contact us", href: "/contact/" },
    ],
  },
  {
    title: "Site information",
    links: [
      { label: "Privacy", href: "/privacy/" },
      { label: "Accessibility", href: "/accessibility/" },
    ],
  },
];
