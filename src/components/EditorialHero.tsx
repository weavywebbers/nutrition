import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { IntroParallaxSection } from "./IntroParallaxSection";

export function EditorialHero() {
  return (
    <section className="bg-canvas pb-16 pt-4 sm:pb-24 sm:pt-6">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {/* Well-style full-width dark olive poster hero */}
        <div className="relative overflow-hidden rounded-2xl bg-olive text-canvas">
          <div className="grid min-h-[520px] lg:min-h-[600px] lg:grid-cols-12">
            {/* Left condensed poster title + copy */}
            <div className="relative z-10 flex flex-col justify-between p-6 sm:p-10 lg:col-span-7 lg:p-12">
              <div>
                <p className="font-label-mono text-[11px] uppercase tracking-[0.14em] text-surface-warm/90">
                  <span className="block sm:inline">{SITE.practitioner.name}</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    {" "}·{" "}
                  </span>
                  <span className="mt-0.5 block sm:mt-0 sm:inline">
                    {SITE.practitioner.role}
                  </span>
                </p>
                <h1 className="mt-4 font-editorial text-[3rem] uppercase leading-[0.9] tracking-[-0.03em] text-canvas sm:text-[4.8rem] lg:text-[5.6rem]">
                  Food &amp; Clinical
                  <span className="block text-surface-warm">Nutrition</span>
                </h1>
              </div>

              <div className="mt-10 max-w-md space-y-6">
                <p className="text-[1rem] leading-relaxed text-canvas/90 sm:text-[1.08rem]">
                  One-on-one diet plans built around dal, roti, rice, and everyday home food.
                  For PCOS, blood sugar, thyroid fatigue, gut health, and weight goals.
                </p>
                <div className="flex flex-wrap items-center gap-4">
                  <Link
                    href="/book"
                    className="editorial-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-terracotta px-7 py-3 text-sm font-medium text-canvas hover:opacity-90"
                  >
                    Book a consultation
                    <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </Link>
                  <Link
                    href="#services"
                    className="editorial-link inline-flex min-h-[44px] items-center text-sm font-medium text-canvas/90 underline decoration-canvas/40 underline-offset-4 hover:text-canvas"
                  >
                    When I can help
                  </Link>
                </div>
              </div>
            </div>

            {/* Right portrait integrated seamlessly into the poster block */}
            <div className="relative min-h-[380px] lg:col-span-5 lg:min-h-full">
              <Image
                src={SITE.practitioner.portrait}
                alt="Dt. Aadiba Azeemuddin, Certified Dietitian at Arisa Nutrition"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="editorial-photo object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-olive/70 via-transparent to-olive/20 lg:bg-gradient-to-r lg:from-olive/50 lg:via-transparent lg:to-transparent"
              />
              <p className="font-editorial pointer-events-none absolute bottom-4 right-5 select-none text-[2.9rem] uppercase leading-none text-canvas/90 sm:text-[4rem] lg:text-[4.4rem]">
                Aadiba
              </p>
            </div>
          </div>
        </div>

        {/* Well-style Section [Intro] with scroll-linked sliding illustrations */}
        <IntroParallaxSection />
      </div>
    </section>
  );
}
