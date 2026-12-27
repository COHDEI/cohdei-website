const path = "/brand/COHDEI-Brand";
const web = path + "/Web/";

export const logoDimensions = {
  primary: [1036, 267],
  primaryReverse: [1036, 267],
  header: [1016, 246],
  headerReverse: [1016, 246],
  compact: [1016, 204],
  compactReverse: [1016, 204],
  emblem: [300, 300],
  emblemReverse: [300, 300],
} as const;

export const brand = {
  purple: "#492165",
  kraft: "#BB834C",
  white: "#FFFFFF",
  slogan: "One Health. Stronger Communities.",
  primary: web + "COHDEI-Primary.svg",
  primaryReverse: web + "COHDEI-Primary-Reverse.svg",
  header: web + "COHDEI-Header.svg",
  headerReverse: web + "COHDEI-Header-Reverse.svg",
  compact: web + "COHDEI-Compact.svg",
  compactReverse: web + "COHDEI-Compact-Reverse.svg",
  emblem: web + "COHDEI-Emblem.svg",
  emblemReverse: web + "COHDEI-Emblem-Reverse.svg",
  favicon: web + "COHDEI-Favicon.svg",
  png: path + "/PNG/COHDEI-Favicon.png",
  ico: web + "favicon.ico",
  apple: web + "apple-touch-icon.png",
  social: {
    url: "/brand/social.png",
    width: 1200,
    height: 630,
    alt: "COHDEI — One Health. Stronger Communities. Health begins with connection. A farmer with grazing cattle.",
  },
} as const;
