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
    src: "/images/environment/lush-river-abuja.jpg",
    alt: "A river winding through dense green vegetation",
    width: 2400,
    height: 1600,
  },
} as const;

export const healthChapters = [
  {
    id: "world",
    label: "World",
    title: "Our shared world",
    body: "People, animals and plants depend on the same land and water. Follow one drop through a rural community to see how their health connects.",
  },
  {
    id: "water",
    label: "Water",
    title: "A shared water source",
    body: "A village tap serves many households. Safe water makes cooking and handwashing possible. Good sanitation helps keep the source clean.",
  },
  {
    id: "plant",
    label: "Plants",
    title: "From seed to harvest",
    body: "In the soil, water helps a seed take root. Crops feed families and grasses feed their livestock. Roots help keep the soil in place when it rains.",
  },
  {
    id: "animal",
    label: "Animals",
    title: "Caring for livestock",
    body: "Cattle need clean water, good pasture and veterinary care. For a family that depends on milk or income from a herd, animal health is part of daily life.",
  },
  {
    id: "people",
    label: "People",
    title: "Care close to home",
    body: "A conversation with a health worker can connect a family’s concerns about illness with changes they have noticed in their water, crops or animals.",
  },
  {
    id: "together",
    label: "One Health",
    title: "Health begins with connection.",
    body: "The white cross at the centre of our emblem joins people, animals, plants and water. One Health brings communities and professionals together to prevent illness.",
  },
] as const;
