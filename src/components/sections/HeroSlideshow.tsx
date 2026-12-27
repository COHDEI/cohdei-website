"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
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
  const [playing, setPlaying] = useState<boolean | null>(null);
  const [active, setActive] = useState(0);
  const [requested, setRequested] = useState(0);
  const [ready, setReady] = useState<number[]>([]);
  const [failed, setFailed] = useState<number[]>([]);
  const running = playing ?? !reduced;

  const step = useCallback((direction: number) => {
    const count = slides.length;
    for (let n = 1; n < count; n++) {
      const target = (active + direction * n + count) % count;
      if (failed.includes(target)) continue;
      setRequested(target);
      if (ready.includes(target)) setActive(target);
      return;
    }
  }, [active, failed, ready, slides.length]);

  useEffect(() => {
    if (!running || !visible || !pageVisible || requested !== active) return;
    const timer = window.setTimeout(() => step(1), 8000);
    return () => window.clearTimeout(timer);
  }, [running, visible, pageVisible, active, requested, step]);

  function move(direction: number) {
    setPlaying(false);
    step(direction);
  }

  return (
    <>
      <div ref={frame} className="hero-photo" aria-live={running ? "off" : "polite"}>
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
                  if (index === requested) setActive(index);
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
      <div className="hero-controls" role="group" aria-label="Community photographs">
        <button type="button" aria-label="Previous photo" onClick={() => move(-1)}>
          <ChevronLeft size={20} aria-hidden />
        </button>
        <button
          type="button"
          aria-label={running ? "Pause slideshow" : "Play slideshow"}
          onClick={() => setPlaying(!running)}
        >
          {running ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
        </button>
        <button type="button" aria-label="Next photo" onClick={() => move(1)}>
          <ChevronRight size={20} aria-hidden />
        </button>
      </div>
    </>
  );
}
