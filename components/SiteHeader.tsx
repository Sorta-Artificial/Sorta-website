"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { navLinks } from "@/lib/site";

const WIDE_QUERY = "(min-width: 64rem)";

export default function SiteHeader() {
  const menuRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    // Load the popover polyfill only where the Popover API is missing.
    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      import("@oddbird/popover-polyfill");
    }

    const menu = menuRef.current;
    if (!menu) return;
    const wide = window.matchMedia(WIDE_QUERY);

    // The list is a popover only in the narrow layout; inline nav when wide.
    const sync = () => {
      if (wide.matches) {
        menu.removeAttribute("popover");
      } else if (!menu.hasAttribute("popover")) {
        menu.setAttribute("popover", "auto");
      }
    };
    sync();
    wide.addEventListener("change", sync);

    // In-page links don't light-dismiss the popover, so close it on navigation.
    const onClick = (event: MouseEvent) => {
      if ((event.target as HTMLElement).closest("a") && menu.matches(":popover-open")) {
        menu.hidePopover();
      }
    };
    menu.addEventListener("click", onClick);

    return () => {
      wide.removeEventListener("change", sync);
      menu.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-paper/10 bg-ink/85 backdrop-blur-md">
      {/* Decorative scroll progress bar */}
      <div className="scroll-progress hidden absolute inset-x-0 bottom-0 h-0.5 bg-ember" />
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 rounded-md">
          <Image src="/Logo.png" alt="" width={152} height={154} className="h-8 w-auto" loading="eager" />
          <Image src="/Sorta.png" alt="Sorta" width={532} height={160} className="h-10 w-auto" loading="eager" />
        </a>

        <nav className="site-nav flex items-center gap-3" aria-label="Primary">
          <button
            className="menu-button inline-flex min-h-11 items-center gap-2 rounded-full border border-paper/20 px-4 text-sm font-medium"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
            <span>Menu</span>
          </button>

          <ul id="site-menu" ref={menuRef} className="site-menu" popover="auto">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={
                    link.href === "#contact"
                      ? "font-semibold text-ember"
                      : "text-paper/80 transition-colors hover:text-paper"
                  }
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
