import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { TextLink } from "@/components/buttons/TextLink";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Our Work",
  description:
    "The four focus areas of COHDEI: human health, animal health, environmental health and community empowerment.",
  path: "/our-work/",
});

export default async function OurWorkPage() {
  const areas = await contentRepository.getFocusAreas();

  return (
    <>
      <PageIntro
        eyebrow="Our Work"
        title="Four connected areas of community health."
        body="COHDEI's intended work spans human health, animal health, environmental health and community empowerment."
        image={{
          src: "/images/community/village-gathering.jpg",
          alt: "Children and a young man standing together in a village street",
          width: 2400,
          height: 3200,
        }}
      />
      <section className="site-wrap grid gap-20 py-24">
        {areas.map((area, index) => (
          <article key={area.slug} className="grid items-end gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <p className="label text-[var(--color-primary)]">0{index + 1}</p>
              <h2 className="display-section mt-3">{area.title}</h2>
              <p className="mt-5 max-w-xl text-[var(--color-slate)] body-lg">{area.summary}</p>
              <div className="mt-6">
                <TextLink href={`/our-work/${area.slug}/`}>Explore {area.title}</TextLink>
              </div>
            </Reveal>
            <ImageReveal className="relative aspect-[5/4]">
              <SiteImage image={area.image} />
            </ImageReveal>
          </article>
        ))}
      </section>
    </>
  );
}
