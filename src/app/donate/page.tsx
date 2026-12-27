import { ArrowDown, ArrowUpRight } from "lucide-react";
import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";
import { EmailLink } from "@/components/editorial/EmailLink";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { getPublicContact } from "@/config/site";
import { donateContent } from "@/content/donate";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";
import "@/styles/donate.css";

export const metadata = createMetadata({
  title: "Donate",
  description:
    "Find current giving options and learn how you could support COHDEI’s goals for health, clean water and rural livelihoods.",
  path: "/donate/",
});

export default async function DonatePage() {
  const { donationUrl, donationEmail } = getPublicContact();
  const areas = await contentRepository.getFocusAreas();

  return (
    <article className="giving-page">
      <div className="site-wrap giving-intro">
        <div className="hero-copy">
          <p className="label text-[var(--color-primary)]">Donate to COHDEI</p>
          <h1 className="display-hero mt-4">{donateContent.title}</h1>
          <p className="body-lg mt-6 max-w-xl text-[var(--color-slate)]">
            {donateContent.introduction}
          </p>
          <div className="giving-options">
            {donationUrl ? (
              <div>
                <a
                  href={donationUrl}
                  data-donation-link
                  className="btn-motion giving-link"
                  rel="noreferrer"
                >
                  Donate online <ArrowUpRight size={20} aria-hidden />
                </a>
                <p className="mt-3 text-sm text-[var(--color-slate)]">
                  This link takes you to an external giving page.
                </p>
              </div>
            ) : (
              <p className="font-semibold" data-donation-unavailable>
                Online giving is not available yet.
              </p>
            )}
            {donationEmail ? (
              <div data-donation-enquiry>
                <p>Have a question about making a gift?</p>
                <EmailLink email={donationEmail} />
              </div>
            ) : null}
            <a className="giving-jump" href="#other-ways">
              Other ways to help <ArrowDown size={18} aria-hidden />
            </a>
          </div>
        </div>
        <ImageReveal className="giving-portrait" immediate>
          <SiteImage
            image={donateContent.portrait}
            priority
            sizes="(max-width: 767px) 90vw, (max-width: 1540px) 46vw, 710px"
          />
        </ImageReveal>
      </div>

      {areas.length > 0 ? (
        <section aria-labelledby="giving-priorities" className="giving-priorities">
          <div className="site-wrap giving-columns">
            <Reveal>
              <p className="label text-[var(--color-sky)]">Our priorities</p>
              <h2 id="giving-priorities" className="display-section mt-4">
                What your support could help make possible
              </h2>
            </Reveal>
            <ul className="giving-goals">
              {areas.map((area) => (
                <li key={area.slug}>
                  <Reveal>
                    <h3>
                      <TextLink href={`/our-work/${area.slug}/`} tone="light">
                        {area.title}
                      </TextLink>
                    </h3>
                    <p className="max-w-lg leading-relaxed text-[var(--color-ice)]">
                      {donateContent.priorities[area.slug]}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      <section className="site-wrap section-space giving-columns" aria-labelledby="other-ways">
        <h2 id="other-ways" tabIndex={-1} className="display-section">
          Give your time or expertise.
        </h2>
        <Reveal>
          <p className="body-lg max-w-xl text-[var(--color-slate)]">{donateContent.otherWays}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <PrimaryAction tone="solid" href="/get-involved/volunteer/">
              Explore volunteering
            </PrimaryAction>
            <TextLink href="/get-involved/partnerships/">Partner with COHDEI</TextLink>
          </div>
        </Reveal>
      </section>
    </article>
  );
}
