export const homepageContent = {
  hero: {
    eyebrow: "One Health in rural communities",
    title: "Health begins with connection.",
    support:
      "COHDEI is an emerging NGO focused on people, livestock, safe water and sustainable farming in underserved communities.",
    primary: { label: "Explore our work", href: "/our-work/" },
    secondary: { label: "Get involved", href: "/get-involved/" },
    slides: [
      {
        id: "farming",
        src: "/images/hero/hero-farmer-cattle.jpg",
        alt: "A farmer in a patterned headscarf holds fresh produce as cattle graze behind her",
        width: 2400,
        height: 1600,
      },
      {
        id: "outreach",
        src: "/images/health/kaduna-outreach.jpg",
        alt: "A health worker checking an older man’s blood pressure",
        width: 2400,
        height: 1848,
      },
      {
        id: "community",
        src: "/images/hero/hero-community-portrait.jpg",
        alt: "Children gathered around a young man on a village street",
        width: 2400,
        height: 3000,
      },
      {
        id: "visit",
        src: "/images/health/healthcare-rural-visit.jpg",
        alt: "Health workers talking with residents outside a village home",
        width: 2400,
        height: 1600,
      },
    ],
  },
  challenge: {
    title: "What happens when a village loses its water supply?",
    body: "A family may walk further for drinking water. A farmer has less for crops and cattle. Handwashing becomes harder at home and at the clinic.",
    conclusion: "One Health brings these concerns into the same conversation.",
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
  focusPhotos: {
    "animal-health": {
      src: "/images/animals/livestock-market-lagos.jpg",
      alt: "A man standing among goats at a livestock market",
      width: 2400,
      height: 1600,
    },
    "environmental-health": {
      src: "/images/editorial/woman-harvesting-grains.jpg",
      alt: "A woman pouring grain from a basin onto a drying yard",
      width: 2400,
      height: 3600,
    },
  },
  approach: {
    title: "How we plan to work with communities.",
    steps: [
      {
        title: "Listen first",
        body: "Ask residents what makes it hard to stay healthy and what already works.",
      },
      {
        title: "Choose a priority",
        body: "Bring local leaders, farmers and health workers together to decide where to start.",
      },
      {
        title: "Share practical skills",
        body: "Build on local knowledge with training that neighbours can pass on to one another.",
      },
      {
        title: "Review the results",
        body: "Ask what changed, share the findings and let residents guide the next step.",
      },
    ],
  },
  communities: {
    title: "Local voices come first.",
    body: "A market trader, a livestock keeper and a parent may see different sides of the same problem. Each deserves a say in the decisions that follow.",
    image: {
      src: "/images/community/market-katsina.jpg",
      alt: "A woman speaking and holding a shoe at an outdoor market",
      width: 2400,
      height: 4265,
    },
  },
  donation: {
    title: "Help bring care closer to home.",
    body: "Explore how giving could support health education, safer water and the families who depend on farming.",
    left: {
      src: "/images/health/kaduna-outreach.jpg",
      alt: "A health worker checking an older man’s blood pressure",
      width: 2400,
      height: 1848,
    },
    right: {
      src: "/images/community/schoolchildren-classroom.jpg",
      alt: "Schoolchildren sitting together in a classroom",
      width: 2400,
      height: 1631,
    },
  },
  involved: {
    title: "Bring your skills to One Health.",
    intro:
      "You can give your time as a volunteer or explore how your organisation could work with COHDEI.",
    image: {
      src: "/images/community/village-gathering.jpg",
      alt: "Children and a young man gathered on a village street",
      width: 2400,
      height: 3000,
    },
    volunteer: { title: "Volunteer with us", href: "/get-involved/volunteer/" },
    partner: { title: "Partner with COHDEI", href: "/get-involved/partnerships/" },
  },
} as const;
