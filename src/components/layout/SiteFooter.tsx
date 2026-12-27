import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { siteConfig } from "@/config/site";
import type { NavItem } from "@/content/types/content";

export function SiteFooter({ items }: { items: NavItem[] }) {
  return (
    <footer className="site-footer" data-section="footer">
      <div className="site-wrap">
        <div className="footer-top">
          <div>
            <Logo variant="dark" className="w-52" />
            <p className="mt-5 max-w-xs text-lg leading-snug">{siteConfig.name}</p>
          </div>
          <nav id="footer-navigation" aria-label="Footer">
            {items.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="footer-end">
          <p>© {new Date().getFullYear()} COHDEI</p>
          <a href="#content">
            Back to top <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
