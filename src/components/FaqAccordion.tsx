import { ChevronRight } from "lucide-react";
import type { FaqItem } from "@/lib/site-data";

export function FaqAccordion({
  id = "faq",
  eyebrow,
  heading = "Questions people usually ask",
  faqs,
}: {
  id?: string;
  eyebrow?: string;
  heading?: string;
  faqs: FaqItem[];
}) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            {eyebrow ? (
              <p className="font-label-mono mb-2 text-[11px] uppercase tracking-[0.12em] text-ink-subtle">
                {eyebrow}
              </p>
            ) : null}
            <h2
              id={headingId}
              className="font-editorial text-[2.6rem] uppercase leading-[0.95] text-ink sm:text-[3.4rem]"
            >
              {heading}
            </h2>
          </div>

          <div className="faq-accordion lg:col-span-8">
            {faqs.map((faq) => (
              <details key={faq.question}>
                <summary className="font-semibold text-ink">
                  <ChevronRight
                    className="faq-chevron h-4 w-4"
                    strokeWidth={2.25}
                    aria-hidden="true"
                  />
                  <span>{faq.question}</span>
                </summary>
                <div className="pb-5 pl-7 pr-4 text-sm leading-relaxed text-ink-muted sm:text-[0.96rem]">
                  <p>{faq.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
