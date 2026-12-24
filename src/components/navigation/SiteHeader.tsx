"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { PrimaryAction } from "@/components/buttons/TextLink";
import type { NavItem } from "@/content/types/content";
import { cn } from "@/lib/utilities/cn";

export function SiteHeader({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const setOpen = useCallback(
    (value: boolean | ((current: boolean) => boolean)) => {
      const next = typeof value === "function" ? value(open) : value;
      setOpenPath(next ? pathname : null);
    },
    [open, pathname],
  );
  const cinematic =
    pathname === "/" ||
    pathname === "/about/" ||
    pathname === "/one-health/" ||
    pathname.startsWith("/get-involved") ||
    pathname.startsWith("/our-work") ||
    pathname === "/contact/";
  const overHero = cinematic && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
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
  }, [open, setOpen]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  const menu =
    open && typeof document !== "undefined"
      ? createPortal(
          <div
            id={menuId}
            className="mobile-menu fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 bg-[var(--color-midnight)] text-white lg:hidden"
          >
            <nav
              className="site-wrap flex h-full flex-col gap-2 overflow-y-auto py-8"
              aria-label="Mobile"
            >
              {items.map((item, index) => (
                <div key={item.href} className="py-2">
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block text-3xl font-semibold tracking-[-0.04em]"
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <div className="mt-3 flex flex-col gap-2 pl-1">
                      {item.children.map((child, childIndex) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setOpen(false)}
                          className="text-lg text-white/75"
                          style={{ animationDelay: `${index * 60 + childIndex * 40 + 80}ms` }}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
              <div className="menu-cta mt-6" style={{ animationDelay: `${items.length * 60}ms` }}>
                <PrimaryAction href="/get-involved/" tone="light">
                  Get Involved
                </PrimaryAction>
              </div>
            </nav>
          </div>,
          document.body,
        )
      : null;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,color] duration-300",
        overHero ? "bg-transparent text-white" : "bg-white text-[var(--color-ink)]",
      )}
    >
      <div className="site-wrap flex h-[var(--header-h)] items-center justify-between gap-6">
        <span className="hidden sm:inline-flex">
          <Logo variant={overHero ? "light" : "dark"} />
        </span>
        <span className="sm:hidden">
          <Logo variant={overHero ? "light" : "dark"} compact />
        </span>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {items.map((item) => (
            <div key={item.href} className="group relative">
              <Link
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "nav-link text-[0.92rem] font-medium tracking-[-0.02em]",
                  isActive(item.href) && "is-active",
                )}
              >
                {item.label}
              </Link>
              {item.children ? (
                <div
                  className={cn(
                    "invisible absolute left-0 top-full z-20 min-w-56 bg-white py-3",
                    "text-[var(--color-ink)] opacity-0 shadow-[0_18px_40px_rgba(4,21,45,0.12)]",
                    "transition duration-300 group-hover:visible group-hover:opacity-100",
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
          <PrimaryAction href="/get-involved/" tone={overHero ? "light" : "solid"}>
            Get Involved
          </PrimaryAction>
        </div>
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
          ref={closeRef}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>
      {menu}
    </header>
  );
}
