"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";

const NAV_LINKS = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Specialties" },
  { href: "/programs", label: "Programs" },
  { href: "/reviews", label: "Stories" },
  { href: "/blog", label: "Journal" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[68px] max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="editorial-link hover:opacity-80"
          aria-label="Arisa Nutrition Home"
        >
          <BrandLogo variant="dark" size="md" />
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.88rem] font-medium text-ink-muted editorial-link hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex">
          <Link
            href="/book"
            className="editorial-btn inline-flex min-h-[40px] items-center justify-center rounded-full bg-terracotta px-5 py-2 text-[0.82rem] font-medium text-canvas hover:opacity-90"
          >
            Book a consultation
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-ink md:hidden"
        >
          {open ? (
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t border-border-hairline bg-canvas px-5 pb-8 pt-2 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-border-hairline">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center font-editorial text-2xl uppercase text-ink"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-6">
            <Link
              href="/book"
              onClick={() => setOpen(false)}
              className="editorial-btn flex min-h-[48px] w-full items-center justify-center rounded-full bg-olive px-5 py-3 text-sm font-medium text-canvas hover:bg-terracotta"
            >
              Book a consultation
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
