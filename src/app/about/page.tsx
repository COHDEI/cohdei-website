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
      <section className="bg-[var(--color-sand)]">
        <div className="site-wrap section-space editorial-pair">
          <div className="grid gap-9 md:order-2">
            <Reveal>
              <h2 className="display-sub">Our mission</h2>
              <p className="body-lg mt-3">{about.why}</p>
            </Reveal>
            <Reveal>
              <h2 className="display-sub">Our vision</h2>
              <p className="body-lg mt-3">{about.vision}</p>
            </Reveal>
            <Reveal>
              <h2 className="display-sub">What we value</h2>
              <p className="body-lg mt-3">{about.values}</p>
            </Reveal>
          </div>
          <ImageReveal className="relative aspect-[3/2] md:aspect-square">
            <SiteImage image={about.secondaryImage} />
          </ImageReveal>
        </div>
      </section>
      <section className="site-wrap section-space editorial-pair">
        <Reveal>
          <p className="label editorial-label">Our emblem</p>
          <h2 className="display-section mt-4">What connects us</h2>
          <p className="body-lg mt-5 text-[var(--color-muted)]">
            The brown cross brings four parts of daily life together around a shared goal of
            prevention and care.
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
        <Logo
          variant="emblem"
          alt="People, cattle, a seedling and a tap surround a brown cross in the COHDEI emblem"
          className="mx-auto h-auto w-3/5 max-w-[21rem]"
        />
      </section>
    </>
  );
}
