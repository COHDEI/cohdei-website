"use client";

import { useEffect, useState, type RefObject } from "react";

export function useOnscreen(ref: RefObject<Element | null>, rootMargin = "0px") {
  const [onscreen, setOnscreen] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => setOnscreen(Boolean(entries[0]?.isIntersecting)),
      { rootMargin, threshold: 0.01 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, rootMargin]);

  return onscreen;
}
