import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ApproachJourney } from "@/components/sections/ApproachJourney";
import { FocusAreasInteractive } from "@/components/sections/FocusAreasInteractive";
import { OneHealthExperience } from "@/components/sections/OneHealthExperience";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "COHDEI",
  description:
    "COHDEI brings people, animals and the environment into one approach to community health, with attention to underserved and hard-to-reach communities.",
  path: "/",
});

export default async function HomePage() {
  const homepage = await contentRepository.getHomepage();
  const areas = await contentRepository.getFocusAreas();

  return (
    <>
      <section className="relative min-h-[100dvh] bg-[var(--color-soft)] pt-[var(--header-h)]">
        <div className="grid min-h-[calc(100dvh-var(--header-h))] grid-cols-1 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="site-wrap hero-copy flex flex-col justify-end py-12 lg:max-w-none lg:px-[max(var(--space-gutter),calc((100vw-var(--content-max))/2))] lg:py-20">
            <p className="label text-[var(--color-primary)]">{homepage.hero.eyebrow}</p>
            <h1 className="display-hero mt-6 max-w-xl">
              Health begins with <span className="serif-em">connection.</span>
            </h1>
            <p className="mt-6 max-w-lg text-[var(--color-slate)] body-lg">
              {homepage.hero.support}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-5">
              <PrimaryAction href={homepage.hero.primary.href} tone="solid">
                {homepage.hero.primary.label}
              </PrimaryAction>
              <TextLink href={homepage.hero.secondary.href}>
                {homepage.hero.secondary.label}
              </TextLink>
            </div>
          </div>
          <div className="px-4 pb-6 lg:py-6 lg:pr-6 lg:pl-0">
            <ImageReveal
              immediate
              className="relative min-h-[58vh] w-full lg:min-h-[calc(100dvh-var(--header-h)-3rem)]"
            >
              <SiteImage
                image={homepage.hero.image}
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </ImageReveal>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="site-wrap grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <p className="label text-[var(--color-primary)]">The challenge</p>
            <h2 className="display-section mt-4">{homepage.challenge.title}</h2>
            <p className="mt-6 max-w-xl text-[var(--color-slate)] body-lg">
              {homepage.challenge.body}
            </p>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-1">
            <ImageReveal className="relative aspect-[4/3]">
              <SiteImage image={homepage.challenge.image} />
            </ImageReveal>
            <ImageReveal className="relative hidden aspect-[5/4] md:block lg:ml-16 lg:w-[78%]">
              <SiteImage image={homepage.challenge.secondaryImage} />
            </ImageReveal>
          </div>
        </div>
      </section>

      <OneHealthExperience />
      <FocusAreasInteractive areas={areas} />
      <ApproachJourney />

      <section className="bg-[var(--color-ice)] py-24 md:py-32">
        <div className="site-wrap grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <ImageReveal className="relative aspect-[3/4]">
            <SiteImage image={homepage.communities.image} />
          </ImageReveal>
          <Reveal>
            <p className="label text-[var(--color-primary)]">Communities</p>
            <h2 className="display-section mt-4">{homepage.communities.title}</h2>
            <p className="mt-6 max-w-xl text-[var(--color-slate)] body-lg">
              {homepage.communities.body}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <Reveal className="site-wrap max-w-4xl">
          <p className="label text-[var(--color-primary)]">Accountability</p>
          <h2 className="display-section mt-4">{homepage.accountability.title}</h2>
          <p className="mt-6 text-[var(--color-slate)] body-lg">{homepage.accountability.body}</p>
        </Reveal>
      </section>

      <section className="relative overflow-hidden bg-[var(--color-deep)] py-24 text-white md:py-32">
        <div className="site-wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="display-section">{homepage.involved.title}</h2>
            <div className="mt-10 grid gap-8">
              {homepage.involved.pathways.map((pathway) => (
                <div key={pathway.title}>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{pathway.title}</h3>
                  <p className="mt-2 max-w-md text-white/75">{pathway.body}</p>
                  <div className="mt-3">
                    <TextLink href={pathway.href} tone="light">
                      Continue
                    </TextLink>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
          <ImageReveal className="relative aspect-[4/5]">
            <SiteImage image={homepage.involved.image} />
          </ImageReveal>
        </div>
      </section>
    </>
  );
}
