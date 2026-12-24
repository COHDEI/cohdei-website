export const oneHealthContent = {
  title: "One Health",
  definition:
    "One Health is an integrated, unifying approach that aims to sustainably balance and optimize the health of people, animals and ecosystems. It recognizes that the health of humans, domestic and wild animals, plants, and the wider environment are closely linked and interdependent.",
  sourceNote:
    "This definition follows the One Health High-Level Expert Panel text supported by WHO, FAO, UNEP and WOAH.",
  sources: [
    {
      label: "World Health Organization: One Health",
      href: "https://www.who.int/health-topics/one-health",
    },
    {
      label: "FAO: One Health definition and principles",
      href: "https://www.fao.org/one-health/news-detail/one-health-definition-and-principles/en",
    },
  ],
  domains: [
    {
      title: "Human health",
      body: "Community health depends on prevention, education, trusted information and systems that people can actually reach.",
    },
    {
      title: "Animal health",
      body: "Animals share households, livelihoods and landscapes with people. Their wellbeing is part of community health.",
    },
    {
      title: "Environmental health",
      body: "Water, sanitation, land use and living conditions influence both human and animal health.",
    },
  ],
  application:
    "COHDEI intends to apply One Health at community level: listening first, connecting relevant disciplines, and supporting prevention and resilience in places that are often overlooked. This page is educational. It is not individual medical advice.",
  image: {
    src: "/images/hero/hero-farmer-cattle.jpg",
    alt: "A farmer with cattle in a shared rural landscape",
    width: 2400,
    height: 1600,
  },
} as const;
