import type { Metadata } from "next";
import { ReviewsClient } from "@/components/ReviewsClient";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getApprovedReviews } from "@/lib/reviews-store";

export const metadata: Metadata = {
  title: "Stories & Notes",
  description:
    "Short nutrition notes from Dt. Aadiba Azeemuddin and verified client stories across PCOS, diabetes, thyroid care, and gut health.",
  alternates: { canonical: "/reviews" },
};

export default async function ReviewsPage() {
  const approvedStories = await getApprovedReviews();

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="bg-canvas px-4 pb-20 pt-8 sm:px-6 sm:pt-12 lg:px-8">
        <ReviewsClient stories={approvedStories} />
      </main>
      <SiteFooter />
    </>
  );
}
