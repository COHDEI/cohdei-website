import { notFound } from "next/navigation";
import { PrimaryAction } from "@/components/buttons/TextLink";
import { PageIntro } from "@/components/editorial/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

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
  const area = await contentRepository.getFocusAreaBySlug(slug);
  if (!area) notFound();

  return (
    <>
      <PageIntro eyebrow="Our Work" title={area.title} body={area.summary} image={area.image} />
      <section className="site-wrap grid gap-12 py-24 md:grid-cols-2">
        <Reveal>
          <h2 className="display-sub">The challenge</h2>
          <p className="mt-4 text-[var(--color-slate)] body-lg">{area.challenge}</p>
        </Reveal>
        <Reveal>
          <h2 className="display-sub">Why it matters</h2>
          <p className="mt-4 text-[var(--color-slate)] body-lg">{area.whyItMatters}</p>
        </Reveal>
      </section>
      <section className="bg-[var(--color-soft)] py-24">
        <div className="site-wrap grid gap-12 md:grid-cols-2">
          <Reveal>
            <h2 className="display-sub">Intended approach</h2>
            <ul className="mt-6 grid gap-4">
              {area.approach.map((item) => (
                <li key={item} className="text-[var(--color-slate)] body-lg">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal>
            <h2 className="display-sub">Intended community benefits</h2>
            <ul className="mt-6 grid gap-4">
              {area.benefits.map((item) => (
                <li key={item} className="text-[var(--color-slate)] body-lg">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
      <Reveal className="site-wrap py-24">
        <h2 className="display-section">Take part in this work</h2>
        <p className="mt-4 max-w-2xl text-[var(--color-slate)] body-lg">
          Volunteers and partners can help COHDEI prepare responsible community programmes.
        </p>
        <div className="mt-8">
          <PrimaryAction href="/get-involved/" tone="solid">
            Get involved
          </PrimaryAction>
        </div>
      </Reveal>
    </>
  );
}
