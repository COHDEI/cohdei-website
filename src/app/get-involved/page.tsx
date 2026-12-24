import { PageIntro } from "@/components/editorial/PageIntro";
import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";
import { Reveal } from "@/components/motion/Reveal";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Get Involved",
  description: "Volunteer, contribute professional expertise, or explore partnership with COHDEI.",
  path: "/get-involved/",
});

export default function GetInvolvedPage() {
  return (
    <>
      <PageIntro
        eyebrow="Get Involved"
        title="Better health starts with people who show up."
        body="COHDEI is building a volunteer network and institutional relationships. There are practical ways to take part, even at this foundation stage."
        image={{
          src: "/images/editorial/woman-harvesting-tea-taraba.jpg",
          alt: "A woman working in a green agricultural field",
          width: 2400,
          height: 1600,
        }}
      />
      <section className="site-wrap grid gap-12 py-12 md:grid-cols-3">
        <Reveal>
          <h2 className="display-sub">Volunteer</h2>
          <p className="mt-4 text-[var(--color-slate)]">
            Core team support, occasional volunteering, professional skills and community
            mobilisation.
          </p>
          <div className="mt-5">
            <TextLink href="/get-involved/volunteer/">Volunteer pathways</TextLink>
          </div>
        </Reveal>
        <Reveal>
          <h2 className="display-sub">Expertise</h2>
          <p className="mt-4 text-[var(--color-slate)]">
            Healthcare, veterinary, environmental and community professionals can help shape
            responsible practice.
          </p>
        </Reveal>
        <Reveal>
          <h2 className="display-sub">Partnerships</h2>
          <p className="mt-4 text-[var(--color-slate)]">
            Public institutions, academic organisations and community groups can explore
            collaboration.
          </p>
          <div className="mt-5">
            <TextLink href="/get-involved/partnerships/">Partnership pathways</TextLink>
          </div>
        </Reveal>
      </section>
      <section className="site-wrap pb-24">
        <PrimaryAction href="/contact/" tone="solid">
          Contact
        </PrimaryAction>
      </section>
    </>
  );
}
