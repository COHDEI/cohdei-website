import { PageIntro } from "@/components/editorial/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Contact",
  description: "How to reach COHDEI for community, volunteer and partnership conversations.",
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
        title="Start a conversation with COHDEI."
        body={content.intro}
        image={{
          src: "/images/community/village-gathering.jpg",
          alt: "Children and a young man standing together in a village street",
          width: 2400,
          height: 3200,
        }}
      />
      <Reveal className="site-wrap grid gap-8 py-24 md:grid-cols-3">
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
          <p className="max-w-2xl text-[var(--color-slate)] body-lg md:col-span-3">
            COHDEI welcomes serious conversations with communities, volunteers and institutions.
            This website is the official place to learn about the organisation and the work it
            intends to do.
          </p>
        ) : null}
      </Reveal>
    </>
  );
}
