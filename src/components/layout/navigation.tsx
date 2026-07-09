"use client";

import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { navItems, navMore, navPrimary, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#top");
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncHash = () => {
      setActiveHref(window.location.hash || "#top");
    };

    syncHash();
    window.addEventListener("hashchange", syncHash);

    return () => {
      window.removeEventListener("hashchange", syncHash);
    };
  }, []);

  useEffect(() => {
    if (!isMoreOpen) {
      return;
    }

    const handlePointer = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMoreOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointer);
    document.addEventListener("keydown", handleKey);

    return () => {
      document.removeEventListener("mousedown", handlePointer);
      document.removeEventListener("keydown", handleKey);
    };
  }, [isMoreOpen]);

  const isExternal = (href: string) => !href.startsWith("#");

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full border border-[rgba(34,211,238,0.16)] bg-white px-4 shadow-[0_1px_2px_rgba(17,17,17,.04),0_14px_32px_-18px_rgba(17,17,17,.14)] sm:px-6"
      >
        <Link
          href="#top"
          className="group flex items-center gap-3"
          aria-label={`${siteConfig.name} home`}
          onClick={() => {
            setIsOpen(false);
            setIsMoreOpen(false);
          }}
        >
          <span className="grid size-10 place-items-center rounded-full border border-[rgba(34,211,238,.22)] bg-[rgba(34,211,238,.09)] font-display text-sm font-semibold tracking-normal text-accent shadow-soft transition duration-300 group-hover:border-[rgba(103,232,249,.4)] group-hover:text-amber">
            V
          </span>
          <span className="hidden font-display text-sm font-semibold tracking-normal text-[#0F172A] sm:block">
            {siteConfig.name}
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navPrimary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={activeHref === item.href ? "page" : undefined}
              className={cn(
                "relative rounded-full px-4 py-2.5 text-sm text-muted transition duration-300 hover:bg-[rgba(103,232,249,.08)] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent after:absolute after:bottom-1.5 after:left-1/2 after:h-1 after:w-1 after:-translate-x-1/2 after:rounded-full after:bg-amber after:opacity-0 after:transition",
                activeHref === item.href && "bg-[rgba(103,232,249,.08)] text-[#0F172A] after:opacity-100"
              )}
              onClick={() => setActiveHref(item.href)}
            >
              {item.label}
            </Link>
          ))}

          <div ref={moreRef} className="relative">
            <button
              type="button"
              aria-haspopup="menu"
              aria-expanded={isMoreOpen}
              aria-controls="nav-more-menu"
              onClick={() => setIsMoreOpen((current) => !current)}
              className={cn(
                "flex items-center gap-1 rounded-full px-4 py-2.5 text-sm text-muted transition duration-300 hover:bg-[rgba(103,232,249,.08)] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                isMoreOpen && "bg-[rgba(103,232,249,.08)] text-[#0F172A]"
              )}
            >
              More
              <ChevronDown
                size={15}
                aria-hidden="true"
                className={cn("transition-transform duration-300", isMoreOpen && "rotate-180")}
              />
            </button>

            <div
              id="nav-more-menu"
              role="menu"
              aria-label="More links"
              className={cn(
                "absolute right-0 top-[calc(100%+0.75rem)] w-56 origin-top-right rounded-3xl border border-[rgba(34,211,238,.14)] bg-white p-2 shadow-glass transition-all duration-200",
                isMoreOpen
                  ? "translate-y-0 scale-100 opacity-100"
                  : "pointer-events-none -translate-y-1 scale-95 opacity-0"
              )}
            >
              {navMore.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  role="menuitem"
                  target={isExternal(item.href) ? "_blank" : undefined}
                  rel={isExternal(item.href) ? "noreferrer" : undefined}
                  className="block rounded-2xl px-4 py-2.5 text-sm text-muted transition hover:bg-[rgba(103,232,249,.09)] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  onClick={() => {
                    setActiveHref(item.href);
                    setIsMoreOpen(false);
                  }}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-[rgba(34,211,238,.16)] bg-[rgba(34,211,238,.08)] text-[#0F172A] transition hover:bg-[rgba(103,232,249,.14)] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent md:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
        </button>
      </nav>

      <div
        className={cn(
          "mx-auto mt-3 max-w-6xl overflow-hidden rounded-3xl border border-[rgba(34,211,238,.14)] bg-white shadow-glass transition-all duration-300 md:hidden",
          isOpen ? "max-h-[28rem] opacity-100" : "max-h-0 border-transparent opacity-0"
        )}
      >
        <div className="grid gap-1 p-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              target={isExternal(item.href) ? "_blank" : undefined}
              rel={isExternal(item.href) ? "noreferrer" : undefined}
              aria-current={activeHref === item.href ? "page" : undefined}
              className={cn(
                "rounded-2xl px-4 py-3 text-sm text-muted transition hover:bg-[rgba(103,232,249,.08)] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent",
                activeHref === item.href && "bg-[rgba(103,232,249,.08)] text-[#0F172A]"
              )}
              onClick={() => {
                setActiveHref(item.href);
                setIsOpen(false);
              }}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
