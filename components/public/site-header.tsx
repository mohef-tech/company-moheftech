"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/#layanan", label: "Solusi", route: null },
  { href: "/#cara-kerja", label: "Cara Kerja", route: null },
  { href: "/#portfolio", label: "Studi Kasus", route: null },
  { href: "/#tentang", label: "Tentang", route: null },
  { href: "/katalog", label: "Katalog Tarif", route: "/katalog" },
] as const;

function hasPopoverSupport(): boolean {
  return (
    typeof HTMLElement !== "undefined" &&
    Object.hasOwn(HTMLElement.prototype, "popover")
  );
}

export function SiteHeader({ businessName }: { businessName: string }) {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const lastHeaderWidthRef = useRef(0);

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const hasPopover = hasPopoverSupport();
    let rafId = 0;

    const syncLayout = (forceMeasure: boolean, fromObserver: boolean) => {
      const currentWidth = header.clientWidth;
      if (!forceMeasure && currentWidth <= lastHeaderWidthRef.current) {
        return;
      }
      lastHeaderWidthRef.current = currentWidth;

      const wasOpen =
        hasPopover && menu.hasAttribute("popover") && menu.matches(":popover-open");

      header.classList.add("is-measuring", "is-wide");
      menu.removeAttribute("popover");
      const fits = inner.scrollWidth <= inner.clientWidth;

      if (fits) {
        header.classList.add("is-wide");
        if (fromObserver) setMenuOpen(false);
      } else {
        header.classList.remove("is-wide");
        if (hasPopover) {
          menu.setAttribute("popover", "auto");
          if (wasOpen) {
            try {
              menu.showPopover();
            } catch {
              // Ignore if element is temporarily disconnected
            }
          }
        }
      }

      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    };

    syncLayout(true, false);

    const observer = new ResizeObserver(() => {
      const currentlyWide = header.classList.contains("is-wide");
      syncLayout(currentlyWide, true);
    });

    observer.observe(header);
    observer.observe(menu);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const menu = menuRef.current;
    if (!menu || !hasPopoverSupport()) return;

    const onToggle = (event: Event) => {
      const toggleEvent = event as ToggleEvent;
      setMenuOpen(toggleEvent.newState === "open");
    };

    menu.addEventListener("toggle", onToggle);
    return () => menu.removeEventListener("toggle", onToggle);
  }, []);

  function handleMenuButtonClick() {
    if (hasPopoverSupport()) return;
    setMenuOpen((prev) => !prev);
  }

  function closeMenu() {
    const menu = menuRef.current;
    if (hasPopoverSupport() && menu?.hasAttribute("popover")) {
      try {
        if (menu.matches(":popover-open")) {
          menu.hidePopover();
        }
      } catch {
        // Ignore if popover API throws when hidden
      }
    }
    setMenuOpen(false);
  }

  return (
    <header ref={headerRef} className="navbar">
      <a href="#main-content" className="skip-link visually-hidden">
        Langsung ke konten utama
      </a>

      <div ref={innerRef} className="page-container navbar-inner">
        <Link
          href="/"
          className="nav-logo"
          aria-current={pathname === "/" ? "page" : undefined}
          onClick={closeMenu}
        >
          <Image
            src="/logo/mohef-logo.png"
            alt={businessName}
            width={32}
            height={32}
            priority
            className="nav-logo-img"
          />
          <span className="nav-logo-text">{businessName}</span>
        </Link>

        <nav className="site-nav" aria-label="Utama">
          <button
            type="button"
            className="nav-menu-btn"
            aria-controls="site-menu"
            aria-expanded={menuOpen}
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            onClick={handleMenuButtonClick}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={1.75}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            id="site-menu"
            ref={menuRef}
            className={`nav-links${menuOpen ? " is-fallback-open" : ""}`}
          >
            {NAV_ITEMS.map((item) => {
              const isCurrent = item.route !== null && pathname === item.route;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="nav-link"
                    aria-current={isCurrent ? "page" : undefined}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li>
              <Link
                href="/#kontak"
                className="nav-link-cta"
                onClick={closeMenu}
              >
                Minta Audit IT
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
