import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";
import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { HealthLandscape } from "@/components/sections/HealthLandscape";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

const illustrations = {
  "human-health": "people",
  "animal-health": "animal",
  "environmental-health": "plant",
  "community-empowerment": "community",
} as const;

export async function generateStaticParams() {
  const areas = await contentRepository.getFocusAreas();
  return areas.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const area = await contentRepository.getFocusAreaBySlug(slug);
  if (!area) return {};
  return createMetadata({
    title: area.title,
    description: area.summary,
    path: `/our-work/${area.slug}/`,
  });
}

export default async function FocusAreaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const areas = await contentRepository.getFocusAreas();
  const index = areas.findIndex((area) => area.slug === slug);
  const area = areas[index];
  if (!area) notFound();
  const next = areas[(index + 1) % areas.length];
  const wide = area.slug === "environmental-health" || area.slug === "human-health";

  return (
    <article data-programme={area.slug}>
      <div className="site-wrap programme-intro editorial-opening">
        <PageIntro
          eyebrow={
            <Link
              href="/our-work/"
              className="inline-flex min-h-11 items-center gap-2 hover:underline"
            >
              <ArrowLeft size={16} aria-hidden /> Our work
            </Link>
          }
          title={area.title}
          body={area.summary}
        />
        <ImageReveal immediate className="programme-photo relative">
          <SiteImage image={area.image} priority sizes={wide ? "100vw" : undefined} />
        </ImageReveal>
      </div>
      <section className="programme-context">
        <div className="site-wrap section-space editorial-pair">
          <Reveal>
            <h2 className="display-section">{area.challenge}</h2>
            <p className="body-lg mt-5 max-w-xl">{area.whyItMatters}</p>
          </Reveal>
          <Reveal className="media-frame aspect-[4/3]">
            <HealthLandscape stage={illustrations[area.slug]} />
          </Reveal>
        </div>
      </section>
      <section className="site-wrap section-space">
        <h2 className="display-sub">How we aim to help</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
          {area.approach.map((item, step) => (
            <li key={item}>
              <Reveal>
                <span className="label text-[var(--accent)]" aria-hidden>
                  0{step + 1}
                </span>
                <h3 className="mt-3 text-xl font-semibold">{item}</h3>
                <p className="mt-3 leading-relaxed text-[var(--color-slate)]">
                  {area.benefits[step]}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6">
          <PrimaryAction href="/get-involved/" tone="solid">
            Get involved
          </PrimaryAction>
          {next && next !== area ? (
            <TextLink href={`/our-work/${next.slug}/`}>Explore {next.title}</TextLink>
          ) : null}
        </div>
      </section>
    </article>
  );
}
