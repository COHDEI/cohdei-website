import { PrimaryAction } from "@/components/buttons/TextLink";

export default function NotFound() {
  return (
    <section className="site-wrap hero-copy flex min-h-[80dvh] flex-col justify-center py-32">
      <p className="label text-[var(--color-primary)]">404</p>
      <h1 className="display-section mt-4 max-w-3xl">This page is not part of the current site.</h1>
      <p className="mt-6 max-w-xl text-[var(--color-slate)] body-lg">
        The address may have changed, or the content is not yet published.
      </p>
      <div className="mt-10">
        <PrimaryAction href="/" tone="solid">
          Return home
        </PrimaryAction>
      </div>
    </section>
  );
}
