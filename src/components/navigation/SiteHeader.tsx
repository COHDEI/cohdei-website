"use client";

import { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import type { NavItem } from "@/content/types/content";

function Submenu({ item, current, mobile }: { item: NavItem; current: string; mobile: boolean }) {
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const node = details.current;
    // Collapsing an in-flow mobile submenu on pointerdown moves the tapped link.
    if (!node || mobile) return;
    const dismiss = (event: Event) => {
      if (!node.contains(event.target as Node)) node.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [mobile]);

  return (
    <details
      ref={details}
      onBlur={(event) => {
        if (!mobile && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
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
  const links: NavItem[] = [...items, { label: "Get involved", href: "/get-involved/" }];
  return (
    <nav aria-label={mobile ? "Mobile" : "Primary"} className={mobile ? "mobile-nav" : "wide-nav"}>
      {links.map((item) => (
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
            <span className="nav-title">{item.label}</span>
          </Link>
          {item.children && <Submenu item={item} current={current} mobile={mobile} />}
        </div>
      ))}
      <Link
        className="nav-action btn-motion"
        href="/donate/"
        aria-current={current === "/donate/" ? "page" : undefined}
      >
        <Heart size={18} strokeWidth={2} aria-hidden /> Donate
      </Link>
    </nav>
  );
}

function BrandLink({ reverse = false }: { reverse?: boolean }) {
  return (
    <Link href="/" aria-label="COHDEI home" className="brand-link">
      <Logo variant={reverse ? "compactReverse" : "compact"} alt="" />
    </Link>
  );
}

function MenuIcon() {
  return (
    <span className="menu-symbol" aria-hidden>
      <span />
      <span />
    </span>
  );
}

export function SiteHeader({ items }: { items: NavItem[] }) {
  const path = usePathname();
  const header = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const [open, setOpen] = useState(false);

  function closeMenu() {
    const menu = dialog.current;
    if (!menu?.open || menu.hasAttribute("data-closing")) return;

    // Keep the native focus trap until the white reveal finishes. If animations
    // are disabled or cancelled, release the dialog immediately.
    menu.setAttribute("data-closing", "");
    const exit = menu.getAnimations?.().find((animation) => {
      return animation instanceof CSSAnimation && animation.animationName === "menu-depart";
    });
    const finish = () => {
      if (menu.hasAttribute("data-closing")) menu.close();
    };
    if (exit) void exit.finished.then(finish, finish);
    else finish();
  }

  useEffect(() => {
    const node = header.current;
    const menu = dialog.current;
    if (!node || !menu) return;
    const desktop = window.matchMedia("(min-width: 64rem)");
    const dismiss = () => {
      menu.close();
      node.querySelectorAll("details").forEach((detail) => (detail.open = false));
    };
    // A link may change the route while its menu exit is still playing.
    if (!menu.hasAttribute("data-closing")) dismiss();
    desktop.addEventListener("change", dismiss);
    const updateSurface = () => node.toggleAttribute("data-scrolled", window.scrollY > 8);
    updateSurface();
    window.addEventListener("scroll", updateSurface, { passive: true });
    window.addEventListener("pageshow", updateSurface);
    return () => {
      desktop.removeEventListener("change", dismiss);
      window.removeEventListener("scroll", updateSurface);
      window.removeEventListener("pageshow", updateSurface);
    };
  }, [path]);

  return (
    <header
      ref={header}
      className="site-header"
      data-home={path === "/" ? "" : undefined}
      onClick={(event) => {
        if (!(event.target instanceof Element) || !event.target.closest("a")) return;
        if (dialog.current?.open) {
          closeMenu();
          return;
        }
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
          aria-expanded={open}
          aria-controls={menuId}
          className="menu-toggle"
          onClick={() => {
            dialog.current?.removeAttribute("data-closing");
            dialog.current?.showModal();
            setOpen(true);
            close.current?.focus({ preventScroll: true });
          }}
        >
          <MenuIcon />
        </button>
        <noscript>
          <style>{".menu-toggle{display:none}"}</style>
          <a href="#footer-navigation" className="lg:hidden" aria-label="Go to navigation">
            <MenuIcon />
          </a>
        </noscript>
      </div>
      <dialog
        ref={dialog}
        id={menuId}
        aria-label="Menu"
        className="mobile-menu"
        data-lenis-prevent=""
        onCancel={(event) => {
          event.preventDefault();
          closeMenu();
        }}
        onClose={(event) => {
          if (event.currentTarget.open) return;
          event.currentTarget.removeAttribute("data-closing");
          setOpen(false);
          dialog.current?.querySelectorAll("details").forEach((detail) => (detail.open = false));
        }}
      >
        <div className="menu-sheet">
          <div className="site-wrap header-bar">
            <BrandLink reverse />
            <button
              type="button"
              aria-label="Close menu"
              ref={close}
              className="menu-toggle"
              onClick={closeMenu}
            >
              <MenuIcon />
            </button>
          </div>
          <div className="site-wrap menu-body">
            <Links items={items} mobile />
            <div className="menu-extras">
              <Link href="/get-involved/volunteer/">Volunteer</Link>
              <Link href="/get-involved/partnerships/">Partnerships</Link>
            </div>
          </div>
        </div>
      </dialog>
    </header>
  );
}
