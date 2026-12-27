import { ArrowUpRight } from "lucide-react";
import { TextLink } from "@/components/buttons/TextLink";
import { Disclosure } from "@/components/editorial/Disclosure";
import { EmailLink } from "@/components/editorial/EmailLink";
import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Volunteer",
  description:
    "Explore ways to volunteer with COHDEI, from occasional outreach to regular support and professional advice.",
  path: "/get-involved/volunteer/",
});

export default async function VolunteerPage() {
  const { contact, volunteer } = await contentRepository.getContactInformation();
  const kobo = contact.koboVolunteerUrl;
  const email = contact.volunteerEmail || contact.contactEmail;

  return (
    <>
      <div className="site-wrap editorial-opening">
        <div className="editorial-heading">
          <PageIntro eyebrow="Get involved" title={volunteer.title} body={volunteer.intro} />
        </div>
        <div className="editorial-pair">
          <ImageReveal className="relative aspect-[4/3]" immediate>
            <SiteImage image={volunteer.image} priority />
          </ImageReveal>
          <div>
            <h2 className="display-sub mb-5">Ways you could help</h2>
            {volunteer.interests.map((item) => (
              <Disclosure key={item.title} {...item} />
            ))}
          </div>
        </div>
      </div>
      <section className="bg-[var(--color-ice)]">
        <Reveal className="site-wrap section-space editorial-pair">
          <div>
            <h2 className="display-sub">Volunteer enquiries</h2>
            <p className="body-lg mt-4 max-w-xl">
              Think about how much time you can give, what you can offer and which communities you
              know well.
            </p>
          </div>
          <div>
            {kobo ? (
              <>
                <p className="mb-5">
                  Registration takes place on an external form. Review your details before
                  submitting.
                </p>
                <a
                  href={kobo}
                  className="btn-motion inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-3 font-semibold text-white"
                  rel="noreferrer"
                >
                  Open volunteer registration <ArrowUpRight size={18} aria-hidden />
                </a>
              </>
            ) : email ? (
              <>
                <p className="mb-2">Email us with a short introduction and your availability.</p>
                <EmailLink email={email} />
              </>
            ) : (
              <p data-contact-unavailable>Volunteer applications are not open on this site yet.</p>
            )}
            <div className="mt-4">
              <TextLink href="/our-work/">Explore our focus areas</TextLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
