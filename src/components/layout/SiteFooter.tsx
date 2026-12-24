import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { siteConfig } from "@/config/site";
import type { NavItem } from "@/content/types/content";

export function SiteFooter({ items }: { items: NavItem[] }) {
  return (
    <footer className="bg-[var(--color-midnight)] text-white" data-section="footer">
      <div className="site-wrap grid gap-12 py-16 md:grid-cols-[1.3fr_1fr] md:py-24">
        <div>
          <Logo variant="light" />
          <p className="mt-6 max-w-md text-white/75 body-lg">{siteConfig.purpose}</p>
          <p className="mt-6 text-sm text-white/75">{siteConfig.name}</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-3">
          {items.map((item) => (
            <Link key={item.href} href={item.href} className="text-white/80 hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="site-wrap overflow-hidden pb-8">
        <p
          aria-hidden="true"
          className="select-none text-[22vw] font-semibold leading-none tracking-[-0.07em] text-white/40 md:text-[18vw]"
        >
          COHDEI
        </p>
        <p className="mt-6 text-sm text-white/75">© {new Date().getFullYear()} COHDEI</p>
      </div>
    </footer>
  );
}
