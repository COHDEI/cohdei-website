import { TextLink } from "@/components/buttons/TextLink";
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
  const [{ hero, challenge, approach, communities, involved }, areas] = await Promise.all([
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
      <ApproachJourney approach={approach} />

      <section className="community-voice" data-section="communities">
        <div className="site-wrap">
          <ImageReveal className="relative">
            <SiteImage
              image={communities.image}
              sizes="(max-width: 760px) 90vw, 38vw"
              className="object-[50%_36%]"
            />
          </ImageReveal>
          <Reveal>
            <p className="label text-[var(--color-sky)]">Community empowerment</p>
            <h2 className="display-section mt-5">{communities.title}</h2>
            <p className="body-lg mt-6 max-w-xl">{communities.body}</p>
            <TextLink className="mt-5" href="/our-work/community-empowerment/" tone="light">
              Explore community empowerment
            </TextLink>
          </Reveal>
        </div>
      </section>

      <section className="site-wrap section-space home-involved" data-section="involved">
        <Reveal>
          <p className="label text-[var(--color-primary)]">Get involved</p>
          <h2 className="display-section mt-4">{involved.title}</h2>
        </Reveal>
        <div className="grid gap-2">
          {involved.pathways.map(({ title, href }) => (
            <TextLink key={title} href={href}>
              {title}
            </TextLink>
          ))}
        </div>
      </section>
    </>
  );
}
