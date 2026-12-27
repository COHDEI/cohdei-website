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
        "group cohdei-link tracking-[-0.02em]",
        tone === "light" && "cohdei-link-light",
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
  return (
    <Link
      href={href}
      className={cn("btn-motion cohdei-action", tone === "light" && "cohdei-action-light")}
    >
      {children}
    </Link>
  );
}
