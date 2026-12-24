"use client";

import { usePathname } from "next/navigation";

let lastPathname: string | null = null;

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const showCurtain = lastPathname !== null && lastPathname !== pathname;
  lastPathname = pathname;

  return (
    <>
      {showCurtain ? <div className="page-curtain is-active" aria-hidden="true" /> : null}
      <div key={pathname} className="page-enter">
        {children}
      </div>
    </>
  );
}
