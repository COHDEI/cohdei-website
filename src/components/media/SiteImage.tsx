"use client";

import { useState } from "react";
import { photoPath, photoWidths } from "@/config/photos";
import type { ImageAsset } from "@/content/types/content";
import { cn } from "@/lib/utilities/cn";

type SiteImageProps = {
  image: ImageAsset;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

function srcSet(source: string, max: number) {
  return photoWidths
    .filter((width) => width <= max)
    .map((width) => photoPath(source, width) + " " + width + "w")
    .join(", ");
}

function Picture({
  image,
  className,
  priority,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: SiteImageProps) {
  const [state, setState] = useState<"responsive" | "original" | "missing">("responsive");

  if (state === "missing") {
    return <span data-image-fallback="" role="img" aria-label={image.alt} />;
  }

  return (
    <picture className="absolute inset-0 block">
      {state === "responsive" && image.mobileSrc && (
        <source
          media="(max-width: 767px)"
          type="image/webp"
          srcSet={srcSet(image.mobileSrc, image.width)}
          sizes="100vw"
        />
      )}
      {state === "responsive" && (
        <source type="image/webp" srcSet={srcSet(image.src, image.width)} sizes={sizes} />
      )}
      <img
        key={state}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        onError={() => setState(state === "responsive" ? "original" : "missing")}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
      />
    </picture>
  );
}

export function SiteImage(props: SiteImageProps) {
  return <Picture key={props.image.src} {...props} />;
}
