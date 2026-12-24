"use client";

import dynamic from "next/dynamic";
import { useMemo, useState, useSyncExternalStore } from "react";
import { PrimaryAction } from "@/components/buttons/TextLink";
import { homepageContent } from "@/content/homepage";

const OneHealthScene = dynamic(() => import("@/components/three/OneHealthScene"), {
  ssr: false,
  loading: () => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/illustrations/one-health-fallback.svg"
      alt=""
      className="h-full w-full object-cover"
    />
  ),
});

function subscribe() {
  return () => undefined;
}

function getWebglSnapshot() {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function OneHealthExperience() {
  const stages = homepageContent.oneHealth.stages;
  const [stage, setStage] = useState(0);
  const webgl = useSyncExternalStore(subscribe, getWebglSnapshot, () => false);
  const current = stages[stage] ?? stages[0];

  const buttons = useMemo(() => stages.map((item, index) => ({ ...item, index })), [stages]);

  return (
    <section className="bg-[var(--color-midnight)] text-white" aria-labelledby="one-health-heading">
      <div className="site-wrap grid min-h-[100dvh] items-center gap-10 py-24 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <p className="label text-[var(--color-sky)]">One Health</p>
          <div key={current.id} className="stage-copy">
            <h2 id="one-health-heading" className="display-section mt-4">
              {current.title}
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">{current.body}</p>
          </div>
          <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="One Health stages">
            {buttons.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={stage === item.index}
                className={`min-h-11 rounded-[var(--radius-md)] px-4 text-sm transition-colors duration-300 ${
                  stage === item.index
                    ? "bg-white text-[var(--color-midnight)]"
                    : "bg-white/8 text-white hover:bg-white/15"
                }`}
                onClick={() => setStage(item.index)}
              >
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
          className="media-frame relative h-[22rem] overflow-hidden md:h-[32rem]"
          aria-hidden="true"
        >
          {webgl ? (
            <OneHealthScene stage={stage} />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src="/illustrations/one-health-fallback.svg"
              alt=""
              className="h-full w-full object-cover"
            />
          )}
        </div>
      </div>
    </section>
  );
}
