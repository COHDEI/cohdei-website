import { legalContent } from "@/content/legal";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Accessibility",
  description: "Accessibility aims and current behaviour of the COHDEI website.",
  path: "/accessibility/",
});

export default function AccessibilityPage() {
  return (
    <article className="site-wrap py-32">
      <div className="hero-copy">
        <p className="label text-[var(--color-primary)]">Draft for review</p>
        <h1 className="display-section mt-4">{legalContent.accessibility.title}</h1>
      </div>
      <div className="mt-12 grid max-w-3xl gap-10">
        {legalContent.accessibility.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="display-sub">{section.heading}</h2>
            <p className="mt-3 text-[var(--color-slate)] body-lg">{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
