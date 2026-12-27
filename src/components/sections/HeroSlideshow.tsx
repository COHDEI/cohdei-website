"use client";

import { useEffect, useRef, useState } from "react";
import { SiteImage } from "@/components/media/SiteImage";
import type { homepageContent } from "@/content/homepage";
import { useOnscreen } from "@/hooks/useOnscreen";
import { usePageVisible } from "@/hooks/usePageVisible";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type Slides = (typeof homepageContent)["hero"]["slides"];

export function HeroSlideshow({ slides }: { slides: Slides }) {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useOnscreen(frame);
  const pageVisible = usePageVisible();
  const reduced = useReducedMotion();
  const [stopped, setStopped] = useState(false);
  const [active, setActive] = useState(0);
  const [requested, setRequested] = useState(0);
  const [ready, setReady] = useState<number[]>([]);
  const [failed, setFailed] = useState<number[]>([]);
  const running = visible && pageVisible && !reduced && !stopped;

  useEffect(() => {
    if (!running) return;
    const stop = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (!document.querySelector("dialog[open], details[open]")) setStopped(true);
    };
    window.addEventListener("keydown", stop);
    return () => window.removeEventListener("keydown", stop);
  }, [running]);

  useEffect(() => {
    if (!running || requested !== active) return;
    const timer = window.setTimeout(() => {
      for (let n = 1; n < slides.length; n++) {
        const target = (active + n) % slides.length;
        if (failed.includes(target)) continue;
        setRequested(target);
        if (ready.includes(target)) setActive(target);
        break;
      }
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [running, active, requested, ready, failed, slides.length]);

  return (
    <div ref={frame} className="hero-photo" data-playing={running}>
      {slides.map((slide, index) => {
        // Mount only requested photographs. Keep the last successful one visible until load.
        if (index !== requested && index !== active && !ready.includes(index)) return null;
        return (
          <div
            key={slide.id}
            className="hero-slide"
            data-scene={slide.id}
            data-active={active === index}
            aria-hidden={active !== index}
          >
            <SiteImage
              image={slide}
              priority={index === 0}
              sizes="(max-width: 767px) 100vw, 115vw"
              onReady={() => {
                setReady((current) => (current.includes(index) ? current : [...current, index]));
                if (index === requested) {
                  if (running) setActive(index);
                  else setRequested(active);
                }
              }}
              onMissing={() => {
                setFailed((current) => [...current, index]);
                if (index === requested) setRequested(active);
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
