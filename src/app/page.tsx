import { TextLink } from "@/components/buttons/TextLink";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { ApproachJourney } from "@/components/sections/ApproachJourney";
import { FocusAreasInteractive } from "@/components/sections/FocusAreasInteractive";
import { HeroCinematic } from "@/components/sections/HeroCinematic";
import { OneHealthExperience } from "@/components/sections/OneHealthExperience";
import { EarthFallback } from "@/components/three/EarthFallback";
import { homepageContent } from "@/content/homepage";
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
      <HeroCinematic hero={homepage.hero} />

      <section className="py-24 md:py-32" data-section="challenge">
        <div className="site-wrap">
          <Reveal className="max-w-4xl">
            <p className="label text-[var(--color-primary)]">The challenge</p>
            <TextReveal as="h2" className="display-section mt-4">
              {homepage.challenge.title}
            </TextReveal>
            <p className="mt-6 max-w-2xl text-[var(--color-slate)] body-lg">
              {homepage.challenge.body}
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-[1.25fr_0.75fr]">
            <ImageReveal className="relative min-h-[22rem] md:min-h-[34rem]">
              <SiteImage image={homepage.challenge.image} />
            </ImageReveal>
            <ImageReveal className="relative min-h-[22rem] md:mt-20">
              <SiteImage image={homepage.challenge.secondaryImage} />
            </ImageReveal>
          </div>
        </div>
      </section>

      <ErrorBoundary
        fallback={
          <section
            className="bg-[var(--color-midnight)] py-24 text-white"
            data-section="one-health"
            aria-labelledby="one-health-heading"
          >
            <div className="site-wrap grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="label text-[var(--color-sky)]">One Health</p>
                <h2 id="one-health-heading" className="display-section mt-4">
                  {homepageContent.oneHealth.stages[0]?.title}
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
                  {homepageContent.oneHealth.stages[0]?.body}
                </p>
              </div>
              <div className="relative mx-auto h-[26rem] w-full max-w-[36rem] md:h-[36rem]">
                <EarthFallback />
              </div>
            </div>
          </section>
        }
      >
        <OneHealthExperience />
      </ErrorBoundary>
      <FocusAreasInteractive areas={areas} />
      <ApproachJourney />

      <section className="relative min-h-[80dvh] overflow-hidden" data-section="communities">
        <ImageReveal className="absolute inset-0">
          <SiteImage image={homepage.communities.image} sizes="100vw" />
        </ImageReveal>
        <div className="absolute inset-0 bg-[rgba(4,21,45,0.48)]" />
        <div className="site-wrap relative flex min-h-[80dvh] items-end py-20 text-white">
          <Reveal className="max-w-2xl">
            <p className="label text-[var(--color-sky)]">Communities</p>
            <h2 className="display-section mt-4">{homepage.communities.title}</h2>
            <p className="mt-6 text-white/90 body-lg">{homepage.communities.body}</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 md:py-32" data-section="accountability">
        <Reveal className="site-wrap max-w-4xl">
          <p className="label text-[var(--color-primary)]">Accountability</p>
          <h2 className="display-section mt-4">{homepage.accountability.title}</h2>
          <p className="mt-6 text-[var(--color-slate)] body-lg">{homepage.accountability.body}</p>
        </Reveal>
      </section>

      <section className="bg-[var(--color-deep)] py-24 text-white md:py-32" data-section="involved">
        <div className="site-wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <h2 className="display-section">{homepage.involved.title}</h2>
            <div className="mt-10 grid gap-8">
              {homepage.involved.pathways.map((pathway) => (
                <div key={pathway.title}>
                  <h3 className="text-2xl font-semibold tracking-[-0.03em]">{pathway.title}</h3>
                  <p className="mt-2 max-w-md text-white/90">{pathway.body}</p>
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
