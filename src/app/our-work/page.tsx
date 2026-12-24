import Link from "next/link";
import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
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
        body="COHDEI's intended work spans human health, animal health, environmental health and community empowerment. Each area has its own page."
      />
      <section className="site-wrap grid gap-16 pb-24">
        {areas.map((area, index) => (
          <article
            key={area.slug}
            className={`grid items-center gap-10 lg:grid-cols-2 ${index % 2 ? "lg:[&>div:first-child]:order-2" : ""}`}
          >
            <ImageReveal className="relative aspect-[4/3]">
              <SiteImage image={area.image} />
            </ImageReveal>
            <Reveal>
              <p className="label text-[var(--color-primary)]">0{index + 1}</p>
              <h2 className="display-section mt-3">{area.title}</h2>
              <p className="mt-5 max-w-xl text-[var(--color-slate)] body-lg">{area.summary}</p>
              <Link
                href={`/our-work/${area.slug}/`}
                className="mt-6 inline-flex font-semibold text-[var(--color-primary)]"
              >
                Explore {area.title}
              </Link>
            </Reveal>
          </article>
        ))}
      </section>
    </>
  );
}
