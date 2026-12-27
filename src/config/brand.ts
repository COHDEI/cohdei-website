const path = "/brand/COHDEI-Website-Blue";
const web = path + "/Web/";

export const brand = {
  blue: "#125CDE",
  header: web + "COHDEI-Blue.svg",
  dark: web + "COHDEI-White.svg",
  emblem: web + "COHDEI-Blue-Emblem.svg",
  whiteEmblem: web + "COHDEI-White-Emblem.svg",
  favicon: web + "COHDEI-Favicon.svg",
  png: path + "/PNG/COHDEI-Favicon.png",
  ico: web + "favicon.ico",
  profile: path + "/Profile/COHDEI-on-Blue.svg",
  apple: "/brand/apple-blue.png",
  social: {
    url: "/brand/social-blue.png",
    width: 1200,
    height: 630,
    alt: "COHDEI — One Health. Stronger Communities. Health begins with connection. A farmer with grazing cattle.",
  },
} as const;
