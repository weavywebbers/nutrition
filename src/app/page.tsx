import { AboutPrinciples } from "@/components/AboutPrinciples";
import { ClientStoriesPreview } from "@/components/ClientStoriesPreview";
import { EditorialHero } from "@/components/EditorialHero";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FieldStorySection } from "@/components/FieldStorySection";
import { JournalPreview } from "@/components/JournalPreview";
import { JsonLd } from "@/components/JsonLd";
import { ProcessTimeline } from "@/components/ProcessTimeline";
import { ProgramsGrid } from "@/components/ProgramsGrid";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SpecialtiesStrip } from "@/components/SpecialtiesStrip";
import { buildFaqJsonLd, buildHomeJsonLd } from "@/lib/jsonld";
import { getApprovedReviews } from "@/lib/reviews-store";
import { HOME_FAQS } from "@/lib/site-data";

export default async function HomePage() {
  const approvedStories = await getApprovedReviews();

  return (
    <>
      <JsonLd data={buildHomeJsonLd()} />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />

      <SiteHeader />
      <main id="main-content">
        <EditorialHero />
        <SpecialtiesStrip />
        <ProgramsGrid showCompareLink />
        <AboutPrinciples />
        <FieldStorySection />
        <ProcessTimeline />
        <FaqAccordion
          id="faq"
          heading="Questions people usually ask"
          faqs={HOME_FAQS}
        />
        <ClientStoriesPreview stories={approvedStories} />
        <JournalPreview />
      </main>
      <SiteFooter />
    </>
  );
}
