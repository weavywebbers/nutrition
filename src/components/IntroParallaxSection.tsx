"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeartHandshake, Hospital, Utensils, Video } from "lucide-react";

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

const HEADLINE_TEXT =
  "Dt. Aadiba Azeemuddin helps people navigating PCOS, blood sugar, thyroid fatigue, and bloating eat normal Indian food.";
const HEADLINE_WORDS = HEADLINE_TEXT.split(" ");

export function IntroParallaxSection() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLHeadingElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [headlineProgress, setHeadlineProgress] = useState(1);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setHeadlineProgress(1);
      return;
    }

    let rafId = 0;

    const update = () => {
      const vh = window.innerHeight || 1;

      const el = sectionRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const raw = (vh - rect.top) / (vh + rect.height);
        setProgress(Math.max(0, Math.min(1, raw)));
      }

      // Starts revealing once the heading enters 100px above the bottom edge of the viewport
      // and reaches full darkness around the upper-middle (0.30 * vh).
      const hEl = headlineRef.current;
      if (hEl) {
        const hRect = hEl.getBoundingClientRect();
        const startY = vh - 100;
        const endY = vh * 0.3;
        const hRaw = (startY - hRect.top) / Math.max(1, startY - endY);
        setHeadlineProgress(Math.max(0, Math.min(1, hRaw)));
      }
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

  const centeredDelta = progress - 0.5;
  const activeIndex = Math.min(
    SLIDE_ILLUSTRATIONS.length - 1,
    Math.floor(progress * SLIDE_ILLUSTRATIONS.length)
  );
  const imgScale = 1.04 + Math.abs(centeredDelta) * 0.05;

  return (
    <div ref={sectionRef} className="pt-20 sm:pt-28">
      {/* Framer-style word-by-word scroll-reveal darkening headline */}
      <h2
        ref={headlineRef}
        className="mx-auto max-w-[960px] text-center font-editorial text-[2.3rem] font-bold uppercase leading-[0.94] tracking-[-0.025em] text-[#4a4632] sm:text-[3.5rem] lg:text-[4.2rem]"
      >
        {HEADLINE_WORDS.map((word, idx) => {
          const total = HEADLINE_WORDS.length;
          const wordStart = idx / total;
          const wordSpan = 1.6 / total;
          const local = Math.max(0, Math.min(1, (headlineProgress - wordStart) / wordSpan));
          const opacity = 0.16 + local * 0.84;

          return (
            <span
              key={`${word}-${idx}`}
              style={{ opacity }}
              className="inline-block mr-[0.22em] last:mr-0 transition-opacity duration-100 ease-out will-change-[opacity]"
            >
              {word}
            </span>
          );
        })}
      </h2>

      {/* Apple-style Bento Grid */}
      <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-12">
        {/* Left column bento stack */}
        <div className="grid gap-4 md:col-span-4 md:grid-rows-2">
          <div className="flex min-h-[190px] flex-col justify-between rounded-[26px] bg-surface-warm p-6 sm:p-7">
            <p className="font-label-mono text-[10px] uppercase tracking-[0.12em] text-[#736e4e]">
              Client rating
            </p>
            <div>
              <p className="font-editorial font-editorial-num text-[clamp(3.6rem,5.5vw,4.9rem)] leading-[0.86] tracking-[-0.03em] text-[#4a4632]">
                4.9<span className="text-[0.58em] text-[#736e4e]">/5</span>
              </p>
              <p className="mt-2.5 text-sm leading-snug text-ink-muted">
                Verified feedback across one-on-one consultations
              </p>
            </div>
          </div>

          <div className="flex min-h-[190px] flex-col justify-between rounded-[26px] bg-olive p-6 text-canvas sm:p-7">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-olive-mid text-canvas">
              <Hospital className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div className="mt-6">
              <h3 className="font-editorial text-[1.75rem] uppercase leading-[0.96] text-canvas">
                Hospital-trained care
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-canvas/85">
                Clinical Nutrition &amp; Dietetics training completed at Samraksha Super
                Speciality Hospital.
              </p>
            </div>
          </div>
        </div>

        {/* Center tall illustrative sliding showcase tile */}
        <div className="md:col-span-4">
          <div className="relative h-full min-h-[430px] overflow-hidden rounded-[26px] bg-olive">
            {SLIDE_ILLUSTRATIONS.map((item, idx) => {
              const offset = idx - activeIndex;
              return (
                <div
                  key={item.src}
                  style={{
                    transform: `translate3d(${offset * 100}%, 0, 0) scale(${imgScale})`,
                    opacity: idx === activeIndex ? 1 : 0.35,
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
                    sizes="(max-width: 768px) 92vw, 33vw"
                    className="object-cover object-center"
                  />
                </div>
              );
            })}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a271c]/90 via-[#2a271c]/25 to-transparent"
            />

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

            <div className="absolute inset-x-0 bottom-0 z-10 p-6">
              <p className="text-[0.88rem] leading-relaxed text-canvas/95">
                Plans shaped around your lab reports, routine, and the dal, roti, rice, and
                sabzi already cooked at home.
              </p>
              <Link
                href="#about"
                className="editorial-btn mt-4 flex min-h-[46px] w-full items-center justify-center rounded-full bg-terracotta px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.08em] text-canvas hover:opacity-90"
              >
                More about Arisa Nutrition
              </Link>
            </div>
          </div>
        </div>

        {/* Right column bento stack */}
        <div className="grid gap-4 md:col-span-4 md:grid-rows-2">
          <div className="flex min-h-[190px] flex-col justify-between rounded-[26px] bg-olive p-6 text-canvas sm:p-7">
            <p className="font-label-mono text-[10px] uppercase tracking-[0.12em] text-surface-warm/80">
              Clients guided
            </p>
            <div>
              <p className="font-editorial font-editorial-num text-[clamp(3.6rem,5.5vw,4.9rem)] leading-[0.86] tracking-[-0.03em] text-canvas">
                100+
              </p>
              <p className="mt-2.5 text-sm leading-snug text-canvas/85">
                Personalized Indian food-friendly plans delivered one-on-one
              </p>
            </div>
          </div>

          <div className="flex min-h-[190px] flex-col justify-between rounded-[26px] bg-surface-warm p-6 sm:p-7">
            <p className="font-label-mono text-[10px] uppercase tracking-[0.12em] text-[#736e4e]">
              Experience
            </p>
            <div>
              <p className="font-editorial font-editorial-num text-[clamp(3rem,4.6vw,4.1rem)] leading-[0.88] tracking-[-0.03em] text-[#4a4632]">
                3+ Years
              </p>
              <p className="mt-2.5 text-sm leading-snug text-ink-muted">
                Practical clinical dietetics, camps &amp; therapeutic nutrition care
              </p>
            </div>
          </div>
        </div>

        {/* Bottom 3-card verified highlight row (strict alternating parchment / olive / parchment) */}
        <div className="flex flex-col justify-between rounded-[26px] bg-surface-warm p-6 sm:p-7 md:col-span-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-canvas text-terracotta">
            <HeartHandshake className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="mt-6">
            <h3 className="font-editorial text-[1.55rem] uppercase leading-tight text-ink">
              Oncology internship
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Supported cancer-care patients during recovery at Jarurat Care Foundation.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[26px] bg-olive p-6 text-canvas sm:p-7 md:col-span-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-olive-mid text-canvas">
            <Utensils className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="mt-6">
            <h3 className="font-editorial text-[1.55rem] uppercase leading-tight text-canvas">
              No starvation charts
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-canvas/85">
              Zero copy-paste diets—built for real Indian kitchens, travel, and family meals.
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[26px] bg-surface-warm p-6 sm:p-7 md:col-span-4">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-canvas text-olive">
            <Video className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </div>
          <div className="mt-6">
            <h3 className="font-editorial text-[1.55rem] uppercase leading-tight text-ink">
              Private 1-on-1 video calls
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Online consultations with structured check-ins and no public WhatsApp spam.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
