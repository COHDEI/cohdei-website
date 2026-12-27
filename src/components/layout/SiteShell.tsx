import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageTransition } from "@/components/motion/PageTransition";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { SiteHeader } from "@/components/navigation/SiteHeader";
import { contentRepository } from "@/content/repositories/content-repository";

export async function SiteShell({ children }: { children: React.ReactNode }) {
  const navigation = await contentRepository.getNavigation();

  return (
    <SmoothScroll>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <SiteHeader items={navigation.primary} />
      <main id="content" tabIndex={-1}>
        <PageTransition>{children}</PageTransition>
      </main>
      <SiteFooter items={navigation.footer} />
    </SmoothScroll>
  );
}
