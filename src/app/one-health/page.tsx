import { PageIntro } from "@/components/editorial/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { OneHealthExperience } from "@/components/sections/OneHealthExperience";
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
      <Reveal className="site-wrap py-8">
        <p className="max-w-3xl text-sm text-[var(--color-slate)]">{content.sourceNote}</p>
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
      <section className="site-wrap grid gap-10 py-16 md:grid-cols-3">
        {content.domains.map((domain) => (
          <Reveal key={domain.title}>
            <h2 className="display-sub">{domain.title}</h2>
            <p className="mt-4 text-[var(--color-slate)]">{domain.body}</p>
          </Reveal>
        ))}
      </section>
      <OneHealthExperience />
      <Reveal className="site-wrap py-20">
        <h2 className="display-section max-w-3xl">How COHDEI intends to apply this approach</h2>
        <p className="mt-6 max-w-3xl text-[var(--color-slate)] body-lg">{content.application}</p>
      </Reveal>
    </>
  );
}
