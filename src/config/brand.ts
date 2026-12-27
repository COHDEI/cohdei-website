const path = "/brand/COHDEI-Care-Final";
const prefix = path + "/COHDEI-Care-";

export const brand = {
  header: prefix + "Header.svg",
  dark: prefix + "Dark.svg",
  primary: prefix + "Primary.svg",
  emblem: prefix + "Emblem.svg",
  ink: prefix + "Ink.svg",
  favicon: prefix + "Favicon.svg",
  png: prefix + "Favicon.png",
  ico: path + "/favicon.ico",
  apple: prefix + "Apple-Touch-Icon.png",
  social: {
    url: "/brand/social-care.png",
    width: 1200,
    height: 630,
    alt: "COHDEI — Health begins with connection. A farmer in a field with grazing cattle.",
  },
} as const;
