"use client";

import { useRef, useState } from "react";
import { photoPath, photoWidths } from "@/config/photos";
import type { ImageAsset } from "@/content/types/content";
import { useNearViewport } from "@/hooks/useNearViewport";
import { cn } from "@/lib/utilities/cn";

type SiteImageProps = {
  image: ImageAsset;
  className?: string;
  priority?: boolean;
  defer?: boolean;
  sizes?: string;
  onReady?: () => void;
  onMissing?: () => void;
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
  onReady,
  onMissing,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: SiteImageProps) {
  const [state, setState] = useState<"responsive" | "original" | "missing">("responsive");

  if (state === "missing") {
    return <span data-image-fallback="" role="img" aria-label={image.alt} />;
  }

  return (
    <picture className="absolute inset-0 block">
      {state === "responsive" && (image.mobileSrc || priority) && (
        <source
          media={image.mobileSrc ? "(max-width: 767px)" : "(max-width: 480px)"}
          type="image/webp"
          srcSet={srcSet(image.mobileSrc ?? image.src, Math.min(768, image.width))}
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
        onLoad={onReady}
        onError={() => {
          if (state === "original") onMissing?.();
          setState(state === "responsive" ? "original" : "missing");
        }}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
      />
    </picture>
  );
}

function DeferredPicture(props: SiteImageProps) {
  const frame = useRef<HTMLSpanElement>(null);
  const near = useNearViewport(frame);
  return (
    <span ref={frame} className="absolute inset-0">
      {near ? (
        <Picture {...props} />
      ) : (
        <noscript>
          <Picture {...props} />
        </noscript>
      )}
    </span>
  );
}

export function SiteImage(props: SiteImageProps) {
  const Frame = props.defer ? DeferredPicture : Picture;
  return <Frame key={props.image.src} {...props} />;
}
