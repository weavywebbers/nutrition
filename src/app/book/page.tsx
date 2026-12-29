import type { Metadata } from "next";
import { Suspense } from "react";
import { Lock, Mail, Clock } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SITE } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Book a Consultation",
  description:
    "Request pricing and consultation availability with Dt. Aadiba Azeemuddin via Arisa Nutrition's private, zero-spam intake form.",
  alternates: { canonical: "/book" },
};

export default function BookPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="border-b border-border-hairline bg-canvas py-12 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
                Consultation intake
              </p>
              <h1 className="mt-3 font-editorial text-4xl font-normal leading-tight tracking-[-0.025em] text-ink">
                Request pricing &amp; availability
              </h1>
              <p className="mt-4 text-base leading-relaxed text-ink-muted">
                Every new consultation begins here rather than on public chat links. Share your
                goal, preferred tier, and a comfortable time window—we reply privately by email.
              </p>

              <ul className="mt-8 space-y-5 border-t border-border-hairline pt-6 text-sm text-ink-muted">
                <li className="flex items-start gap-3">
                  <Lock className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>
                    <strong className="font-medium text-ink">Health notes stay private:</strong>{" "}
                    detailed medical history unlocks only after you verify your email.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>
                    <strong className="font-medium text-ink">Response rhythm:</strong> verified
                    requests typically receive pricing and video-call slots within 1–2 business
                    days.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  <span>
                    <strong className="font-medium text-ink">Direct desk email:</strong>{" "}
                    <a
                      href={`mailto:${SITE.practitioner.email}`}
                      className="underline decoration-border-strong underline-offset-2 hover:text-ink"
                    >
                      {SITE.practitioner.email}
                    </a>
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-border-hairline bg-surface p-8 text-sm text-ink-muted">
                    Loading consultation form...
                  </div>
                }
              >
                <BookingForm />
              </Suspense>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
