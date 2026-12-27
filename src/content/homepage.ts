export const homepageContent = {
  hero: {
    eyebrow: "One Health in rural communities",
    title: "Health begins with connection.",
    support:
      "COHDEI is an emerging NGO bringing human and animal health, clean water and sustainable farming together for underserved communities.",
    primary: { label: "Explore our work", href: "/our-work/" },
    secondary: { label: "Get involved", href: "/get-involved/" },
    image: {
      src: "/images/hero/hero-farmer-cattle.jpg",
      alt: "A farmer in a patterned headscarf holds fresh produce as cattle graze behind her",
      width: 2400,
      height: 1600,
    },
  },
  challenge: {
    title: "What happens when a village loses its water supply?",
    body: "A family has further to walk for drinking water. A farmer has less for crops and cattle. Handwashing becomes harder at home and at the clinic.",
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
  approach: {
    title: "Start with a conversation.",
    intro: "How we plan to work alongside communities",
    steps: [
      {
        title: "Listen",
        body: "Ask residents what gets in the way of good health and what already works.",
      },
      {
        title: "Plan together",
        body: "Bring local leaders, farmers and health professionals together to choose a priority.",
      },
      {
        title: "Share skills",
        body: "Combine local knowledge with practical training that residents can pass on.",
      },
      {
        title: "Learn and adapt",
        body: "Ask what changed, share the findings and let the community guide the next step.",
      },
    ],
  },
  communities: {
    title: "Who knows a community best?",
    body: "The people who live there. A market trader, a livestock keeper and a parent may see different sides of the same problem. Each deserves a voice in the decisions that follow.",
    image: {
      src: "/images/community/market-katsina.jpg",
      alt: "A woman speaking and holding a shoe at an outdoor market",
      width: 2400,
      height: 4265,
    },
  },
  involved: {
    title: "Where do you fit in?",
    pathways: [
      { title: "Volunteer your skills", href: "/get-involved/volunteer/" },
      { title: "Partner with COHDEI", href: "/get-involved/partnerships/" },
      { title: "Contact us", href: "/contact/" },
    ],
  },
} as const;
