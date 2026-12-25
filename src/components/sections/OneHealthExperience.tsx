"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PrimaryAction } from "@/components/buttons/TextLink";
import { EarthErrorBoundary } from "@/components/three/EarthErrorBoundary";
import { EarthFallback } from "@/components/three/EarthFallback";
import { homepageContent } from "@/content/homepage";
import { useIsMobile } from "@/hooks/useIsMobile";
import { useNearViewport } from "@/hooks/useNearViewport";
import { useOnscreen } from "@/hooks/useOnscreen";
import { usePageVisible } from "@/hooks/usePageVisible";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLCapabilities } from "@/hooks/useWebGLSupport";

gsap.registerPlugin(ScrollTrigger);

const EarthScene = dynamic(
  () =>
    import("@/components/three/EarthScene").catch(() => ({
      default: function EarthSceneUnavailable() {
        return <EarthFallback />;
      },
    })),
  {
    ssr: false,
    loading: () => <EarthFallback />,
  },
);

export function OneHealthExperience() {
  const stages = homepageContent.oneHealth.stages;
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [stage, setStage] = useState(0);
  const capabilities = useWebGLCapabilities();
  const reduced = useReducedMotion();
  const mobile = useIsMobile();
  const near = useNearViewport(sectionRef);
  const panelVisible = useOnscreen(panelRef);
  const pageVisible = usePageVisible();
  const active = panelVisible && pageVisible;
  const current = stages[stage] ?? stages[0];
  const canLoadScene = capabilities.supported && capabilities.webgl2 && !reduced;
  const useScene = canLoadScene && near;

  useEffect(() => {
    if (!near || !canLoadScene) return;
    const colour = new Image();
    colour.src = "/earth/earth-color-2k.jpg";
    void import("@/components/three/EarthScene");
  }, [canLoadScene, near]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (mobile || reduced) {
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const next = Math.min(stages.length - 1, Math.floor(self.progress * stages.length));
        setStage((value) => (value === next ? value : next));
      },
    });

    return () => {
      trigger.kill();
    };
  }, [mobile, reduced, stages.length]);

  const goTo = (index: number) => {
    setStage(index);
    progressRef.current = index / Math.max(1, stages.length - 1);
    const section = sectionRef.current;
    if (!section || mobile || reduced) return;
    const top =
      section.offsetTop + (index / stages.length) * (section.offsetHeight - window.innerHeight);
    window.scrollTo({ top, behavior: "smooth" });
  };

  const onKey = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      goTo((stage + 1) % stages.length);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      goTo((stage - 1 + stages.length) % stages.length);
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`bg-[var(--color-midnight)] text-white ${
        mobile || reduced ? "" : "one-health-scroll"
      }`}
      aria-labelledby="one-health-heading"
      data-section="one-health"
      data-earth-stage={stage}
    >
      <div className="one-health-panel site-wrap grid min-h-[100dvh] items-center gap-10 py-20 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="label text-[var(--color-sky)]">One Health</p>
          <h2 id="one-health-heading" className="display-section mt-4">
            {current.title}
          </h2>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/90">{current.body}</p>
          <div
            className="mt-10 flex flex-col gap-3"
            role="tablist"
            aria-label="One Health chapters"
            onKeyDown={onKey}
          >
            {stages.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={`one-health-tab-${item.id}`}
                aria-selected={stage === index}
                aria-controls="one-health-panel"
                className={`flex min-h-11 items-center gap-4 text-left text-sm tracking-[0.08em] uppercase ${
                  stage === index ? "text-white" : "text-white/90 hover:text-white"
                }`}
                onClick={() => goTo(index)}
              >
                <span
                  className={`h-px w-10 ${stage === index ? "bg-[var(--color-sky)]" : "bg-white/20"}`}
                />
                {item.label}
              </button>
            ))}
          </div>
          <div className="mt-10">
            <PrimaryAction href={homepageContent.oneHealth.cta.href} tone="light">
              {homepageContent.oneHealth.cta.label}
            </PrimaryAction>
          </div>
        </div>
        <div
          ref={panelRef}
          id="one-health-panel"
          role="tabpanel"
          aria-labelledby={`one-health-tab-${current.id}`}
          className="relative mx-auto h-[26rem] w-full max-w-[36rem] md:h-[36rem]"
        >
          {useScene ? (
            <EarthErrorBoundary resetKey={`${mobile}-${reduced}-${capabilities.maxTextureSize}`}>
              <EarthScene
                progressRef={progressRef}
                reduced={reduced}
                mobile={mobile}
                active={active}
                maxTextureSize={capabilities.maxTextureSize}
                maxAnisotropy={capabilities.maxAnisotropy}
              />
            </EarthErrorBoundary>
          ) : (
            <EarthFallback />
          )}
        </div>
      </div>
    </section>
  );
}
