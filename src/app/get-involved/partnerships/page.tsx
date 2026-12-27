import { TextLink } from "@/components/buttons/TextLink";
import { EmailLink } from "@/components/editorial/EmailLink";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Partnerships",
  description:
    "Potential areas of collaboration with COHDEI in health education, community learning and support for local leadership.",
  path: "/get-involved/partnerships/",
});

export default async function PartnershipsPage() {
  const { contact, partnership } = await contentRepository.getContactInformation();
  const email = contact.partnershipEmail || contact.contactEmail;

  return (
    <>
      <div className="bg-[var(--color-deep)] text-white">
        <div className="site-wrap editorial-opening">
          <div className="hero-copy editorial-pair mb-10">
            <div>
              <p className="label text-[var(--color-sky)]">Partnerships</p>
              <h1 className="editorial-title mt-4">{partnership.title}</h1>
            </div>
            <p className="body-lg max-w-xl">{partnership.intro}</p>
          </div>
          <ImageReveal immediate className="relative aspect-[4/3] md:aspect-[5/2]">
            <SiteImage
              image={partnership.image}
              priority
              sizes="100vw"
              className="object-[center_36%]"
            />
          </ImageReveal>
        </div>
      </div>
      <section className="site-wrap section-space editorial-pair items-start">
        <h2 className="display-section">Where we could work together</h2>
        <div className="grid gap-9">
          {partnership.themes.map(({ title, body }) => (
            <Reveal key={title}>
              <h3 className="text-xl font-semibold">{title}</h3>
              <p className="mt-3 leading-relaxed text-[var(--color-slate)]">{body}</p>
            </Reveal>
          ))}
        </div>
      </section>
      <section className="bg-[var(--color-ice)]">
        <Reveal className="site-wrap section-space editorial-pair">
          <div>
            <h2 className="display-sub">Partnership enquiries</h2>
            <p className="body-lg mt-4 max-w-xl">
              A useful introduction describes your organisation, the community priority and the
              expertise or resources you could contribute.
            </p>
          </div>
          <div>
            {email ? (
              <EmailLink email={email} />
            ) : (
              <p data-contact-unavailable>We don’t have a public partnership address yet.</p>
            )}
            <div className="mt-4">
              <TextLink href="/contact/">Contact options</TextLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
