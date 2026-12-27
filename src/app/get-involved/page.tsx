import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";
import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Get involved",
  description:
    "Volunteer your time, contribute professional skills or explore an institutional partnership with COHDEI.",
  path: "/get-involved/",
});

export default async function GetInvolvedPage() {
  const { participation } = await contentRepository.getContactInformation();

  return (
    <>
      <div className="site-wrap editorial-opening editorial-pair">
        <div>
          <PageIntro
            eyebrow="Get involved"
            title={participation.title}
            body={participation.intro}
          />
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <PrimaryAction href="/get-involved/volunteer/" tone="solid">
              Volunteer
            </PrimaryAction>
            <TextLink href="/get-involved/partnerships/">Partner with us</TextLink>
            <TextLink href="/donate/">Donations</TextLink>
          </div>
        </div>
        <ImageReveal className="relative aspect-[5/4] md:aspect-square" immediate>
          <SiteImage image={participation.image} priority />
        </ImageReveal>
      </div>
      <section className="bg-[var(--color-sand)]">
        <div className="site-wrap section-space editorial-pair">
          <Reveal>
            <h2 className="display-sub">A question about your community?</h2>
          </Reveal>
          <Reveal>
            <p className="body-lg max-w-xl">
              Start with the issue that affects daily life. It might be a long journey to a clinic
              or a water source shared by households and farms.
            </p>
            <TextLink href="/contact/" className="mt-4">
              Contact options
            </TextLink>
          </Reveal>
        </div>
      </section>
    </>
  );
}
