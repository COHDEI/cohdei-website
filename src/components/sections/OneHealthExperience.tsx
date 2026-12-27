"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { TextLink } from "@/components/buttons/TextLink";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { SiteImage } from "@/components/media/SiteImage";
import { EarthFallback } from "@/components/three/EarthFallback";
import { healthChapters } from "@/content/one-health";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useNearViewport } from "@/hooks/useNearViewport";
import { useOnscreen } from "@/hooks/useOnscreen";
import { usePageVisible } from "@/hooks/usePageVisible";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLCapabilities } from "@/hooks/useWebGLSupport";
import "@/styles/story.css";

const EarthScene = dynamic(() => import("@/components/three/EarthScene"), {
  ssr: false,
  loading: () => null,
});

type StoryProps = { detail?: boolean };

function World({ active }: { active: boolean }) {
  const capabilities = useWebGLCapabilities();
  const mobile = useIsMobile();
  const frame = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const node = frame.current;
    if (!node || !active || !capabilities.supported) return;

    const updateProgress = () => {
      const { top, height } = node.getBoundingClientRect();
      const position = (window.innerHeight - top) / (window.innerHeight + height);
      progressRef.current = Math.max(0, Math.min(1, position * 1.8));
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [active, capabilities.supported]);

  return (
    <div ref={frame} className="absolute inset-0">
      {capabilities.supported ? (
        <ErrorBoundary fallback={null} resetKey={capabilities.maxTextureSize}>
          <EarthScene
            progressRef={progressRef}
            mobile={mobile}
            active={active}
            maxTextureSize={capabilities.maxTextureSize}
            maxAnisotropy={capabilities.maxAnisotropy}
          />
        </ErrorBoundary>
      ) : null}
    </div>
  );
}

function StoryLink({ detail }: StoryProps) {
  return (
    <TextLink href={detail ? "/our-work/" : "/one-health/"} tone="light">
      {detail ? "Explore our work" : "About One Health"}
    </TextLink>
  );
}

function StoryTranscript() {
  return (
    <ol className="mt-8 grid gap-7 sm:grid-cols-2">
      {healthChapters.map(({ id, title, body }) => (
        <li key={id}>
          <h3 className="display-sub">{title}</h3>
          <p className="mt-2 max-w-lg leading-relaxed">{body}</p>
        </li>
      ))}
    </ol>
  );
}

function Chapters({ detail }: StoryProps) {
  const [stage, setStage] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const near = useNearViewport(panel, "300px 0px");
  const visible = useOnscreen(panel);
  const pageVisible = usePageVisible();
  const reduced = useReducedMotion();
  const chapter = healthChapters[stage] ?? healthChapters[0];
  const next = healthChapters[stage + 1];
  const world = chapter.id === "world";
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (started || reduced || !near || !world || !pageVisible) return;
    const touch = window.matchMedia("(pointer: coarse)").matches;
    if (touch && !visible) return;
    // Skip GPU initialisation when a reader swipes past or selects another chapter.
    const timer = window.setTimeout(() => setStarted(true), touch ? 500 : 80);
    return () => window.clearTimeout(timer);
  }, [near, pageVisible, reduced, started, visible, world]);

  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = healthChapters.length - 1;
    const destinations: Record<string, number> = {
      ArrowRight: next ? stage + 1 : 0,
      ArrowDown: next ? stage + 1 : 0,
      ArrowLeft: stage === 0 ? last : stage - 1,
      ArrowUp: stage === 0 ? last : stage - 1,
      Home: 0,
      End: last,
    };
    const index = destinations[event.key];
    if (index === undefined) return;
    event.preventDefault();
    setStage(index);
    event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')[index]?.focus();
  };

  return (
    <section
      className="health-story"
      aria-labelledby="one-health-heading"
      data-section="one-health"
      data-earth-stage={stage}
    >
      <div className="site-wrap">
        <div
          className="health-tabs"
          role="tablist"
          aria-label="One Health chapters"
          onKeyDown={move}
        >
          {healthChapters.map(({ id, label }, index) => (
            <button
              type="button"
              role="tab"
              key={id}
              id={`one-health-tab-${id}`}
              aria-controls="one-health-panel"
              aria-selected={stage === index}
              tabIndex={stage === index ? 0 : -1}
              onClick={() => setStage(index)}
            >
              {label}
            </button>
          ))}
        </div>
        <div
          className="health-page"
          id="one-health-panel"
          role="tabpanel"
          aria-labelledby={`one-health-tab-${chapter.id}`}
        >
          <div ref={panel} className="health-art" data-topic={chapter.id}>
            <div className="chapter-photo" key={chapter.id} data-photo={chapter.id}>
              <SiteImage
                image={chapter.image}
                sizes="(max-width: 767px) 92vw, (max-width: 1540px) 52vw, 800px"
              />
            </div>
            <div className="health-world" data-active={world} aria-hidden>
              <EarthFallback />
              {started && !reduced ? <World active={world && visible && pageVisible} /> : null}
            </div>
            {chapter.id === "together" && (
              <Logo variant="emblem" className="health-emblem" alt="" />
            )}
          </div>
          <div className="health-copy">
            <p className="label chapter-count">
              <span>{chapter.id === "together" ? "One Health" : "One Health · " + chapter.label}</span>
              <span>
                0{stage + 1} / 0{healthChapters.length}
              </span>
            </p>
            <div aria-live="polite" aria-atomic="true">
              <div key={chapter.id} className="health-caption">
                <h2 className="display-section" id="one-health-heading">
                  {chapter.title}
                </h2>
                <p className="body-lg text-white/90">{chapter.body}</p>
              </div>
            </div>
            <div className="health-actions">
              <button
                type="button"
                aria-label="Previous chapter"
                className="chapter-back"
                onClick={() => setStage(stage === 0 ? healthChapters.length - 1 : stage - 1)}
              >
                <ArrowLeft size={19} aria-hidden />
              </button>
              <button type="button" onClick={() => setStage(next ? stage + 1 : 0)}>
                {next ? `Next · ${next.label}` : "Start again"}
                {next ? <ArrowRight size={18} aria-hidden /> : <RotateCcw size={18} aria-hidden />}
              </button>
              <StoryLink detail={detail} />
            </div>
          </div>
        </div>
        <div
          className="health-tabs"
          role="tablist"
          aria-label="One Health chapters"
          onKeyDown={move}
        >
          {healthChapters.map(({ id, label, image }, index) => (
            <button
              type="button"
              role="tab"
              key={id}
              id={`one-health-tab-${id}`}
              aria-controls="one-health-panel"
              aria-selected={stage === index}
              tabIndex={stage === index ? 0 : -1}
              onClick={() => setStage(index)}
            >
              <span className="chapter-preview" aria-hidden>
                <SiteImage image={image} sizes="(max-width: 768px) 15vw, 92px" defer />
              </span>
              <span className="chapter-label">{label}</span>
            </button>
          ))}
        </div>
        <noscript>
          <StoryTranscript />
        </noscript>
      </div>
    </section>
  );
}

export function OneHealthExperience({ detail }: StoryProps) {
  return (
    <ErrorBoundary
      fallback={
        <section className="health-story" data-section="one-health">
          <div className="site-wrap">
            <h2 className="display-section mb-8" id="one-health-heading">
              One Health
            </h2>
            <StoryTranscript />
            <div className="mt-6">
              <StoryLink detail={detail} />
            </div>
          </div>
        </section>
      }
    >
      <Chapters detail={detail} />
    </ErrorBoundary>
  );
}
