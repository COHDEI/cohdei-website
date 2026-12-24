import { PageIntro } from "@/components/editorial/PageIntro";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Partnerships",
  description: "How institutions and organisations may collaborate with COHDEI.",
  path: "/get-involved/partnerships/",
});

const partners = [
  "Public institutions",
  "Healthcare organisations",
  "Academic institutions",
  "Development agencies",
  "Corporate organisations",
  "Community-based organisations",
  "Relevant professional groups",
];

export default async function PartnershipsPage() {
  const contact = await contentRepository.getContactInformation();
  const email = contact.contact.partnershipEmail || contact.contact.contactEmail;

  return (
    <>
      <PageIntro
        eyebrow="Partnerships"
        title="Collaboration should be useful to communities."
        body="COHDEI intends to work with institutions that share a serious interest in community health, prevention and local capacity."
      />
      <Reveal className="site-wrap py-8">
        <h2 className="display-sub">Potential collaboration</h2>
        <ul className="mt-6 grid gap-3 md:grid-cols-2">
          {partners.map((item) => (
            <li key={item} className="text-[var(--color-slate)] body-lg">
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-12 max-w-2xl">
          <h2 className="display-sub">Enquiry pathway</h2>
          {email ? (
            <p className="mt-4 text-[var(--color-slate)] body-lg">
              Partnership enquiries can be sent to{" "}
              <a className="font-semibold text-[var(--color-primary)]" href={`mailto:${email}`}>
                {email}
              </a>
              .
            </p>
          ) : (
            <p className="mt-4 text-[var(--color-slate)] body-lg">
              An official partnership email has not yet been confirmed. This page will be updated
              when that channel is approved. No inactive enquiry form is shown.
            </p>
          )}
        </div>
      </Reveal>
    </>
  );
}
