import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { TextLink } from "@/components/buttons/TextLink";
import { PageIntro } from "@/components/editorial/PageIntro";
import { SiteImage } from "@/components/media/SiteImage";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { contentRepository } from "@/content/repositories/content-repository";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Our work",
  description:
    "Explore COHDEI’s four areas of focus across human health, animal health, environmental health and community empowerment.",
  path: "/our-work/",
});

export default async function OurWorkPage() {
  const areas = await contentRepository.getFocusAreas();

  return (
    <div className="site-wrap editorial-opening">
      <div className="editorial-heading">
        <PageIntro
          eyebrow="Our work"
          title="Four ways to protect community health."
          body="Our priorities connect care for families and livestock with the land and water they share. Local people have a part in every decision."
        >
          <TextLink href="/one-health/" className="mt-3">
            How One Health works
          </TextLink>
        </PageIntro>
      </div>
      <div className="work-index">
        {areas.map((area, index) => (
          <article key={area.slug} data-programme={area.slug}>
            <Link
              href={`/our-work/${area.slug}/`}
              className="group block"
              aria-labelledby={`title-${area.slug}`}
            >
              <ImageReveal className="work-thumb relative" immediate={index < 2}>
                <SiteImage
                  image={area.image}
                  priority={index === 0}
                  className="motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-[1.035]"
                />
              </ImageReveal>
              <div className="mt-6 flex items-start justify-between gap-2">
                <h2
                  className="display-sub group-hover:underline underline-offset-4"
                  id={`title-${area.slug}`}
                >
                  {area.title}
                </h2>
                <ArrowUpRight className="shrink-0 text-[var(--accent)]" aria-hidden size={28} />
              </div>
            </Link>
            <p className="body-lg mt-3 max-w-xl text-[var(--color-slate)]">{area.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
