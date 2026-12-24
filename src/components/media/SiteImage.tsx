import Image from "next/image";
import type { ImageAsset } from "@/content/types/content";
import { cn } from "@/lib/utilities/cn";

type SiteImageProps = {
  image: ImageAsset;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function SiteImage({ image, className, priority, sizes }: SiteImageProps) {
  return (
    <picture className="absolute inset-0 block h-full w-full">
      {image.mobileSrc ? <source media="(max-width: 768px)" srcSet={image.mobileSrc} /> : null}
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        priority={priority}
        sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
        className={cn("absolute inset-0 h-full w-full max-w-full object-cover", className)}
      />
    </picture>
  );
}
