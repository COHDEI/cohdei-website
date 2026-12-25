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
    <Link
      href="/"
      className={cn("inline-flex flex-col items-start", className)}
      aria-label="COHDEI home: people, animals and environment"
    >
      <Image
        src={src}
        alt="COHDEI"
        width={compact ? 40 : 196}
        height={compact ? 40 : 44}
        priority
      />
      {!compact ? (
        <span
          className={cn(
            "mt-0.5 pl-[3.45rem] text-[0.5rem] leading-none font-semibold tracking-[0.13em] uppercase",
            variant === "light" ? "text-white/80" : "text-[var(--color-ink)]",
          )}
        >
          People · Animals · Environment
        </span>
      ) : null}
    </Link>
  );
}
