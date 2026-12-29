"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const SLIDE_ILLUSTRATIONS = [
  {
    src: "/images/illustrations/pcos.jpg",
    alt: "Editorial illustration of balanced dal, leafy greens, and sesame seeds",
  },
  {
    src: "/images/illustrations/thyroid.jpg",
    alt: "Editorial illustration of morning chai and water under a rising terracotta sun",
  },
  {
    src: "/images/illustrations/weight-loss.jpg",
    alt: "Editorial illustration of an everyday Indian thali with dal, sabzi, curd, and rotis",
  },
  {
    src: "/images/illustrations/gut-health.jpg",
    alt: "Editorial illustration of warm khichdi, ginger slices, and fennel seeds",
  },
];

export function IntroParallaxSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      // Normalized progress from 0 (entering bottom) to 1 (leaving top)
      const raw = (vh - rect.top) / (vh + rect.height);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Gentle GPU-only compositor motion
  const centeredDelta = progress - 0.5; // -0.5 to +0.5
  const leftCardY = centeredDelta * -36;
  const rightCardY = centeredDelta * 40;
  const activeIndex = Math.min(
    SLIDE_ILLUSTRATIONS.length - 1,
    Math.floor(progress * SLIDE_ILLUSTRATIONS.length)
  );
  const imgScale = 1.04 + Math.abs(centeredDelta) * 0.06;

  return (
    <div ref={sectionRef} className="pt-20 sm:pt-28">
      {/* Centered giant olive-brown headline matching Well screenshot */}
      <h2 className="mx-auto max-w-[960px] text-center font-editorial text-[2.3rem] font-bold uppercase leading-[0.94] tracking-[-0.025em] text-[#5e5a3f] sm:text-[3.5rem] lg:text-[4.25rem]">
        Dt. Aadiba Azeemuddin helps people navigating PCOS, blood sugar, thyroid fatigue, and
        bloating eat normal Indian food.
      </h2>

      {/* Asymmetric 3-part layout: floating left stat · tall center illustration · floating right stat */}
      <div className="mx-auto mt-14 grid max-w-[980px] items-center gap-6 md:mt-20 md:grid-cols-12 md:gap-8">
        {/* Left floating stat tile (higher up on desktop) */}
        <div
          style={{ transform: `translate3d(0, ${leftCardY}px, 0)` }}
          className="md:col-span-3 md:-translate-y-10 will-change-transform"
        >
          <div className="flex min-h-[168px] flex-col justify-between rounded-[22px] bg-surface-warm p-6 md:min-h-[196px]">
            <p className="font-editorial font-editorial-num text-[3.1rem] leading-none text-[#5e5a3f] sm:text-[3.5rem]">
              4.9
            </p>
            <p className="mt-4 text-xs leading-snug text-[#5e5a3f]/90">
              Average client feedback across one-on-one consultations
            </p>
          </div>
        </div>

        {/* Center tall illustrative sliding card */}
        <div className="md:col-span-6">
          <div className="relative mx-auto aspect-[3/4] max-w-[400px] overflow-hidden rounded-[26px] bg-olive">
            {SLIDE_ILLUSTRATIONS.map((item, idx) => {
              const offset = idx - activeIndex;
              return (
                <div
                  key={item.src}
                  style={{
                    transform: `translate3d(${offset * 100}%, 0, 0) scale(${imgScale})`,
                    opacity: idx === activeIndex ? 1 : 0.4,
                    transition:
                      "transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease",
                  }}
                  className="absolute inset-0 will-change-transform"
                  aria-hidden={idx !== activeIndex}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 400px"
                    className="object-cover object-center"
                  />
                </div>
              );
            })}

            {/* Subtle dark scrim for legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a271c]/90 via-[#2a271c]/25 to-transparent"
            />

            {/* Tiny progress indicator dots */}
            <div
              aria-hidden="true"
              className="absolute right-4 top-4 z-10 flex items-center gap-1.5"
            >
              {SLIDE_ILLUSTRATIONS.map((item, idx) => (
                <span
                  key={item.src}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex ? "w-5 bg-canvas" : "w-1.5 bg-canvas/45"
                  }`}
                />
              ))}
            </div>

            <div className="absolute inset-x-0 bottom-0 z-10 p-6 sm:p-7">
              <p className="text-[0.88rem] leading-relaxed text-canvas/95">
                Practical nutrition guidance shaped around your lab reports, daily schedule,
                and the dal, roti, rice, and sabzi already cooked at home.
              </p>
              <Link
                href="#about"
                className="editorial-btn mt-5 flex min-h-[46px] w-full items-center justify-center rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-canvas hover:opacity-90"
              >
                More about Arisa Nutrition
              </Link>
            </div>
          </div>
        </div>

        {/* Right floating stat tile (lower down on desktop) */}
        <div
          style={{ transform: `translate3d(0, ${rightCardY}px, 0)` }}
          className="md:col-span-3 md:translate-y-16 will-change-transform"
        >
          <div className="flex min-h-[168px] flex-col justify-between rounded-[22px] bg-surface-warm p-6 md:min-h-[196px]">
            <p className="font-editorial font-editorial-num text-[3.1rem] leading-none text-[#5e5a3f] sm:text-[3.5rem]">
              100+
            </p>
            <p className="mt-4 text-xs leading-snug text-[#5e5a3f]/90">
              Clients guided one-on-one with home-food plans
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
