import type { FocusAreaSlug } from "@/content/types/content";

export const donateContent = {
  title: "Support community health.",
  introduction:
    "A family may live hours from a clinic. COHDEI aims to bring health advice closer to home by connecting rural communities with people who understand local farming, water and healthcare.",
  portrait: {
    src: "/images/health/kaduna-checkup.jpg",
    alt: "A woman in a red headscarf having her blood pressure checked at a community gathering",
    width: 2400,
    height: 1875,
  },
  priorities: {
    "human-health":
      "Help families find out where to get care and who can answer their questions about preventing illness.",
    "animal-health":
      "Bring livestock keepers and veterinary professionals together to discuss changes they notice in their herds.",
    "environmental-health":
      "Help farmers and households identify where waste could reach a shared water source.",
    "community-empowerment":
      "Give the people who collect water, tend animals and care for relatives a voice in local health decisions.",
  } satisfies Record<FocusAreaSlug, string>,
  otherWays:
    "You may know the walk to the nearest clinic, have experience caring for livestock or represent an organisation that can offer training. Each perspective can help shape our plans.",
} as const;
