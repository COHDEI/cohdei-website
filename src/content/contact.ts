import { getPublicContact } from "@/config/site";

export function getContactContent() {
  const contact = getPublicContact();

  return {
    title: "Contact COHDEI",
    intro: "Ask about community health, volunteering or working together as an organisation.",
    contact,
    image: {
      src: "/images/health/kaduna-checkup.jpg",
      alt: "A woman in a red headscarf having her blood pressure checked",
      width: 2400,
      height: 1875,
    },
    participation: {
      title: "Where could you help?",
      intro:
        "You may know a community well, have time to volunteer or represent an organisation. Explore the ways you could contribute to One Health.",
      image: {
        src: "/images/editorial/woman-harvesting-tea-taraba.jpg",
        alt: "A woman gathering tea leaves in a green field",
        width: 2400,
        height: 1600,
      },
    },
    volunteer: {
      title: "Volunteer with COHDEI",
      intro:
        "Local knowledge, professional skills and time all matter. We want to bring together people who can help rural communities shape their own health priorities.",
      image: {
        src: "/images/health/kaduna-outreach.jpg",
        alt: "A health worker checking an older man’s blood pressure",
        width: 2400,
        height: 1848,
      },
      interests: [
        {
          title: "Community outreach",
          body: "Help neighbours take part in conversations about health and make sure local concerns reach the people planning activities.",
        },
        {
          title: "Professional support",
          body: "Share experience in healthcare, veterinary care, agriculture, water or education. Work within your training and respect local knowledge.",
        },
        {
          title: "Occasional help",
          body: "Offer a few hours when an activity needs extra support, such as helping people find their way at a community meeting.",
        },
        {
          title: "Regular team support",
          body: "Help organise activities, keep track of decisions or coordinate with other volunteers over time.",
        },
      ],
    },
    partnership: {
      title: "Partner with COHDEI",
      intro:
        "Our starting point for a partnership is a local priority. What could we do together that a community could continue on its own?",
      image: {
        src: "/images/health/healthcare-rural-visit.jpg",
        alt: "Health workers meeting women and children outside a mud-brick home",
        width: 2400,
        height: 1600,
      },
      themes: [
        {
          title: "Prevention and care",
          body: "Health services, veterinary and agricultural teams could develop education with residents around the risks families and livestock share.",
        },
        {
          title: "Research and learning",
          body: "Universities, research institutes and community groups could identify barriers to care and agree on how to measure change.",
        },
        {
          title: "Long-term support",
          body: "Public agencies, NGOs, development organisations, funders and corporate responsibility teams could support local training and coordination.",
        },
      ],
    },
  };
}
