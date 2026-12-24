export const legalContent = {
  privacy: {
    title: "Privacy",
    draft: true,
    sections: [
      {
        heading: "What this website does",
        body: "This website is a public information site. It does not currently operate user accounts, a contact form, a newsletter, analytics tracking or payment processing.",
      },
      {
        heading: "Information we collect",
        body: "The site itself does not collect personal information through forms. If you later use an external registration form or email a confirmed organisational address, that service will have its own privacy terms.",
      },
      {
        heading: "Cookies and analytics",
        body: "No analytics or advertising scripts are enabled in this release. Cloudflare Web Analytics may be added later through a central configuration, and this notice will be updated if that happens.",
      },
      {
        heading: "Review status",
        body: "This privacy notice is a draft for organisational review. It describes the website as currently built.",
      },
    ],
  },
  accessibility: {
    title: "Accessibility",
    draft: true,
    sections: [
      {
        heading: "Our aim",
        body: "We aim to meet WCAG 2.2 AA. The site uses semantic structure, keyboard access, visible focus, alternative text and a reduced-motion experience.",
      },
      {
        heading: "Motion and 3D",
        body: "The One Health visualisation has an HTML equivalent. Information is not available only through animation or WebGL.",
      },
      {
        heading: "Feedback",
        body: "Accessibility feedback will be invited through a confirmed contact channel once one is published.",
      },
    ],
  },
} as const;
