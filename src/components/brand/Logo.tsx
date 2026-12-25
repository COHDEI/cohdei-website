import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utilities/cn";

type LogoProps = {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
};

export function Logo({ variant = "dark", compact = false, className }: LogoProps) {
  const src = compact
    ? variant === "light"
      ? "/brand/cohdei-symbol-white.svg"
      : "/brand/cohdei-symbol.svg"
    : variant === "light"
      ? "/brand/cohdei-logo-white.svg"
      : "/brand/cohdei-logo.svg";

  return (
    <Link href="/" className={cn("inline-flex items-center", className)} aria-label="COHDEI home">
      <Image
        src={src}
        alt="COHDEI"
        width={compact ? 40 : 196}
        height={compact ? 40 : 44}
        priority
      />
    </Link>
  );
}
