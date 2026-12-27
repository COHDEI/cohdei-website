import Image from "next/image";
import { brand, logoDimensions } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utilities/cn";

type Variant = keyof typeof logoDimensions;

type LogoProps = {
  variant?: Variant;
  wide?: { media: string; variant: Variant };
  className?: string;
  alt?: string;
};

function description(variant: Variant) {
  if (variant.startsWith("primary")) return `COHDEI — ${siteConfig.name}. ${brand.slogan}`;
  if (variant.startsWith("header")) return `COHDEI — ${brand.slogan}`;
  return siteConfig.shortName;
}

export function Logo({ variant = "compact", wide, className, alt }: LogoProps) {
  const [width, height] = logoDimensions[variant];
  const logo = (
    <Image
      src={brand[variant]}
      width={width}
      height={height}
      alt={alt ?? description(variant)}
      loading={variant === "compact" || variant === "header" ? "eager" : "lazy"}
      className={cn("h-auto", className)}
      unoptimized
    />
  );

  if (!wide) return logo;
  const [wideWidth, wideHeight] = logoDimensions[wide.variant];
  return (
    <picture>
      <source
        media={wide.media}
        srcSet={brand[wide.variant]}
        width={wideWidth}
        height={wideHeight}
      />
      {logo}
    </picture>
  );
}
