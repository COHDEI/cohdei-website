"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";
import { SiteImage } from "@/components/media/SiteImage";
import type { homepageContent } from "@/content/homepage";

gsap.registerPlugin(ScrollTrigger);

type Hero = (typeof homepageContent)["hero"];

export function HeroCinematic({ hero }: { hero: Hero }) {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
      timeline
        .fromTo(".hero-photo", { scale: 1.12 }, { scale: 1, duration: 1.6 }, 0)
        .from(".hero-kicker", { y: 18, opacity: 0, duration: 0.7 }, 0.18)
        .from(".hero-line", { yPercent: 110, duration: 0.9, stagger: 0.1 }, 0.28)
        .from(".hero-em", { y: 16, opacity: 0, duration: 0.7 }, 0.58)
        .from(".hero-support", { y: 18, opacity: 0, duration: 0.7 }, 0.7)
        .from(".hero-actions", { y: 16, opacity: 0, duration: 0.65 }, 0.84)
        .from(".hero-scroll", { opacity: 0, duration: 0.5 }, 1.02);

      gsap.to(".hero-photo", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".hero-copy", {
        yPercent: -8,
        opacity: 0.35,
        ease: "none",
        scrollTrigger: {
          trigger: node,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, node);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative min-h-[100dvh] overflow-hidden bg-[var(--color-midnight)] text-white"
      data-section="hero"
    >
      <div className="hero-photo absolute inset-0">
        <SiteImage image={hero.image} priority sizes="100vw" className="object-[42%_46%]" />
      </div>
      <div className="hero-scrim absolute inset-0" />
      <div className="site-wrap hero-copy relative flex min-h-[100dvh] flex-col justify-end pb-[max(4rem,env(safe-area-inset-bottom))] pt-[calc(var(--header-h)+2rem)] md:pb-24">
        <p className="hero-kicker label text-[var(--color-sky)]">{hero.eyebrow}</p>
        <h1 className="display-hero mt-6 max-w-5xl">
          <span className="hero-mask">
            <span className="hero-line">Health begins with</span>
          </span>
          <span className="hero-mask">
            <span className="hero-line hero-em serif-em">connection.</span>
          </span>
        </h1>
        <p className="hero-support mt-6 max-w-xl text-white/80 body-lg">{hero.support}</p>
        <div className="hero-actions mt-10 flex flex-wrap items-center gap-5">
          <PrimaryAction href={hero.primary.href} tone="light">
            {hero.primary.label}
          </PrimaryAction>
          <TextLink href={hero.secondary.href} tone="light">
            {hero.secondary.label}
          </TextLink>
        </div>
        <p className="hero-scroll mt-12 text-sm tracking-[0.18em] text-white/80 uppercase">
          Scroll
        </p>
      </div>
    </section>
  );
}
