"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const revealTargets = [
  ".reveal",
  ".image-reveal:not(.is-immediate)",
  ".focus-entry",
  ".health-story",
  ".involved-photo",
  ".approach li",
  ".work-index article",
  "article > .hero-copy + div > section",
].join(", ");

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const page = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = page.current;
    if (!root || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    if (!motion.matches) return;

    // A single observer per page. Only stagger items that arrive in the same frame.
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const { target, isIntersecting } of entries) {
          if (!isIntersecting || !(target instanceof HTMLElement)) continue;
          observer.unobserve(target);
          if (!motion.matches || target.matches(":focus-within")) continue;
          target.style.setProperty("--arrival-delay", `${Math.min(order, 3) * 55}ms`);
          target.classList.add("is-revealed");
          order++;
        }
      },
      { rootMargin: "0px 0px -16px" },
    );
    root.querySelectorAll(revealTargets).forEach((node) => observer.observe(node));
    // The footer persists outside the changing route. Reveal it once per visit.
    const footer = document.querySelector(".site-footer:not(.is-revealed)");
    if (footer) observer.observe(footer);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <div key={pathname} ref={page} className="page-enter">
      {children}
    </div>
  );
}
