import { PageIntro } from "@/components/editorial/PageIntro";
import { PrimaryAction } from "@/components/buttons/TextLink";
import { Reveal } from "@/components/motion/Reveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Volunteer",
  description:
    "How to volunteer with COHDEI, including professional support and community mobilisation.",
  path: "/get-involved/volunteer/",
});

export default async function VolunteerPage() {
  const contact = await contentRepository.getContactInformation();
  const kobo = contact.contact.koboVolunteerUrl;
  const email = contact.contact.volunteerEmail || contact.contact.contactEmail;

  return (
    <>
      <PageIntro
        eyebrow="Volunteer"
        title="Bring your time, skill or local knowledge."
        body="COHDEI uses an external supporter registration process. The approved registration link will be published here when it is available."
      />
      <section className="site-wrap grid gap-10 py-8 md:grid-cols-2">
        <Reveal>
          <h2 className="display-sub">Ways to help</h2>
          <ul className="mt-5 grid gap-3 text-[var(--color-slate)] body-lg">
            <li>Core team volunteering</li>
            <li>Occasional volunteering</li>
            <li>Professional support</li>
            <li>Community mobilisation</li>
          </ul>
        </Reveal>
        <Reveal>
          <h2 className="display-sub">What happens next</h2>
          {kobo ? (
            <>
              <p className="mt-5 text-[var(--color-slate)] body-lg">
                Registration opens an external form. Please review the questions before submitting.
              </p>
              <div className="mt-6">
                <a
                  href={kobo}
                  className="btn-motion inline-flex min-h-11 items-center rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 text-white"
                  rel="noreferrer"
                >
                  Open volunteer registration
                </a>
              </div>
            </>
          ) : email ? (
            <>
              <p className="mt-5 text-[var(--color-slate)] body-lg">
                The registration form is not yet published. You can write to the volunteer address.
              </p>
              <div className="mt-6">
                <a href={`mailto:${email}`} className="font-semibold text-[var(--color-primary)]">
                  {email}
                </a>
              </div>
            </>
          ) : (
            <p className="mt-5 text-[var(--color-slate)] body-lg">
              An approved registration link and volunteer email are not yet available. This page
              will be updated when those channels are confirmed. No placeholder form is provided.
            </p>
          )}
        </Reveal>
      </section>
      <section className="site-wrap pb-24">
        <PrimaryAction href="/get-involved/" tone="solid">
          Back to Get Involved
        </PrimaryAction>
      </section>
    </>
  );
}
