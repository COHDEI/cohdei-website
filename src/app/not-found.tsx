import { Logo } from "@/components/brand/Logo";
import { PrimaryAction, TextLink } from "@/components/buttons/TextLink";

export default function NotFound() {
  return (
    <section className="site-wrap hero-copy section-space flex min-h-[62svh] flex-col items-center justify-center text-center">
      <Logo variant="emblem" className="h-auto w-20" />
      <p className="label mt-6 text-[var(--color-primary)]">Error 404</p>
      <h1 className="display-section mt-4 max-w-3xl">We couldn’t find that page.</h1>
      <p className="body-lg mt-5 max-w-lg text-[var(--color-slate)]">
        Check the address or choose a place to continue.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <PrimaryAction href="/" tone="solid">
          Return home
        </PrimaryAction>
        <TextLink href="/our-work/">Explore our work</TextLink>
      </div>
    </section>
  );
}
