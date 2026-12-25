import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utilities/cn";

type LogoProps = {
  variant?: "dark" | "light";
  compact?: boolean;
  className?: string;
};

export function Logo({ variant = "dark", compact = false, className }: LogoProps) {
  const src = variant === "light" ? "/brand/cohdei-logo-white.svg" : "/brand/cohdei-logo.svg";

  return (
    <Link
      href="/"
      className={cn("inline-flex flex-col items-start", className)}
      aria-label="COHDEI home: people, animals and environment"
    >
      <Image
        src={src}
        alt="COHDEI"
        width={compact ? 156 : 196}
        height={compact ? 35 : 44}
        priority
      />
      <span
        className={cn(
          "mt-0.5 leading-none font-semibold tracking-[0.08em] uppercase",
          compact ? "pl-[2.68rem] text-[0.5rem]" : "pl-[3.45rem] text-[0.5rem]",
          variant === "light" ? "text-white/80" : "text-[var(--color-ink)]",
        )}
      >
        People / Animals / Environment
      </span>
    </Link>
  );
}
