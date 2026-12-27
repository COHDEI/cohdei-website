import { TextLink } from "@/components/buttons/TextLink";
import type { legalContent } from "@/content/legal";

type Notice = (typeof legalContent)[keyof typeof legalContent];

export function InformationPage({ content }: { content: Notice }) {
  return (
    <article className="site-wrap section-space grid items-start gap-12 lg:grid-cols-[2fr_3fr] lg:gap-24">
      <header className="hero-copy">
        <p className="label text-[var(--color-primary)]">Using this website</p>
        <h1 className="editorial-title mt-4">{content.title}</h1>
        <p className="body-lg mt-6 max-w-prose">{content.intro}</p>
      </header>
      <div className="grid max-w-prose gap-10">
        {content.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
            <p className="body-lg mt-3 text-[var(--color-slate)]">{section.body}</p>
          </section>
        ))}
        <div className="flex flex-wrap items-center gap-x-10 gap-y-3">
          <TextLink href={content.related.href}>{content.related.label}</TextLink>
          <TextLink href="/contact/">Contact options</TextLink>
        </div>
      </div>
    </article>
  );
}
