export const legalContent = {
  privacy: {
    title: "Privacy",
    draft: true,
    sections: [
      {
        heading: "What this website does",
        body: "This website is a public information site. It does not operate user accounts, a contact form, a newsletter, analytics tracking or payment processing.",
      },
      {
        heading: "Information we collect",
        body: "The site itself does not collect personal information through forms. If you later use an external registration form or email a confirmed organisational address, that service will have its own privacy terms.",
      },
      {
        heading: "Cookies and analytics",
        body: "No analytics or advertising scripts are enabled. If privacy-respecting analytics are added later, this notice will be updated.",
      },
      {
        heading: "Review status",
        body: "This privacy notice describes the website as currently built and remains subject to organisational review.",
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
        body: "The One Health Earth experience has a static alternative. Information is not available only through animation or WebGL.",
      },
      {
        heading: "Feedback",
        body: "Accessibility feedback is welcome through the Contact page.",
      },
    ],
  },
} as const;
