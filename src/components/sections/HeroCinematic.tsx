import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";
import { SiteImage } from "@/components/media/SiteImage";
import type { homepageContent } from "@/content/homepage";

type Hero = (typeof homepageContent)["hero"];

export function HeroCinematic({ hero }: { hero: Hero }) {
  const lastWord = hero.title.lastIndexOf(" ") + 1;
  return (
    <section className="home-hero site-wrap" data-section="hero" aria-labelledby="home-title">
      <div className="hero-copy">
        <p className="label">{hero.eyebrow}</p>
        <h1 id="home-title">
          {hero.title.slice(0, lastWord)}
          <span>
            {hero.title.slice(lastWord)}
            <svg aria-hidden="true" viewBox="0 0 420 20" preserveAspectRatio="none">
              <path
                pathLength="1"
                d="M4 16 Q141 -5 413 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p className="body-lg">{hero.support}</p>
        <div className="hero-actions">
          <PrimaryAction href={hero.primary.href} tone="solid">
            {hero.primary.label}
          </PrimaryAction>
          <TextLink href={hero.secondary.href}>{hero.secondary.label}</TextLink>
        </div>
      </div>
      <div className="hero-photo media-frame">
        <SiteImage
          image={hero.image}
          priority
          sizes="(max-width: 767px) 90vw, (min-width: 1550px) 725px, 47vw"
        />
      </div>
    </section>
  );
}
