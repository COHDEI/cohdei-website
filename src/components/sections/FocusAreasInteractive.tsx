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
    <section className="bg-[var(--color-soft)] py-24 md:py-32" aria-labelledby="focus-heading">
      <div className="site-wrap">
        <p className="label text-[var(--color-primary)]">Our work</p>
        <h2 id="focus-heading" className="display-section mt-4 max-w-3xl">
          Four areas of attention, held together.
        </h2>
        <div className="mt-14 grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="flex flex-col">
            {areas.map((area, index) => (
              <button
                key={area.slug}
                type="button"
                className={`rounded-[var(--radius-md)] border-0 px-4 py-5 text-left transition-colors duration-300 ${
                  index === active
                    ? "bg-white text-[var(--color-ink)]"
                    : "text-[var(--color-slate)] hover:bg-white/70"
                }`}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
              >
                <span className="block text-sm text-[var(--color-primary)]">0{index + 1}</span>
                <span className="mt-1 block text-3xl font-semibold tracking-[-0.04em]">
                  {area.title}
                </span>
                <span className="mt-2 block max-w-md text-[var(--color-slate)]">
                  {area.summary}
                </span>
              </button>
            ))}
          </div>
          <div>
            <ImageReveal
              key={current.slug}
              immediate
              className="relative aspect-[4/5] md:aspect-[5/4]"
            >
              <SiteImage image={current.image} sizes="(max-width: 1024px) 100vw, 50vw" />
            </ImageReveal>
            <div className="mt-6">
              <TextLink href={`/our-work/${current.slug}/`}>Read about {current.title}</TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
