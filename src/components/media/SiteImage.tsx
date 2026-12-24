import Image from "next/image";
import type { ImageAsset } from "@/content/types/content";
import { cn } from "@/lib/utilities/cn";

type SiteImageProps = {
  image: ImageAsset;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

function FrameImage({
  src,
  alt,
  width,
  height,
  className,
  priority,
  sizes,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      priority={priority}
      sizes={sizes ?? "(max-width: 768px) 100vw, 50vw"}
      className={cn("absolute inset-0 h-full w-full max-w-full object-cover", className)}
    />
  );
}

export function SiteImage({ image, className, priority, sizes }: SiteImageProps) {
  if (image.mobileSrc) {
    return (
      <>
        <span className="absolute inset-0 block md:hidden">
          <FrameImage
            src={image.mobileSrc}
            alt={image.mobileAlt ?? image.alt}
            width={image.width}
            height={image.height}
            className={className}
            priority={priority}
            sizes={sizes ?? "100vw"}
          />
        </span>
        <span className="absolute inset-0 hidden md:block">
          <FrameImage
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            className={className}
            priority={priority}
            sizes={sizes}
          />
        </span>
      </>
    );
  }

  return (
    <span className="absolute inset-0 block h-full w-full">
      <FrameImage
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className={className}
        priority={priority}
        sizes={sizes}
      />
    </span>
  );
}
