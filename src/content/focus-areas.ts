import type { FocusArea } from "@/content/types/content";

export const focusAreas: FocusArea[] = [
  {
    slug: "human-health",
    title: "Human Health",
    shortTitle: "Human",
    summary:
      "Help families find trusted health information and reach care, especially where services are far away.",
    challenge: "How far is the nearest clinic?",
    whyItMatters:
      "A clinic visit may mean a day away from work and money for transport. Local health education can help families understand how to prevent illness and where to turn for support.",
    approach: ["Listen to families", "Work with health professionals", "Build local connections"],
    benefits: [
      "Learn what makes it hard to get advice or visit a health centre.",
      "Shape prevention messages around the questions families actually ask.",
      "Help local leaders and health workers share information about available care.",
    ],
    image: {
      src: "/images/health/kaduna-clinician.jpg",
      alt: "A clinician taking a man’s blood pressure during an outdoor health visit",
      width: 2400,
      height: 1720,
    },
    contextImage: {
      src: "/images/health/healthcare-rural-visit.jpg",
      alt: "Health workers speaking with women outside a village home",
      width: 2400,
      height: 1600,
    },
    status: "published",
  },
  {
    slug: "animal-health",
    title: "Animal Health",
    shortTitle: "Animal",
    summary:
      "Bring herders, farmers and veterinary professionals together to protect livestock and the livelihoods they sustain.",
    challenge: "What does a healthy herd mean for a family?",
    whyItMatters:
      "Livestock can provide milk, income and a way to save for the future. When an animal falls ill, the effects reach the whole household.",
    approach: [
      "Learn from livestock keepers",
      "Connect veterinary and human care",
      "Plan for prevention",
    ],
    benefits: [
      "Start with what farmers notice as grazing, weather and water supplies change.",
      "Bring animal and human health workers into the same conversations about disease prevention.",
      "Make animal health education practical for people who work with livestock every day.",
    ],
    image: {
      src: "/images/animals/farmer-cattle-adamawa.jpg",
      alt: "A herder walking towards cattle grazing beside village buildings",
      width: 2400,
      height: 3200,
    },
    contextImage: {
      src: "/images/animals/livestock-market-lagos.jpg",
      alt: "A farmer standing among goats at a livestock market",
      width: 2400,
      height: 1600,
    },
    status: "published",
  },
  {
    slug: "environmental-health",
    title: "Environmental Health",
    shortTitle: "Environment",
    summary:
      "Protect the water, soil and plants that communities rely on for food, hygiene and a healthy place to live.",
    challenge: "What flows from a field to a home?",
    whyItMatters:
      "A stream that waters crops may also supply a village. The way people care for the land and manage waste upstream matters to families and animals downstream.",
    approach: ["Clean water and hygiene", "Sanitation and waste", "Crops and ecosystems"],
    benefits: [
      "Find out where households get water and what makes handwashing difficult.",
      "Support local plans to keep waste away from homes and water sources.",
      "Learn from farmers about protecting soil, growing food and keeping rivers healthy across seasons.",
    ],
    image: {
      src: "/images/environment/river-fields-abuja.jpg",
      alt: "A river passing between fields of crops",
      width: 2400,
      height: 1350,
    },
    contextImage: {
      src: "/images/environment/hand-pump-village.jpg",
      alt: "A boy drinking water from his cupped hands at a village pump",
      width: 2400,
      height: 1600,
    },
    status: "published",
  },
  {
    slug: "community-empowerment",
    title: "Community Empowerment",
    shortTitle: "Community",
    summary:
      "Give residents a leading role in choosing local health priorities, sharing knowledge and deciding what changes next.",
    challenge: "Who gets a say?",
    whyItMatters:
      "A plan to improve a village water supply needs the voices of people who collect the water. Their daily experience can reveal which changes will last.",
    approach: ["Invite more voices", "Share skills", "Review progress together"],
    benefits: [
      "Include residents who might otherwise miss out on local decisions.",
      "Connect volunteers and community leaders with people who can share practical knowledge.",
      "Ask residents what has changed and use their feedback to guide the next step.",
    ],
    image: {
      src: "/images/community/woman-harvesting-yams.jpg",
      alt: "A woman seated with yams beside dense green foliage",
      width: 2400,
      height: 2015,
    },
    contextImage: {
      src: "/images/hero/hero-community-portrait.jpg",
      alt: "Children gathered around a young man on a village street",
      width: 2400,
      height: 3000,
    },
    status: "published",
  },
];
