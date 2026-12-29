import type { Metadata } from "next";
import Link from "next/link";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { ProgramsGrid } from "@/components/ProgramsGrid";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/jsonld";
import { HOME_FAQS, PROGRAMS } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Nutrition Programs & Comparison",
  description:
    "Compare Arisa Nutrition's One-Time Consultation, 4-Week Nutrition Program, and 8-Week Transformation Program with Dt. Aadiba Azeemuddin.",
  alternates: { canonical: "/programs" },
};

export default function ProgramsPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Programs", path: "/programs" },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />

      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border-hairline bg-canvas py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
              Programs &amp; care tiers
            </p>
            <h1 className="mt-3 font-editorial text-4xl font-normal tracking-[-0.025em] text-ink sm:text-5xl">
              Compare consultation tiers side by side
            </h1>
            <p className="mt-4 max-w-2xl text-base text-ink-muted">
              Every tier uses sustainable Indian home foods and begins with a private booking
              request on /book. Pricing and available slots are shared after email verification.
            </p>
          </div>
        </section>

        <ProgramsGrid showCompareLink={false} />

        {/* Expanded comparison matrix */}
        <section className="border-b border-border-hairline bg-surface py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-editorial text-2xl font-medium text-ink sm:text-3xl">
              At-a-glance comparison
            </h2>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-border-hairline">
              <table className="w-full min-w-[680px] border-collapse bg-surface text-left text-sm">
                <thead>
                  <tr className="border-b border-border-hairline bg-canvas">
                    <th className="p-4 font-semibold text-ink">Feature</th>
                    {PROGRAMS.map((program) => (
                      <th key={program.id} className="p-4 font-editorial text-lg font-medium text-ink">
                        {program.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-hairline">
                  <tr>
                    <td className="p-4 font-medium text-ink">Duration</td>
                    {PROGRAMS.map((p) => (
                      <td key={p.id} className="p-4 text-ink-muted">
                        {p.duration}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-ink">Follow-up cadence</td>
                    {PROGRAMS.map((p) => (
                      <td key={p.id} className="p-4 text-ink-muted">
                        {p.followUpCadence}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-ink">Meal plan format</td>
                    {PROGRAMS.map((p) => (
                      <td key={p.id} className="p-4 text-ink-muted">
                        {p.mealPlanStyle}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-ink">Ongoing clarifications</td>
                    {PROGRAMS.map((p) => (
                      <td key={p.id} className="p-4 text-ink-muted">
                        {p.revisionSupport}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-ink">Best suited for</td>
                    {PROGRAMS.map((p) => (
                      <td key={p.id} className="p-4 text-ink-muted">
                        {p.bestFor}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-canvas/60">
                    <td className="p-4 font-medium text-ink">Next step</td>
                    {PROGRAMS.map((p) => (
                      <td key={p.id} className="p-4">
                        <Link
                          href={`/book?program=${p.id}`}
                          className="font-medium text-sage underline decoration-sage/40 underline-offset-4 hover:decoration-sage"
                        >
                          Request pricing
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <FaqAccordion
          id="programs-faq"
          eyebrow="Common questions"
          heading="Before choosing your program"
          faqs={HOME_FAQS}
        />
      </main>
      <SiteFooter />
    </>
  );
}
