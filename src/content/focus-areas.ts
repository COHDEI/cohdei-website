import type { FocusArea } from "@/content/types/content";

export const focusAreas: FocusArea[] = [
  {
    slug: "human-health",
    title: "Human Health",
    shortTitle: "Human",
    summary:
      "Community health education, disease prevention and stronger local health systems for people who are too often overlooked.",
    challenge:
      "In many rural and hard-to-reach communities, distance, cost and limited information still shape who can stay well.",
    whyItMatters:
      "Health is not only a clinical service. It is the daily capacity of families to learn, work, care for one another and recover from illness.",
    approach: [
      "Listen to community priorities before designing health education.",
      "Support prevention, awareness and practical household knowledge.",
      "Work with local leaders and health professionals to strengthen community systems.",
    ],
    benefits: [
      "Clearer understanding of preventable health risks.",
      "Stronger local capacity to share accurate health information.",
      "More inclusive attention to underserved populations.",
    ],
    image: {
      src: "/images/health/kaduna-clinician.jpg",
      alt: "A clinician taking a woman's blood pressure during an outdoor health visit",
      width: 2400,
      height: 1720,
    },
    status: "published",
  },
  {
    slug: "animal-health",
    title: "Animal Health",
    shortTitle: "Animal",
    summary:
      "Education on the relationship between animals and human health, with prevention at the centre of community engagement.",
    challenge:
      "Where people live closely with livestock and working animals, animal wellbeing and human wellbeing cannot be treated as separate concerns.",
    whyItMatters:
      "Shared environments, food systems and daily labour mean that risks can move between animals and people. Prevention begins with understanding that connection.",
    approach: [
      "Raise awareness of animal-related health risks in everyday community life.",
      "Encourage collaboration across health, veterinary and community disciplines.",
      "Keep prevention and respectful local practice at the centre of engagement.",
    ],
    benefits: [
      "Greater awareness of shared health risks.",
      "Stronger dialogue between communities and relevant professionals.",
      "Prevention-focused conversations that respect livelihoods.",
    ],
    image: {
      src: "/images/animals/farmer-cattle-adamawa.jpg",
      alt: "A herder walking toward cattle grazing beside village buildings",
      width: 2400,
      height: 3200,
    },
    status: "published",
  },
  {
    slug: "environmental-health",
    title: "Environmental Health",
    shortTitle: "Environment",
    summary:
      "Environmental awareness, sanitation and healthier living conditions that support both people and the ecosystems around them.",
    challenge:
      "Water, waste, land and housing conditions shape whether a community can prevent illness and recover from environmental stress.",
    whyItMatters:
      "A healthy environment is not a backdrop to community life. It is part of the health system itself.",
    approach: [
      "Promote environmental awareness grounded in local conditions.",
      "Support community sanitation and healthier living environments.",
      "Encourage sustainable practices that communities can maintain.",
    ],
    benefits: [
      "Clearer links between surroundings and everyday health.",
      "Stronger community attention to sanitation and safe water.",
      "Practical steps toward more resilient local environments.",
    ],
    image: {
      src: "/images/environment/river-fields-abuja.jpg",
      alt: "Farmland and a river landscape showing the relationship between land and water",
      width: 2400,
      height: 1350,
    },
    status: "published",
  },
  {
    slug: "community-empowerment",
    title: "Community Empowerment",
    shortTitle: "Community",
    summary:
      "Humanitarian outreach, volunteer mobilisation and local capacity so communities can shape their own path to wellbeing.",
    challenge:
      "Development that arrives without listening rarely lasts. Communities need agency, information and trusted relationships.",
    whyItMatters:
      "Empowerment is how health work becomes durable: people are not only recipients of support, they are partners in it.",
    approach: [
      "Mobilise volunteers and community leaders around shared priorities.",
      "Support inclusive participation, including vulnerable populations.",
      "Strengthen local capacity rather than substituting for it.",
    ],
    benefits: [
      "More confident local leadership.",
      "Wider participation in community health and development.",
      "Interventions that communities can carry forward.",
    ],
    image: {
      src: "/images/community/woman-harvesting-yams.jpg",
      alt: "A woman seated outdoors holding yams in front of dense green foliage",
      width: 2400,
      height: 2015,
    },
    status: "published",
  },
];
