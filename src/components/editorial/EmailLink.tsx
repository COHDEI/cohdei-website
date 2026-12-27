import { Mail } from "lucide-react";

export function EmailLink({ email }: { email: string }) {
  return (
    <a
      className="cohdei-link max-w-full"
      href={`mailto:${email}`}
    >
      <Mail size={20} aria-hidden />
      <span className="[overflow-wrap:anywhere]">{email}</span>
    </a>
  );
}
