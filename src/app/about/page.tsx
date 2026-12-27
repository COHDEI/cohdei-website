import { Logo } from "@/components/brand/Logo";
import { TextLink } from "@/components/buttons/TextLink";
import { Disclosure } from "@/components/editorial/Disclosure";
import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "About us",
  description:
    "Meet COHDEI, an emerging NGO focused on rural and underserved communities. Explore our purpose, values and One Health emblem.",
  path: "/about/",
});

export default async function AboutPage() {
  const about = await contentRepository.getAboutContent();

  return (
    <>
      <div className="site-wrap editorial-pair editorial-opening">
        <PageIntro eyebrow="About COHDEI" title={about.title} body={about.intro}>
          <TextLink href="/our-work/" className="mt-5">
            Our focus areas
          </TextLink>
        </PageIntro>
        <ImageReveal immediate className="relative aspect-[5/4] md:aspect-[5/6]">
          <SiteImage image={about.image} priority />
        </ImageReveal>
      </div>
      <section className="bg-[var(--color-ice)]">
        <div className="site-wrap section-space editorial-pair">
          <div className="grid gap-9 md:order-2">
            <Reveal>
              <h2 className="display-sub">Our mission</h2>
              <p className="body-lg mt-3 text-[var(--color-slate)]">{about.why}</p>
            </Reveal>
            <Reveal>
              <h2 className="display-sub">Our vision</h2>
              <p className="body-lg mt-3 text-[var(--color-slate)]">{about.vision}</p>
            </Reveal>
            <Reveal>
              <h2 className="display-sub">What we value</h2>
              <p className="body-lg mt-3 text-[var(--color-slate)]">{about.values}</p>
            </Reveal>
          </div>
          <ImageReveal className="relative aspect-[3/2] md:aspect-square">
            <SiteImage image={about.secondaryImage} />
          </ImageReveal>
        </div>
      </section>
      <section className="site-wrap section-space editorial-pair">
        <Reveal>
          <p className="label text-[var(--color-primary)]">Our emblem</p>
          <h2 className="display-section mt-4">What connects us</h2>
          <p className="body-lg mt-5 text-[var(--color-slate)]">
            The white cross at the centre brings four parts of daily life together around a shared
            goal of prevention and care.
          </p>
          <div className="mt-5">
            {about.emblem.map((topic) => (
              <Disclosure key={topic.title} {...topic} />
            ))}
          </div>
          <TextLink href="/one-health/" className="mt-5">
            Explore One Health
          </TextLink>
        </Reveal>
        <div className="grid place-items-center rounded-[var(--radius-lg)] bg-[var(--color-deep)] p-12 md:aspect-square">
          <Logo variant="emblem" className="h-auto w-full max-w-[18rem]" />
        </div>
      </section>
    </>
  );
}
