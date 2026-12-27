export const oneHealthContent = {
  title: "One Health",
  definition:
    "One Health brings people together to protect the health of humans, animals, plants and the environment they share.",
  sourceNote:
    "Read the One Health High-Level Expert Panel’s definition and how international health and agriculture organisations use it.",
  sources: [
    {
      label: "World Health Organization",
      href: "https://www.who.int/health-topics/one-health",
    },
    {
      label: "Food and Agriculture Organization",
      href: "https://www.fao.org/one-health/news-detail/one-health-definition-and-principles/en",
    },
  ],
  domains: [
    {
      id: "people",
      label: "People",
      title: "What do families notice first?",
      body: "A parent may be the first to notice that a water point has run dry. Listening to families helps health workers understand why advice about hygiene can be difficult to follow.",
      href: "/our-work/human-health/",
      link: "Human health",
    },
    {
      id: "animals",
      label: "Animals",
      title: "Where will the cattle drink?",
      body: "When a stream dries up, herders may need to travel further for water. Time spent on the journey affects the herd, the family and the work they can do on the farm.",
      href: "/our-work/animal-health/",
      link: "Animal health",
    },
    {
      id: "plants",
      label: "Plants",
      title: "What will grow this season?",
      body: "Farmers know which crops can grow with less water. Their choices affect the food available for families, the feed left for livestock and the soil that supports the next harvest.",
      href: "/our-work/environmental-health/",
      link: "Plants and the environment",
    },
    {
      id: "water",
      label: "Water",
      title: "Who shares the water supply?",
      body: "One source can serve homes, farms and a school. Decisions about where to collect water, wash and manage waste matter to everyone downstream.",
      href: "/our-work/environmental-health/",
      link: "Water and sanitation",
    },
    {
      id: "shared",
      label: "Shared health",
      title: "What if a village well runs dry?",
      body: "A single change affects drinking water, crops and cattle. The white cross connects these concerns. Each calls for knowledge from more than one person or profession.",
      href: "/our-work/community-empowerment/",
      link: "Community leadership",
    },
  ],
  application:
    "COHDEI aims to bring residents, health workers, farmers and veterinary professionals together to identify risks early and agree on steps a community can sustain.",
  image: {
    src: "/images/environment/hand-pump-village.jpg",
    alt: "A child drinking water from a village hand pump",
    width: 2400,
    height: 1600,
  },
} as const;

export const healthChapters = [
  {
    id: "world",
    label: "World",
    title: "One river, many lives.",
    body: "From above, a river threads through fields and settlements. Follow it downstream to see how water connects families, crops and livestock.",
    image: {
      src: "/images/environment/river-fields-abuja.jpg",
      alt: "A river winding between fields on the outskirts of Abuja",
      width: 2400,
      height: 1350,
    },
  },
  {
    id: "water",
    label: "Water",
    title: "What travels downstream?",
    body: "Rain can carry waste from the riverbank into the water. People who collect water downstream have a stake in how their neighbours care for the banks.",
    image: {
      src: "/images/environment/lush-river-abuja.jpg",
      alt: "A river winding through dense green vegetation",
      width: 2400,
      height: 3200,
    },
  },
  {
    id: "plant",
    label: "Plants",
    title: "Water shapes the harvest.",
    body: "When the rains come late, farmers may have to change what they plant. That decision shapes what families eat and how much feed is left for animals.",
    image: {
      src: "/images/editorial/woman-harvesting-tea-taraba.jpg",
      alt: "A woman collecting leaves in a tea field in Taraba",
      width: 2400,
      height: 1600,
    },
  },
  {
    id: "animal",
    label: "Animals",
    title: "Where will the herd drink?",
    body: "As streams dry up, herders may walk further to find water and pasture. The journey takes time away from other work that supports the household.",
    image: {
      src: "/images/animals/farmer-cattle-adamawa.jpg",
      alt: "A herder walking among cattle near village homes",
      width: 2400,
      height: 3200,
    },
  },
  {
    id: "people",
    label: "People",
    title: "A visit to the clinic.",
    body: "A health worker asks where a family gets its water. A question about one person’s illness can lead to a conversation about the whole neighbourhood.",
    image: {
      src: "/images/health/kaduna-checkup.jpg",
      alt: "A woman having her blood pressure checked during a health visit in Kaduna",
      width: 2400,
      height: 1600,
    },
  },
  {
    id: "together",
    label: "One Health",
    title: "A shared decision.",
    body: "Where should a new water point go? Bringing residents, farmers, herders and health workers into that decision is One Health in practice.",
    image: {
      src: "/images/health/healthcare-rural-visit.jpg",
      alt: "Health workers talking with residents outside a village home",
      width: 2400,
      height: 1600,
    },
  },
] as const;
