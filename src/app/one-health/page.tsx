import { ArrowUpRight } from "lucide-react";
import { EmblemExplorer } from "@/components/editorial/EmblemExplorer";
import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { OneHealthExperience } from "@/components/sections/OneHealthExperience";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "What is One Health?",
  description:
    "Choose a symbol on COHDEI’s emblem to see how one water source connects the health of families, livestock, crops and the environment.",
  path: "/one-health/",
});

export default async function OneHealthPage() {
  const content = await contentRepository.getOneHealthContent();

  return (
    <>
      <div className="site-wrap editorial-opening">
        <div className="editorial-heading">
          <PageIntro eyebrow="Our approach" title="What is One Health?" body={content.definition} />
        </div>
        <EmblemExplorer topics={content.domains} />
      </div>
      <OneHealthExperience detail />
      <section className="site-wrap section-space editorial-pair">
        <ImageReveal className="relative aspect-[5/4]">
          <SiteImage image={content.image} />
        </ImageReveal>
        <Reveal>
          <h2 className="display-sub">One Health in practice</h2>
          <p className="body-lg mt-4 text-[var(--color-slate)]">{content.application}</p>
          <h3 className="label mt-10 text-[var(--color-primary)]">Further reading</h3>
          <p className="mt-3 text-[var(--color-slate)]">{content.sourceNote}</p>
          <ul className="mt-3">
            {content.sources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  className="inline-flex min-h-11 items-center gap-2 font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
                  rel="noreferrer"
                >
                  {source.label}
                  <ArrowUpRight className="shrink-0" size={18} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
