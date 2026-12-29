import type { Metadata } from "next";
import { ReviewsClient } from "@/components/ReviewsClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getApprovedReviews } from "@/lib/reviews-store";

export const metadata: Metadata = {
  title: "Client Stories & Moderated Reviews",
  description:
    "Read verified client experiences across PCOS, thyroid care, diabetes support, gut health, and sustainable weight management—or submit your own story.",
  alternates: { canonical: "/reviews" },
};

export default async function ReviewsPage() {
  const approvedStories = await getApprovedReviews();

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="border-b border-border-hairline bg-canvas py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
              Client stories
            </p>
            <h1 className="mt-3 font-editorial text-4xl font-normal tracking-[-0.025em] text-ink sm:text-5xl">
              Real experiences, moderated first-party
            </h1>
            <p className="mt-4 text-base text-ink-muted">
              Every story below is reviewed before publishing and tagged by specialty so you can
              read feedback relevant to your own goals.
            </p>
          </div>

          <div className="mt-10">
            <ReviewsClient stories={approvedStories} />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
