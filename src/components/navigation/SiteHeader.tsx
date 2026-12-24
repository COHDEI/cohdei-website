"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { PrimaryAction } from "@/components/buttons/TextLink";
import type { NavItem } from "@/content/types/content";
import { cn } from "@/lib/utilities/cn";

export function SiteHeader({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300",
        scrolled || open
          ? "bg-white/95 shadow-[0_10px_30px_rgba(6,26,54,0.06)] backdrop-blur-sm"
          : "bg-transparent",
      )}
    >
      <div className="site-wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <Logo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {items.map((item) => (
            <div key={item.href} className="relative group">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "nav-link text-[0.92rem] font-medium tracking-[-0.02em] text-[var(--color-ink)]",
                  isActive(item.href) && "is-active text-[var(--color-primary)]",
                )}
              >
                {item.label}
              </Link>
              {item.children ? (
                <div
                  className={cn(
                    "invisible absolute left-0 top-full z-20 min-w-56 rounded-[var(--radius-md)]",
                    "bg-white py-3 opacity-0 shadow-[0_16px_40px_rgba(6,26,54,0.1)] transition duration-300",
                    "group-hover:visible group-hover:opacity-100",
                    "group-focus-within:visible group-focus-within:opacity-100",
                  )}
                >
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setOpen(false)}
                      className="block px-4 py-2 text-sm text-[var(--color-slate)] hover:text-[var(--color-ink)]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
        </nav>
        <div className="hidden lg:block">
          <PrimaryAction href="/get-involved/" tone="solid">
            Get Involved
          </PrimaryAction>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          ref={closeRef}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      {open ? (
        <div
          id={menuId}
          className="mobile-menu fixed inset-0 top-[var(--header-h)] bg-[var(--color-midnight)] text-white lg:hidden"
        >
          <nav
            className="site-wrap flex h-full flex-col gap-2 overflow-y-auto py-8"
            aria-label="Mobile"
          >
            {items.map((item) => (
              <div key={item.href} className="py-2">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block text-3xl font-semibold tracking-[-0.04em]"
                >
                  {item.label}
                </Link>
                {item.children ? (
                  <div className="mt-3 flex flex-col gap-2 pl-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setOpen(false)}
                        className="text-lg text-white/75"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            <div className="mt-6">
              <PrimaryAction href="/get-involved/" tone="light">
                Get Involved
              </PrimaryAction>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
