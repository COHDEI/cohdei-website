import { PageIntro } from "@/components/editorial/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Contact",
  description: "Official contact channels for COHDEI, published only when confirmed.",
  path: "/contact/",
});

export default async function ContactPage() {
  const content = await contentRepository.getContactInformation();
  const { contactEmail, partnershipEmail, volunteerEmail } = content.contact;
  const hasAny = Boolean(contactEmail || partnershipEmail || volunteerEmail);

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Clear channels, when they are ready."
        body={content.intro}
      />
      <Reveal className="site-wrap grid gap-8 pb-24 md:grid-cols-3">
        {contactEmail ? (
          <article>
            <h2 className="display-sub">General</h2>
            <a
              className="mt-3 inline-block text-[var(--color-primary)]"
              href={`mailto:${contactEmail}`}
            >
              {contactEmail}
            </a>
          </article>
        ) : null}
        {partnershipEmail ? (
          <article>
            <h2 className="display-sub">Partnerships</h2>
            <a
              className="mt-3 inline-block text-[var(--color-primary)]"
              href={`mailto:${partnershipEmail}`}
            >
              {partnershipEmail}
            </a>
          </article>
        ) : null}
        {volunteerEmail ? (
          <article>
            <h2 className="display-sub">Volunteers</h2>
            <a
              className="mt-3 inline-block text-[var(--color-primary)]"
              href={`mailto:${volunteerEmail}`}
            >
              {volunteerEmail}
            </a>
          </article>
        ) : null}
        {!hasAny ? (
          <p className="md:col-span-3 max-w-2xl text-[var(--color-slate)] body-lg">
            Official email addresses have not yet been confirmed for publication. This website does
            not include a contact form that would report a successful submission without a working
            destination.
          </p>
        ) : null}
      </Reveal>
    </>
  );
}
