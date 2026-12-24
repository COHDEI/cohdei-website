"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const previousPathname = useRef<string | null>(null);
  const showCurtain = previousPathname.current !== null && previousPathname.current !== pathname;

  useEffect(() => {
    previousPathname.current = pathname;
  }, [pathname]);

  return (
    <>
      {showCurtain ? <div className="page-curtain is-active" aria-hidden="true" /> : null}
      <div key={pathname} className="page-enter">
        {children}
      </div>
    </>
  );
}
