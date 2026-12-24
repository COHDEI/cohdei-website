"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <section className="site-wrap flex min-h-[80dvh] flex-col justify-center py-32">
      <h1 className="display-section">Something went wrong.</h1>
      <p className="mt-6 max-w-xl text-[var(--color-slate)]">
        Please try again, or return to the homepage.
      </p>
      <button
        type="button"
        onClick={reset}
        className="btn-motion mt-8 inline-flex min-h-11 items-center rounded-[var(--radius-md)] bg-[var(--color-midnight)] px-5 text-white"
      >
        Try again
      </button>
    </section>
  );
}
