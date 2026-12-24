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
  return (
    <section className="pt-[calc(var(--header-h)+3rem)]">
      <div className="site-wrap grid items-end gap-10 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="hero-copy">
          <p className="label text-[var(--color-primary)]">{eyebrow}</p>
          <h1 className="display-hero mt-5 max-w-4xl">{title}</h1>
          <p className="mt-6 max-w-2xl text-[var(--color-slate)] body-lg">{body}</p>
        </div>
        {image ? (
          <ImageReveal immediate className="relative aspect-[4/5] lg:aspect-[5/4]">
            <SiteImage image={image} priority />
          </ImageReveal>
        ) : null}
      </div>
    </section>
  );
}
