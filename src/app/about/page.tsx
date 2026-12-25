import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Why COHDEI exists, who it intends to serve, and how the organisation is being built.",
  path: "/about/",
});

export default async function AboutPage() {
  const about = await contentRepository.getAboutContent();

  return (
    <>
      <PageIntro eyebrow="About Us" title={about.title} body={about.intro} image={about.image} />
      <section className="site-wrap grid gap-16 py-24 md:grid-cols-2">
        <Reveal>
          <h2 className="display-sub">Why COHDEI exists</h2>
          <p className="mt-4 text-[var(--color-slate)] body-lg">{about.why}</p>
        </Reveal>
        <Reveal>
          <h2 className="display-sub">The communities we intend to serve</h2>
          <p className="mt-4 text-[var(--color-slate)] body-lg">{about.communities}</p>
        </Reveal>
      </section>
      <section className="relative min-h-[70dvh] overflow-hidden">
        <ImageReveal className="absolute inset-0">
          <SiteImage image={about.secondaryImage} sizes="100vw" />
        </ImageReveal>
        <div className="absolute inset-0 bg-[rgba(4,21,45,0.5)]" />
        <div className="site-wrap relative flex min-h-[70dvh] items-end py-20 text-white">
          <Reveal className="max-w-2xl">
            <h2 className="display-section">Organisational direction</h2>
            <p className="mt-6 text-white/80 body-lg">{about.direction}</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
