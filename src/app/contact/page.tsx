import { TextLink } from "@/components/buttons/TextLink";
import { EmailLink } from "@/components/editorial/EmailLink";
import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Contact",
  description: "Contact options for community, volunteer and partnership enquiries at COHDEI.",
  path: "/contact/",
});

export default async function ContactPage() {
  const content = await contentRepository.getContactInformation();
  const { contactEmail, partnershipEmail, volunteerEmail } = content.contact;
  const addresses = [
    { title: "General enquiries", address: contactEmail },
    { title: "Partnerships", address: partnershipEmail },
    { title: "Volunteering", address: volunteerEmail },
  ];

  return (
    <div className="site-wrap editorial-opening editorial-pair">
      <div>
        <PageIntro eyebrow="Enquiries" title={content.title} body={content.intro} />
        <div className="my-8 grid min-w-0 gap-6">
          {addresses.some((item) => item.address) ? (
            addresses.map(({ title, address }) =>
              address ? (
                <section key={title} className="min-w-0">
                  <h2 className="text-lg font-semibold">{title}</h2>
                  <EmailLink email={address} />
                </section>
              ) : null,
            )
          ) : (
            <p
              className="max-w-lg leading-relaxed text-[var(--color-muted)]"
              data-contact-unavailable
            >
              We don’t have a public email address yet. You can check the volunteering and
              partnership pages for ways to take part.
            </p>
          )}
        </div>
        <nav aria-label="Participation" className="flex flex-wrap gap-x-8 gap-y-2">
          <TextLink href="/get-involved/volunteer/">Volunteering</TextLink>
          <TextLink href="/get-involved/partnerships/">Partnerships</TextLink>
        </nav>
      </div>
      <ImageReveal immediate className="relative aspect-[5/4] md:aspect-[4/5]">
        <SiteImage image={content.image} priority />
      </ImageReveal>
    </div>
  );
}
