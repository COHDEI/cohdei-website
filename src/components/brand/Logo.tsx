import Image from "next/image";
import { brand } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utilities/cn";

type LogoProps = {
  variant?: "header" | "dark" | "emblem" | "whiteEmblem";
  className?: string;
  alt?: string;
};

export function Logo({ variant = "header", className, alt }: LogoProps) {
  const emblem = variant === "emblem" || variant === "whiteEmblem";
  return (
    <Image
      src={brand[variant]}
      width={emblem ? 300 : 1016}
      height={emblem ? 300 : 246}
      alt={alt ?? (emblem ? siteConfig.shortName : "COHDEI — One Health. Stronger Communities.")}
      loading={emblem ? "lazy" : "eager"}
      className={cn("h-auto", className)}
    />
  );
}
