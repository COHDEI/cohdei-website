import { featureFlags } from "@/config/features";
import type { NavItem } from "@/content/types/content";

export const primaryNavigation: NavItem[] = [
  { label: "About Us", href: "/about/" },
  { label: "One Health", href: "/one-health/" },
  {
    label: "Our Work",
    href: "/our-work/",
    children: [
      { label: "Human Health", href: "/our-work/human-health/" },
      { label: "Animal Health", href: "/our-work/animal-health/" },
      { label: "Environmental Health", href: "/our-work/environmental-health/" },
      { label: "Community Empowerment", href: "/our-work/community-empowerment/" },
    ],
  },
  ...(featureFlags.storiesEnabled ? [{ label: "Stories", href: "/stories/" }] : []),
  { label: "Get Involved", href: "/get-involved/" },
  { label: "Contact", href: "/contact/" },
];

export const footerNavigation: NavItem[] = [
  { label: "About Us", href: "/about/" },
  { label: "One Health", href: "/one-health/" },
  { label: "Our Work", href: "/our-work/" },
  { label: "Get Involved", href: "/get-involved/" },
  { label: "Volunteer", href: "/get-involved/volunteer/" },
  { label: "Partnerships", href: "/get-involved/partnerships/" },
  { label: "Contact", href: "/contact/" },
  { label: "Privacy", href: "/privacy/" },
  { label: "Accessibility", href: "/accessibility/" },
];
