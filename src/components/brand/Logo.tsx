import Image from "next/image";
import { brand } from "@/config/brand";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utilities/cn";

const dimensions = {
  header: [965, 186],
  dark: [965, 186],
  primary: [1090, 300],
  ink: [1090, 300],
  emblem: [300, 300],
} as const;

type LogoProps = {
  variant?: keyof typeof dimensions;
  className?: string;
  alt?: string;
};

export function Logo({ variant = "header", className, alt }: LogoProps) {
  const [width, height] = dimensions[variant];
  const full = variant === "primary" || variant === "ink";
  return (
    <Image
      src={brand[variant]}
      width={width}
      height={height}
      alt={alt ?? (full ? siteConfig.name : siteConfig.shortName)}
      loading={variant === "header" ? "eager" : "lazy"}
      className={cn("h-auto", className)}
    />
  );
}
