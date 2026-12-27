import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { siteConfig } from "@/config/site";
import type { FooterGroup } from "@/content/navigation";

export function SiteFooter({ items }: { items: FooterGroup[] }) {
  return (
    <footer id="footer" className="site-footer" data-section="footer">
      <div className="site-wrap">
        <nav id="footer-navigation" aria-label="Footer">
          {items.map(({ title, links }) => (
            <div key={title}>
              <p className="label">{title}</p>
              <ul>
                {links.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="footer-tools">
          <p>© {new Date().getFullYear()} COHDEI</p>
          <Link href="/privacy/">Privacy</Link>
          <a href="#content">
            Back to top <ArrowUp size={17} aria-hidden />
          </a>
        </div>
        <div className="footer-signature">
          <Link href="/" aria-label={`Return to the COHDEI homepage — ${siteConfig.name}`}>
            <Logo
              variant="compactReverse"
              wide={{ media: "(min-width: 38rem)", variant: "primaryReverse" }}
              alt=""
            />
          </Link>
          <p>{siteConfig.name}</p>
        </div>
      </div>
    </footer>
  );
}
