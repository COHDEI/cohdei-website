"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/motion/Reveal";
import { homepageContent } from "@/content/homepage";

gsap.registerPlugin(ScrollTrigger);

export function ApproachJourney() {
  const pathRef = useRef<SVGPathElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    const section = sectionRef.current;
    if (!path || !section) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const length = path.getTotalLength();
    path.style.strokeDasharray = `${length}`;
    path.style.strokeDashoffset = reduce ? "0" : `${length}`;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          end: "bottom 60%",
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 md:py-32" aria-labelledby="approach-heading">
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
            className="pointer-events-none absolute left-4 top-0 hidden h-full w-8 md:block"
            viewBox="0 0 20 600"
            aria-hidden
          >
            <path
              ref={pathRef}
              d="M10 0 C 10 80, 10 80, 10 140 S 10 220, 10 280 S 10 360, 10 420 S 10 520, 10 600"
              fill="none"
              stroke="#1255D9"
              strokeWidth="3"
            />
          </svg>
          <ol className="grid gap-10 md:pl-16">
            {homepageContent.approach.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal className="grid gap-3 md:grid-cols-[5rem_1fr] md:items-baseline">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-ice)] text-sm font-semibold text-[var(--color-primary)]">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="display-sub">{step.title}</h3>
                    <p className="mt-2 max-w-2xl text-[var(--color-slate)]">{step.body}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
