"use client";

import { useEffect, useId, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import type { NavItem } from "@/content/types/content";

function Submenu({ item, current }: { item: NavItem; current: string }) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const node = details.current;
    if (!node) return;
    const dismiss = (event: Event) => {
      if (!node.contains(event.target as Node)) node.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <details
      ref={details}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          event.currentTarget.open = false;
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && event.currentTarget.open) {
          event.preventDefault();
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label={`Show ${item.label} links`}>
        <ChevronDown size={18} aria-hidden />
      </summary>
      <div className="sub-links">
        {item.children?.map((child) => (
          <Link
            href={child.href}
            key={child.href}
            aria-current={current === child.href ? "page" : undefined}
          >
            {child.label}
          </Link>
        ))}
      </div>
    </details>
  );
}

function Links({ items, mobile = false }: { items: NavItem[]; mobile?: boolean }) {
  const current = usePathname();
  return (
    <nav aria-label={mobile ? "Mobile" : "Primary"} className={mobile ? "mobile-nav" : "wide-nav"}>
      {items.map((item) => (
        <div key={item.href} className="nav-group">
          <Link
            href={item.href}
            className="nav-link"
            aria-current={
              current === item.href
                ? "page"
                : current.startsWith(item.href)
                  ? "location"
                  : undefined
            }
          >
            {item.label}
          </Link>
          {item.children && <Submenu item={item} current={current} />}
        </div>
      ))}
      <Link
        className="nav-action btn-motion"
        href="/get-involved/"
        aria-current={
          current === "/get-involved/"
            ? "page"
            : current.startsWith("/get-involved/")
              ? "location"
              : undefined
        }
      >
        Get involved <ArrowUpRight size={19} aria-hidden />
      </Link>
    </nav>
  );
}

function BrandLink({ dark = false }: { dark?: boolean }) {
  return (
    <Link href="/" aria-label="COHDEI home" className="brand-link">
      <Logo variant={dark ? "dark" : "header"} alt="" />
    </Link>
  );
}

export function SiteHeader({ items }: { items: NavItem[] }) {
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    const node = header.current;
    const menu = dialog.current;
    if (!node || !menu) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const dismiss = () => {
      menu.close();
      node.querySelectorAll("details").forEach((detail) => (detail.open = false));
    };
    const onScroll = () => node.toggleAttribute("data-scrolled", window.scrollY > 8);
    dismiss();
    onScroll();
    desktop.addEventListener("change", dismiss);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      desktop.removeEventListener("change", dismiss);
      window.removeEventListener("scroll", onScroll);
    };
  }, [path]);

  return (
    <header
      ref={header}
      className="site-header"
      onClick={(event) => {
        if (!(event.target instanceof Element) || !event.target.closest("a")) return;
        dialog.current?.close();
        event.currentTarget.querySelectorAll("details").forEach((detail) => (detail.open = false));
      }}
    >
      <div className="site-wrap header-bar">
        <BrandLink />
        <Links items={items} />
        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-controls={menuId}
          className="menu-toggle"
          onClick={() => {
            dialog.current?.showModal();
            close.current?.focus();
          }}
        >
          <Menu aria-hidden />
        </button>
        <noscript>
          <style>{".menu-toggle{display:none}"}</style>
          <a href="#footer-navigation" className="lg:hidden min-h-11 inline-flex items-center">
            Menu
          </a>
        </noscript>
      </div>
      <dialog
        ref={dialog}
        id={menuId}
        aria-label="Menu"
        className="mobile-menu"
        data-lenis-prevent=""
      >
        <div className="site-wrap header-bar">
          <BrandLink dark />
          <button
            type="button"
            aria-label="Close menu"
            ref={close}
            className="menu-toggle"
            onClick={() => dialog.current?.close()}
          >
            <X aria-hidden />
          </button>
        </div>
        <div className="site-wrap menu-body">
          <Links items={items} mobile />
          <div className="menu-extras">
            <Link href="/get-involved/volunteer/">Volunteer</Link>
            <Link href="/get-involved/partnerships/">Partnerships</Link>
          </div>
        </div>
      </dialog>
    </header>
  );
}
