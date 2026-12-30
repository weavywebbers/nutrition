import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PROGRAMS } from "@/lib/site-data";

export function ProgramsGrid({ showCompareLink = true }: { showCompareLink?: boolean }) {
  return (
    <section id="programs" className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-editorial text-[2.8rem] uppercase leading-[0.94] text-ink sm:text-[4rem]">
                Book a consultation
              </h2>
              <p className="mt-3 max-w-md text-sm text-ink-muted">
                Pricing and available slots are emailed privately after you submit the short
                booking form.
              </p>
            </div>
            {showCompareLink ? (
              <Link
                href="/programs"
                className="editorial-link inline-flex shrink-0 items-center gap-1 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 hover:text-terracotta"
              >
                Compare all three
                <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            ) : null}
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {PROGRAMS.map((program) => {
              const highlighted = Boolean(program.highlighted);
              return (
                <article
                  key={program.id}
                  className={`flex flex-col justify-between rounded-2xl p-7 sm:p-8 ${
                    highlighted
                      ? "bg-olive text-canvas"
                      : "bg-surface-warm text-ink"
                  }`}
                >
                  <div>
                    <p
                      className={`font-label-mono text-[11px] uppercase tracking-[0.12em] ${
                        highlighted ? "text-surface-warm" : "text-ink-subtle"
                      }`}
                    >
                      {program.duration}
                      {program.badge ? ` · ${program.badge}` : ""}
                    </p>
                    <h3 className="mt-3 font-editorial text-[2.3rem] uppercase leading-[0.95]">
                      {program.name}
                    </h3>
                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        highlighted ? "text-canvas/85" : "text-ink-muted"
                      }`}
                    >
                      {program.tagline}
                    </p>

                    <ul
                      className={`mt-7 space-y-3 text-sm ${
                        highlighted ? "text-canvas/90" : "text-ink-muted"
                      }`}
                    >
                      {program.inclusions.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-snug">
                          <span
                            aria-hidden="true"
                            className={`mt-[0.42rem] h-1.5 w-1.5 shrink-0 rounded-full ${
                              highlighted ? "bg-terracotta" : "bg-olive"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-9">
                    <Link
                      href={`/book?program=${program.id}`}
                      className={`editorial-btn flex min-h-[48px] w-full items-center justify-center rounded-full px-5 py-3 text-sm font-medium ${
                        highlighted
                          ? "bg-terracotta text-canvas hover:opacity-90"
                          : "bg-olive text-canvas hover:bg-terracotta"
                      }`}
                    >
                      Request pricing &amp; availability
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
