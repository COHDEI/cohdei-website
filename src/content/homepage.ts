export const homepageContent = {
  hero: {
    eyebrow: "Community One Health Development Empowerment Initiative",
    title: "Health begins with connection.",
    support:
      "We bring people, animals and the environment into one approach to community health, reaching communities too often overlooked.",
    primary: { label: "Explore our work", href: "/our-work/" },
    secondary: { label: "Get involved", href: "/get-involved/" },
    image: {
      src: "/images/hero/hero-farmer-cattle.jpg",
      alt: "A farmer among cattle in a rural field",
      width: 2400,
      height: 1600,
      mobileSrc: "/images/editorial/woman-harvesting-grains.jpg",
    },
  },
  challenge: {
    title: "Where you live should never determine your chance to thrive.",
    body: "COHDEI exists for underserved, neglected, rural and hard-to-reach communities. Access to essential services, health education and development opportunities is still uneven. Our work begins with that reality.",
    image: {
      src: "/images/community/aerial-village-kaduna.jpg",
      alt: "An aerial view of a rural village and surrounding farmland",
      width: 2400,
      height: 1600,
    },
    secondaryImage: {
      src: "/images/environment/hand-pump-village.jpg",
      alt: "A child drinking water from a village hand pump",
      width: 2400,
      height: 1600,
    },
  },
  oneHealth: {
    title: "One world. One health.",
    intro:
      "Human health, animal health and environmental health are closely linked. COHDEI treats them as one living system.",
    stages: [
      {
        id: "system",
        label: "The system",
        title: "One world. One health.",
        body: "People, animals and the environment share the same communities, water, food and air. Lasting health work has to hold those relationships together.",
      },
      {
        id: "human",
        label: "Human health",
        title: "Community health and resilience",
        body: "We focus on education, prevention and stronger community health systems, especially where services and information remain difficult to reach.",
      },
      {
        id: "animal",
        label: "Animal health",
        title: "Shared lives, shared risks",
        body: "Where families live and work with animals, animal wellbeing and human wellbeing meet every day. Prevention starts with that connection.",
      },
      {
        id: "environment",
        label: "Environmental health",
        title: "The conditions around us",
        body: "Water, sanitation, land and housing shape whether communities can stay well. Environmental health is part of the same story.",
      },
      {
        id: "together",
        label: "Together",
        title: "An integrated approach",
        body: "COHDEI intends to work across these domains with communities, local leaders and relevant professionals, building capacity that can last.",
      },
    ],
    cta: { label: "Understand One Health", href: "/one-health/" },
  },
  approach: {
    title: "How we intend to work",
    intro: "This is the organisation's proposed community engagement approach.",
    steps: [
      {
        title: "Listen to communities",
        body: "Begin with local voices, priorities and lived experience.",
      },
      {
        title: "Understand local needs",
        body: "Study the health, livelihood and environmental conditions that shape daily life.",
      },
      {
        title: "Collaborate",
        body: "Work with community leaders and relevant professionals across disciplines.",
      },
      {
        title: "Develop interventions",
        body: "Shape practical responses that fit the community, not a generic template.",
      },
      {
        title: "Strengthen capacity",
        body: "Leave knowledge, relationships and local ability stronger than before.",
      },
      {
        title: "Review and learn",
        body: "Assess progress honestly and improve the work over time.",
      },
    ],
  },
  communities: {
    title: "The communities we intend to serve",
    body: "COHDEI is in its foundation stage. Verified field activities will be published here when they exist. Until then, this is the work we are preparing to do: walking with rural, underserved and hard-to-reach communities, and documenting that work with care.",
    image: {
      src: "/images/community/market-katsina.jpg",
      alt: "A woman speaking at a community market gathering",
      width: 2400,
      height: 4265,
    },
  },
  accountability: {
    title: "Accountable from the beginning",
    body: "We will not publish impact figures, partnerships or programme results until they are verified. Credibility is built by accurate records, not by invented numbers.",
  },
  involved: {
    title: "Better health starts with people who show up.",
    pathways: [
      {
        title: "Volunteer your time",
        body: "Join the work of building a community health organisation from the ground up.",
        href: "/get-involved/volunteer/",
      },
      {
        title: "Contribute your expertise",
        body: "Health, veterinary, environmental and community professionals can help shape responsible practice.",
        href: "/get-involved/volunteer/",
      },
      {
        title: "Partner with COHDEI",
        body: "Institutions and organisations can explore collaboration once official channels are confirmed.",
        href: "/get-involved/partnerships/",
      },
    ],
    image: {
      src: "/images/editorial/woman-harvesting-tea-taraba.jpg",
      alt: "A woman harvesting leaves in a green field",
      width: 2400,
      height: 1600,
    },
  },
} as const;
