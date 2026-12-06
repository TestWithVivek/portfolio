"use client";

import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";
import { useEffect, useRef, type FocusEvent } from "react";
import { navItems, navMore, navPrimary, resumePath, siteConfig } from "@/data/site";
import { withBasePath } from "@/lib/base-path";

function closeWhenFocusLeaves(event: FocusEvent<HTMLDetailsElement>) {
  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
    event.currentTarget.open = false;
  }
}

export function Navigation() {
  const more = useRef<HTMLDetailsElement>(null);
  const mobile = useRef<HTMLDetailsElement>(null);

  function closeMenus() {
    [more.current, mobile.current].forEach((menu) => { if (menu) menu.open = false; });
  }

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      [more.current, mobile.current].forEach((menu) => {
        if (menu && event.target instanceof Node && !menu.contains(event.target)) menu.open = false;
      });
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      [more.current, mobile.current].forEach((menu) => {
        if (!menu?.open) return;
        menu.open = false;
        menu.querySelector("summary")?.focus();
      });
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    window.addEventListener("hashchange", closeMenus);

    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("hashchange", closeMenus);
    };
  }, []);

  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content" tabIndex={0}>Skip to main content</a>
      <nav className="container nav" aria-label="Primary navigation">
        <a href="#top" className="wordmark" onClick={closeMenus}>
          <span className="monogram" aria-hidden="true">VV</span>{siteConfig.name}
        </a>
        <div className="desktop-nav">
          {navPrimary.map(({ label, href }) => <a key={href} href={href} onClick={closeMenus}>{label}</a>)}
          <details ref={more} className="nav-menu" onBlur={closeWhenFocusLeaves}>
            <summary>More <ChevronDown size={15} aria-hidden="true" /></summary>
            <div className="nav-popover">
              {navMore.map(({ label, href }) => <a key={href} href={href} onClick={closeMenus}>{label}</a>)}
            </div>
          </details>
        </div>
        <div className="nav-actions">
          <a className="button nav-resume" href={withBasePath(resumePath)} target="_blank" rel="noreferrer">
            Resume <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="button nav-contact" href="#contact" onClick={closeMenus}>Contact</a>
        </div>
        <details ref={mobile} className="nav-menu mobile-menu" onBlur={closeWhenFocusLeaves}>
          <summary aria-label="Navigation menu"><Menu size={23} aria-hidden="true" /></summary>
          <div className="nav-popover">
            {navItems.map(({ label, href }) => <a key={href} href={href} onClick={closeMenus}>{label}</a>)}
            <a href={withBasePath(resumePath)} target="_blank" rel="noreferrer" onClick={closeMenus}>View Resume <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </details>
      </nav>
    </header>
  );
}
