import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const CAL_URL = "https://cal.com/zerodegreelabs/15min";
const CAL_EMBED_URL = `${CAL_URL}?embed=true&layout=month_view&theme=light`;

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Schedule a 15-minute intro consultation call with Arisa Nutrition directly via Cal.com.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-canvas py-12 sm:py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-editorial text-[2.8rem] uppercase leading-[0.94] text-ink sm:text-[4rem]">
                Book a 15-min intro call
              </h1>
              <p className="mt-3 max-w-xl text-sm text-ink-muted sm:text-base">
                Pick a time that works for you directly on the calendar below.
              </p>
            </div>
            <a
              href={CAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-btn inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 rounded-full bg-olive px-5 py-2.5 text-xs font-medium text-canvas hover:bg-terracotta"
            >
              Open Cal.com directly
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 overflow-hidden rounded-[26px] bg-surface">
            <iframe
              src={CAL_EMBED_URL}
              title="Book a 15-minute call with Arisa Nutrition"
              className="h-[740px] w-full border-0"
              allow="camera; microphone; fullscreen; payment"
            />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
