import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utilities/cn";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
};

export function TextLink({ href, children, tone = "dark", className }: TextLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-11 items-center gap-2 text-[0.98rem] font-semibold tracking-[-0.02em] underline-offset-4 hover:underline",
        tone === "light" ? "text-white" : "text-[var(--color-primary)]",
        className,
      )}
    >
      {children}
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"
        aria-hidden
      />
    </Link>
  );
}

export function PrimaryAction({
  href,
  children,
  tone = "dark",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "dark" | "light" | "solid";
}) {
  const styles =
    tone === "solid"
      ? "bg-[var(--color-primary)] text-white hover:bg-[var(--color-institutional)]"
      : tone === "light"
        ? "bg-white text-[var(--color-midnight)] hover:bg-[var(--color-ice)]"
        : "bg-[var(--color-midnight)] text-white hover:bg-[var(--color-deep)]";

  return (
    <Link
      href={href}
      className={cn(
        "btn-motion inline-flex min-h-11 items-center justify-center rounded-[var(--radius-md)] px-5 py-3 text-[0.95rem] font-semibold tracking-[-0.02em]",
        styles,
      )}
    >
      {children}
    </Link>
  );
}
