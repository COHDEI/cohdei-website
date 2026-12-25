import { PageIntro } from "@/components/editorial/PageIntro";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { Reveal } from "@/components/motion/Reveal";
import { OneHealthExperience } from "@/components/sections/OneHealthExperience";
import { EarthFallback } from "@/components/three/EarthFallback";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "One Health",
  description:
    "How human, animal and environmental health are connected, and how COHDEI intends to apply that approach.",
  path: "/one-health/",
});

export default async function OneHealthPage() {
  const content = await contentRepository.getOneHealthContent();

  return (
    <>
      <PageIntro
        eyebrow="One Health"
        title="Health is a shared system."
        body={content.definition}
        image={content.image}
      />
      <section className="site-wrap grid gap-12 py-24 md:grid-cols-3">
        {content.domains.map((domain) => (
          <Reveal key={domain.title}>
            <h2 className="display-sub">{domain.title}</h2>
            <p className="mt-4 text-[var(--color-slate)]">{domain.body}</p>
          </Reveal>
        ))}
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
                  Health is a shared system.
                </h2>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">
                  {content.definition}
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
      <Reveal className="site-wrap py-24">
        <h2 className="display-section max-w-3xl">How COHDEI intends to apply this approach</h2>
        <p className="mt-6 max-w-3xl text-[var(--color-slate)] body-lg">{content.application}</p>
        <p className="mt-8 max-w-3xl text-sm text-[var(--color-slate)]">{content.sourceNote}</p>
        <ul className="mt-4 flex flex-col gap-2">
          {content.sources.map((source) => (
            <li key={source.href}>
              <a
                href={source.href}
                className="text-[var(--color-primary)] underline-offset-4 hover:underline"
                rel="noreferrer"
              >
                {source.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </>
  );
}
