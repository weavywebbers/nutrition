import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/lib/site-data";

const SERVICE_IMAGES: Record<string, { src: string; alt: string }> = {
  "pcos-pcod": {
    src: "/images/illustrations/pcos.jpg",
    alt: "Editorial illustration of balanced dal, greens, sesame seeds, and olive leaves for PCOS care",
  },
  diabetes: {
    src: "/images/illustrations/diabetes.jpg",
    alt: "Editorial illustration of a steadying glucose curve beside millet roti and methi greens",
  },
  "thyroid-care": {
    src: "/images/illustrations/thyroid.jpg",
    alt: "Editorial illustration of morning chai spaced from water under a rising terracotta sun",
  },
  "gut-health": {
    src: "/images/illustrations/gut-health.jpg",
    alt: "Editorial illustration of warm khichdi, ginger slices, and fennel seeds",
  },
  "pregnancy-nutrition": {
    src: "/images/illustrations/pregnancy.jpg",
    alt: "Editorial illustration of cupped hands with almonds, citrus, and olive leaves",
  },
  "weight-loss": {
    src: "/images/illustrations/weight-loss.jpg",
    alt: "Editorial illustration of a balanced Indian thali with dal, sabzi, curd, and two rotis",
  },
  "weight-gain": {
    src: "/images/illustrations/weight-gain.jpg",
    alt: "Editorial illustration of homemade lassi beside soaked almonds and dates",
  },
  "sports-nutrition": {
    src: "/images/illustrations/sports-nutrition.jpg",
    alt: "Editorial illustration of a ceramic water carafe, ripe banana, and roasted seeds",
  },
};

export function SpecialtiesStrip() {
  return (
    <section id="services" className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-editorial text-[2.8rem] uppercase leading-[0.94] text-ink sm:text-[4rem]">
            When I can help
          </h2>
          <p className="max-w-sm text-sm text-ink-muted">
            Click any topic to see what the first consultation covers and the simple Indian food
            swaps we start with.
          </p>
        </div>

        {/* True alternating Light / Dark checkerboard across all breakpoints */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const img = SERVICE_IMAGES[service.slug];
            // Mobile/tablet (1–2 cols): strict odd/even alternation (L, D, L, D...)
            // Desktop (4 cols): woven checkerboard (Row 1: L D L D · Row 2: D L D L)
            const isDarkMobile = index % 2 === 1;
            const isDarkDesktop = (Math.floor(index / 4) + (index % 4)) % 2 === 1;

            const cardBg = isDarkMobile
              ? isDarkDesktop
                ? "bg-olive text-canvas"
                : "bg-olive text-canvas lg:bg-surface-warm lg:text-ink"
              : isDarkDesktop
                ? "bg-surface-warm text-ink lg:bg-olive lg:text-canvas"
                : "bg-surface-warm text-ink";

            const metaColor = isDarkMobile
              ? isDarkDesktop
                ? "text-surface-warm/80"
                : "text-surface-warm/80 lg:text-ink-subtle"
              : isDarkDesktop
                ? "text-ink-subtle lg:text-surface-warm/80"
                : "text-ink-subtle";

            const arrowColor = isDarkMobile
              ? isDarkDesktop
                ? "text-terracotta"
                : "text-terracotta lg:text-olive"
              : isDarkDesktop
                ? "text-olive lg:text-terracotta"
                : "text-olive";

            const bodyColor = isDarkMobile
              ? isDarkDesktop
                ? "text-canvas/85"
                : "text-canvas/85 lg:text-ink-muted"
              : isDarkDesktop
                ? "text-ink-muted lg:text-canvas/85"
                : "text-ink-muted";

            return (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className={`editorial-card group flex flex-col overflow-hidden rounded-2xl ${cardBg}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-canvas">
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 24vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className={`font-label-mono text-[10px] uppercase tracking-[0.12em] ${metaColor}`}
                      >
                        0{index + 1} · {service.tag}
                      </span>
                      <ArrowUpRight
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${arrowColor}`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="mt-3 font-editorial text-[1.85rem] uppercase leading-[0.98]">
                      {service.symptomLead}
                    </h3>
                    <p className={`mt-2.5 text-sm leading-relaxed ${bodyColor}`}>
                      {service.shortDescription}
                    </p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
