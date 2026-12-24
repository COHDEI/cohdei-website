"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/motion/Reveal";
import { homepageContent } from "@/content/homepage";

gsap.registerPlugin(ScrollTrigger);

export function ApproachJourney() {
  const desktopPath = useRef<SVGPathElement>(null);
  const mobilePath = useRef<SVGPathElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const paths = [desktopPath.current, mobilePath.current].filter(
      (path): path is SVGPathElement => Boolean(path),
    );
    if (!section || paths.length === 0) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    for (const path of paths) {
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = reduce ? "0" : `${length}`;
    }
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.to(paths, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          end: "bottom 55%",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32"
      aria-labelledby="approach-heading"
      data-section="approach"
    >
      <div className="site-wrap">
        <Reveal>
          <p className="label text-[var(--color-primary)]">Approach</p>
          <h2 id="approach-heading" className="display-section mt-4 max-w-3xl">
            {homepageContent.approach.title}
          </h2>
          <p className="mt-5 max-w-2xl text-[var(--color-slate)] body-lg">
            {homepageContent.approach.intro}
          </p>
        </Reveal>
        <div className="relative mt-16">
          <svg
            className="pointer-events-none absolute inset-x-0 top-8 hidden h-24 w-full lg:block"
            viewBox="0 0 1200 80"
            aria-hidden
          >
            <path
              ref={desktopPath}
              d="M20 40 C 180 8, 260 72, 400 40 S 640 8, 800 40 S 1040 72, 1180 40"
              fill="none"
              stroke="#125CDE"
              strokeWidth="2.5"
            />
          </svg>
          <svg
            className="pointer-events-none absolute left-3 top-0 h-full w-6 lg:hidden"
            viewBox="0 0 20 600"
            aria-hidden
          >
            <path
              ref={mobilePath}
              d="M10 0 C 10 80, 10 80, 10 140 S 10 220, 10 280 S 10 360, 10 420 S 10 520, 10 600"
              fill="none"
              stroke="#125CDE"
              strokeWidth="2.5"
            />
          </svg>
          <ol className="grid gap-10 pl-10 lg:grid-cols-6 lg:gap-6 lg:pl-0">
            {homepageContent.approach.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal>
                  <span className="text-sm font-semibold tracking-[0.14em] text-[var(--color-primary)]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold tracking-[-0.03em]">{step.title}</h3>
                  <p className="mt-3 text-[var(--color-slate)]">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
