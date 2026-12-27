import { Mail } from "lucide-react";

export function EmailLink({ email }: { email: string }) {
  return (
    <a
      className="inline-flex min-h-11 max-w-full items-center gap-3 font-semibold text-[var(--color-primary)] underline-offset-4 hover:underline"
      href={`mailto:${email}`}
    >
      <Mail size={20} aria-hidden className="shrink-0" />
      <span className="[overflow-wrap:anywhere]">{email}</span>
    </a>
  );
}
