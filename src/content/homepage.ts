export const homepageContent = {
  hero: {
    eyebrow: "Community One Health Development Empowerment Initiative",
    title: "Health begins with connection.",
    support:
      "Connecting human, animal and environmental health to strengthen communities too often overlooked.",
    primary: { label: "Explore our work", href: "/our-work/" },
    secondary: { label: "Get involved", href: "/get-involved/" },
    image: {
      src: "/images/hero/hero-farmer-cattle.jpg",
      alt: "A woman crouching with peppers in a green field while cattle graze behind her",
      width: 2400,
      height: 1600,
      mobileSrc: "/images/editorial/woman-harvesting-grains.jpg",
      mobileAlt: "A woman pouring grain from a basin onto a drying yard",
    },
  },
  challenge: {
    title: "Where you live should never determine your chance to thrive.",
    body: "COHDEI focuses on rural and underserved communities, where access to essential health services remains limited.",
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
    intro: "The health of people, animals and the environment is deeply connected.",
    stages: [
      {
        id: "world",
        label: "One world",
        title: "One world. One health.",
        body: "The health of people, animals and the environment is deeply connected.",
      },
      {
        id: "human",
        label: "Human health",
        title: "Community health and resilience",
        body: "We focus on education, prevention and stronger community health systems, especially where services remain difficult to reach.",
      },
      {
        id: "animal",
        label: "Animal health",
        title: "Shared lives, shared risks",
        body: "Where families live and work with animals, animal wellbeing and human wellbeing meet every day.",
      },
      {
        id: "environment",
        label: "Environmental health",
        title: "The conditions around us",
        body: "Water, sanitation, land and housing shape whether communities can stay well.",
      },
      {
        id: "together",
        label: "Connected system",
        title: "Protecting one means caring for all.",
        body: "COHDEI intends to work across these domains with communities, local leaders and relevant professionals.",
      },
    ],
    cta: { label: "Discover One Health", href: "/one-health/" },
  },
  approach: {
    title: "How we intend to work",
    intro:
      "Our proposed approach begins with listening, then builds practical work with communities.",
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
        body: "Shape practical responses that fit the community.",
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
    body: "Our focus is on rural, underserved and hard-to-reach communities. We are building the relationships and capacity needed to work alongside them with care.",
    image: {
      src: "/images/community/market-katsina.jpg",
      alt: "A woman speaking and holding a shoe at an outdoor community market",
      width: 2400,
      height: 4265,
    },
  },
  accountability: {
    title: "Accountable from the beginning",
    body: "We are committed to documenting our work, listening to communities and sharing our progress openly.",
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
        body: "Institutions and organisations can explore collaboration with us.",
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
