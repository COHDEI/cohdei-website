import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import { SiteShell } from "@/components/layout/SiteShell";
import { brand, logoDimensions } from "@/config/brand";
import { siteConfig } from "@/config/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: brand.purple,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.domain),
  title: siteConfig.shortName + " | " + siteConfig.name,
  description: siteConfig.purpose,
  icons: {
    icon: [
      { url: brand.ico, type: "image/x-icon" },
      { url: brand.png, type: "image/png", sizes: "128x128" },
      { url: brand.favicon, type: "image/svg+xml", sizes: "any" },
    ],
    apple: [{ url: brand.apple, sizes: "180x180", type: "image/png" }],
  },
  openGraph: { images: [brand.social] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organisation = {
    "@context": "https://schema.org",
    "@type": "NGO",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    slogan: brand.slogan,
    url: siteConfig.domain,
    description: siteConfig.purpose,
    logo: {
      "@type": "ImageObject",
      url: new URL(brand.emblem, siteConfig.domain).href,
      width: logoDimensions.emblem[0],
      height: logoDimensions.emblem[1],
    },
    image: new URL(brand.social.url, siteConfig.domain).href,
  };

  return (
    <html lang="en-GB" className={`${inter.variable} ${montserrat.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisation).replace(/</g, "\\u003c"),
          }}
        />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
