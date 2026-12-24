import { ImageReveal } from "@/components/motion/ImageReveal";
import { SiteImage } from "@/components/media/SiteImage";
import type { ImageAsset } from "@/content/types/content";

export function PageIntro({
  eyebrow,
  title,
  body,
  image,
}: {
  eyebrow: string;
  title: string;
  body: string;
  image?: ImageAsset;
}) {
  if (image) {
    return (
      <section
        className="relative min-h-[78dvh] overflow-hidden bg-[var(--color-midnight)] text-white"
      >
        <div className="absolute inset-0">
          <SiteImage image={image} priority sizes="100vw" />
        </div>
        <div className="hero-scrim absolute inset-0" />
        <div
          className="site-wrap hero-copy relative flex min-h-[78dvh] flex-col justify-end pb-16 pt-[calc(var(--header-h)+3rem)]"
        >
          <p className="label text-[var(--color-sky)]">{eyebrow}</p>
          <h1 className="display-hero mt-5 max-w-4xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-white/80 body-lg">{body}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-[var(--color-soft)] pt-[calc(var(--header-h)+3.5rem)]">
      <div className="site-wrap pb-16">
        <div className="hero-copy max-w-4xl">
          <p className="label text-[var(--color-primary)]">{eyebrow}</p>
          <h1 className="display-hero mt-5">{title}</h1>
          <p className="mt-6 max-w-2xl text-[var(--color-slate)] body-lg">{body}</p>
        </div>
      </div>
    </section>
  );
}
