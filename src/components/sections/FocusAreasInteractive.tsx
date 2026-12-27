import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SiteImage } from "@/components/media/SiteImage";
import { Reveal } from "@/components/motion/Reveal";
import type { FocusArea } from "@/content/types/content";

export function FocusAreasInteractive({ areas }: { areas: FocusArea[] }) {
  if (!areas.length) return null;
  return (
    <section
      className="site-wrap section-space"
      aria-labelledby="focus-heading"
      data-section="focus"
    >
      <Reveal>
        <p className="label text-[var(--color-primary)]">Our work</p>
        <h2 id="focus-heading" className="display-section mt-4">
          Our focus areas
        </h2>
      </Reveal>
      <div className="focus-index">
        {areas.map((area, index) => (
          <Link
            key={area.slug}
            href={`/our-work/${area.slug}/`}
            data-area={area.slug}
            className="focus-entry"
          >
            <div className="focus-photo media-frame">
              <SiteImage image={area.image} sizes="(max-width: 760px) 90vw, 46vw" />
            </div>
            <div className="focus-note">
              <span className="label" aria-hidden>
                0{index + 1}
              </span>
              <h3>{area.title}</h3>
              <ArrowUpRight aria-hidden />
              <p>{area.summary}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
