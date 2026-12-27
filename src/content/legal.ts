export const legalContent = {
  privacy: {
    title: "Privacy",
    draft: true,
    intro:
      "You can explore COHDEI’s work without creating an account or sharing your contact details.",
    sections: [
      {
        heading: "Browsing this site",
        body: "We don’t ask for personal details through forms on this site. We don’t run advertising or analytics scripts. The hosting service may process technical information to deliver pages to your browser.",
      },
      {
        heading: "Email and external forms",
        body: "An email link opens your email app. You choose what to include and when to send it. If you follow a link to an external registration form, review the service’s privacy terms before sharing information.",
      },
      {
        heading: "Photographs",
        body: "The photographs illustrate community life and the issues that inform our work. Their appearance here does not imply that the people pictured have received services from COHDEI.",
      },
    ],
    related: { label: "Accessibility", href: "/accessibility/" },
  },
  accessibility: {
    title: "Accessibility",
    draft: true,
    intro: "Our aim is to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.",
    sections: [
      {
        heading: "Keyboard navigation",
        body: "Press Tab to move between links and controls. The first link takes you straight to the main content. Use Escape to close an open menu.",
      },
      {
        heading: "Exploring the emblem",
        body: "On the One Health page, choose a symbol or its written label. With a keyboard, tab to the topic controls and use the arrow keys to move between topics.",
      },
      {
        heading: "Motion and imagery",
        body: "Your device’s reduced motion setting limits animation and replaces the rotating Earth with a still image. Text accompanies each stage of the One Health story.",
      },
    ],
    related: { label: "Explore One Health", href: "/one-health/" },
  },
} as const;
