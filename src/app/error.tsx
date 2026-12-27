"use client";

import { Logo } from "@/components/brand/Logo";
import { TextLink } from "@/components/buttons/TextLink";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="site-wrap section-space flex min-h-[62svh] flex-col items-start justify-center">
      <Logo variant="emblem" className="h-auto w-20" />
      <h1 className="display-section mt-6 max-w-3xl">This page couldn’t load.</h1>
      <p className="body-lg mt-4 text-[var(--color-slate)]">
        Try loading it again or return to the homepage.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
        <button
          type="button"
          onClick={reset}
          className="btn-motion min-h-11 cursor-pointer rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 font-semibold text-white"
        >
          Try again
        </button>
        <TextLink href="/">Return home</TextLink>
      </div>
    </section>
  );
}
