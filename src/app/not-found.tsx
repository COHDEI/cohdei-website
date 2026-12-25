import { PrimaryAction } from "@/components/buttons/TextLink";

export default function NotFound() {
  return (
    <section className="site-wrap hero-copy flex min-h-[80dvh] flex-col justify-center py-32">
      <p className="label text-[var(--color-primary)]">404</p>
      <h1 className="display-section mt-4 max-w-3xl">This page is not available.</h1>
      <p className="mt-6 max-w-xl text-[var(--color-slate)] body-lg">
        The address may have changed. Return to the homepage to continue exploring COHDEI.
      </p>
      <div className="mt-10">
        <PrimaryAction href="/" tone="solid">
          Return home
        </PrimaryAction>
      </div>
    </section>
  );
}
