import type { ReactNode } from "react";

export function PageIntro({
  eyebrow,
  title,
  body,
  children,
}: {
  eyebrow: ReactNode;
  title: string;
  body: string;
  children?: ReactNode;
}) {
  return (
    <header className="editorial-intro hero-copy">
      <div>
        <p className="label text-[var(--accent,var(--color-primary))]">{eyebrow}</p>
        <h1 className="editorial-title mt-4">{title}</h1>
      </div>
      <div>
        <p className="body-lg max-w-xl text-[var(--color-slate)]">{body}</p>
        {children}
      </div>
    </header>
  );
}
