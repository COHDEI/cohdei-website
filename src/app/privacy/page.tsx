import { Reveal } from "@/components/motion/Reveal";
import { privacy } from "@/content/legal";
import { createMetadata } from "@/lib/seo/metadata";

export const metadata = createMetadata({
  title: "Privacy",
  description: "How this website handles browsing, email and links to external services.",
  path: "/privacy/",
});

export default function PrivacyPage() {
  return (
    <article className="site-wrap section-space">
      <div className="mx-auto max-w-2xl">
        <h1 className="editorial-title">Privacy</h1>
        {privacy.map(({ title, body }) => (
          <Reveal key={title} className="mt-8">
            <h2 className="text-xl tracking-tight">{title}</h2>
            <p className="mt-2 leading-relaxed text-[var(--color-slate)]">{body}</p>
          </Reveal>
        ))}
      </div>
    </article>
  );
}
