import { Heart } from "lucide-react";
import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { ApproachJourney } from "@/components/sections/ApproachJourney";
import { FocusAreasInteractive } from "@/components/sections/FocusAreasInteractive";
import { HeroCinematic } from "@/components/sections/HeroCinematic";
import { OneHealthExperience } from "@/components/sections/OneHealthExperience";
import { siteConfig } from "@/config/site";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: siteConfig.shortName,
  description: siteConfig.purpose,
  path: "/",
});

export default async function HomePage() {
  const [{ hero, challenge, approach, communities, involved, donation }, areas] = await Promise.all([
    contentRepository.getHomepage(),
    contentRepository.getFocusAreas(),
  ]);

  return (
    <>
      <HeroCinematic hero={hero} />
      <section className="site-wrap section-space water-question" data-section="challenge">
        <Reveal>
          <p className="label text-[var(--color-water)]">The challenge</p>
          <h2 className="display-section mt-4">{challenge.title}</h2>
          <p className="body-lg mt-6 text-[var(--color-slate)]">{challenge.body}</p>
          <p className="body-lg mt-4 font-medium">{challenge.conclusion}</p>
          <TextLink href="/one-health/" className="mt-5">
            What is One Health?
          </TextLink>
        </Reveal>
        <div className="water-photos">
          <ImageReveal>
            <SiteImage image={challenge.image} sizes="(max-width: 760px) 64vw, 36vw" />
          </ImageReveal>
          <ImageReveal>
            <SiteImage image={challenge.secondaryImage} sizes="(max-width: 760px) 50vw, 26vw" />
          </ImageReveal>
        </div>
      </section>

      <OneHealthExperience />
      <FocusAreasInteractive areas={areas} />
      <div className="community-voice">
        <div className="site-wrap section-space">
          <section data-section="communities">
            <ImageReveal className="relative">
              <SiteImage
                image={communities.image}
                sizes="(max-width: 850px) 90vw, 40vw"
                className="object-[50%_35%]"
                defer
              />
            </ImageReveal>
            <Reveal>
              <h2 className="display-sub">{communities.title}</h2>
              <p className="mt-3 max-w-xl leading-relaxed text-[var(--color-slate)]">
                {communities.body}
              </p>
              <TextLink className="mt-2" href="/our-work/community-empowerment/">
                Community empowerment
              </TextLink>
            </Reveal>
          </section>
          <ApproachJourney approach={approach} />
        </div>
      </div>

      <section className="home-involved" data-section="involved">
        <div className="involved-photo">
          <SiteImage image={involved.image} sizes="(max-width: 767px) 100vw, 48vw" defer />
        </div>
        <div className="site-wrap">
          <Reveal>
            <p className="label">Get involved</p>
            <h2 className="display-section">{involved.title}</h2>
            <p className="body-lg">{involved.intro}</p>
            <div className="involved-options">
              <PrimaryAction href={involved.volunteer.href} tone="light">
                {involved.volunteer.title}
              </PrimaryAction>
              <TextLink href={involved.partner.href} tone="light">
                {involved.partner.title}
              </TextLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        className="site-wrap section-space home-giving"
        data-section="donations"
        aria-labelledby="home-donate-title"
      >
        <ImageReveal className="giving-left relative">
          <SiteImage image={donation.left} sizes="(max-width: 767px) 42vw, 21vw" defer />
        </ImageReveal>
        <Reveal className="giving-copy">
          <p className="label flex items-center justify-center gap-2 text-[var(--color-primary)]">
            <Heart size={18} aria-hidden /> Donations
          </p>
          <h2 id="home-donate-title" className="display-section">
            {donation.title}
          </h2>
          <p className="body-lg text-[var(--color-slate)]">{donation.body}</p>
          <PrimaryAction href="/donate/" tone="solid">
            Explore giving options
          </PrimaryAction>
        </Reveal>
        <ImageReveal className="giving-right relative">
          <SiteImage image={donation.right} sizes="(max-width: 767px) 42vw, 21vw" defer />
        </ImageReveal>
      </section>
    </>
  );
}
