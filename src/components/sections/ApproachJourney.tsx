"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import type { homepageContent } from "@/content/homepage";

export function ApproachJourney({ approach }: { approach: typeof homepageContent.approach }) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = section.current;
    if (!node) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        void Promise.all([import("gsap"), import("gsap/ScrollTrigger")])
          .then(([{ gsap }, { ScrollTrigger }]) => {
            if (cancelled) return;
            gsap.registerPlugin(ScrollTrigger);
            const media = gsap.matchMedia();
            media.add("(prefers-reduced-motion: no-preference)", () => {
              gsap.fromTo(
                node.querySelectorAll("path"),
                { strokeDashoffset: 1 },
                {
                  strokeDashoffset: 0,
                  ease: "none",
                  scrollTrigger: {
                    trigger: node,
                    start: "top 80%",
                    end: "bottom 80%",
                    scrub: true,
                  },
                },
              );
            });
            cleanup = () => media.revert();
          })
          .catch(() => undefined);
      },
      { rootMargin: "240px" },
    );
    observer.observe(node);
    return () => {
      cancelled = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <section className="approach" ref={section} data-section="approach">
      <div>
        <Reveal>
          <p className="label text-[var(--color-accent-text)]">Our approach</p>
          <h2 className="display-section mt-4">{approach.title}</h2>
        </Reveal>
        <ol>
          {approach.steps.map((step, index) => (
            <li key={step.title}>
              <span aria-hidden>0{index + 1}</span>
              {index < approach.steps.length - 1 && (
                <svg viewBox="0 0 2 100" preserveAspectRatio="none" aria-hidden>
                  <path
                    d="M1 0 V100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    pathLength="1"
                    strokeDasharray="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
