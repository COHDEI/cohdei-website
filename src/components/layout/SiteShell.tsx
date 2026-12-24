import { SiteFooter } from "@/components/layout/SiteFooter";
import { PageEnter } from "@/components/motion/PageEnter";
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
      <main id="content">
        <PageEnter>{children}</PageEnter>
      </main>
      <SiteFooter items={navigation.footer} />
    </SmoothScroll>
  );
}
