"use client";

import { useState } from "react";
import { SiteImage } from "@/components/media/SiteImage";
import { TextLink } from "@/components/buttons/TextLink";
import { ImageReveal } from "@/components/motion/ImageReveal";
import type { FocusArea } from "@/content/types/content";

export function FocusAreasInteractive({ areas }: { areas: FocusArea[] }) {
  const [active, setActive] = useState(0);
  const current = areas[active] ?? areas[0];

  if (!current) return null;

  return (
    <section
      className="bg-[var(--color-soft)] py-24 md:py-32"
      aria-labelledby="focus-heading"
      data-section="focus"
    >
      <div className="site-wrap">
        <p className="label text-[var(--color-primary)]">Our work</p>
        <h2 id="focus-heading" className="display-section mt-4 max-w-3xl">
          Four areas of attention, held together.
        </h2>
        <div className="mt-14 hidden gap-12 lg:grid lg:grid-cols-[0.85fr_1.15fr]">
          <div className="flex flex-col justify-center">
            {areas.map((area, index) => (
              <button
                key={area.slug}
                type="button"
                className={`py-5 text-left transition-colors duration-300 ${
                  index === active ? "text-[var(--color-ink)]" : "text-[var(--color-slate)]"
                }`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
              >
                <span className="block text-sm text-[var(--color-primary)]">0{index + 1}</span>
                <span className="mt-1 block text-4xl font-semibold tracking-[-0.045em]">
                  {area.title}
                </span>
              </button>
            ))}
          </div>
          <div>
            <ImageReveal key={current.slug} immediate className="relative aspect-[5/4]">
              <SiteImage image={current.image} sizes="(max-width: 1024px) 100vw, 50vw" />
            </ImageReveal>
            <p className="mt-6 max-w-xl text-[var(--color-slate)] body-lg">{current.summary}</p>
            <div className="mt-5">
              <TextLink href={`/our-work/${current.slug}/`}>Read about {current.title}</TextLink>
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-12 lg:hidden">
          {areas.map((area, index) => (
            <article key={area.slug}>
              <ImageReveal className="relative aspect-[4/5]">
                <SiteImage image={area.image} />
              </ImageReveal>
              <p className="mt-5 text-sm text-[var(--color-primary)]">0{index + 1}</p>
              <h3 className="display-sub mt-2">{area.title}</h3>
              <p className="mt-3 text-[var(--color-slate)]">{area.summary}</p>
              <div className="mt-4">
                <TextLink href={`/our-work/${area.slug}/`}>Read about {area.title}</TextLink>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
