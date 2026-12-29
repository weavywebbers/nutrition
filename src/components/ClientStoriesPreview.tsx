import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ClientStory } from "@/lib/site-data";

export function ClientStoriesPreview({ stories }: { stories: ClientStory[] }) {
  const preview = stories.slice(0, 3);

  return (
    <section id="reviews" className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-editorial text-[2.8rem] uppercase leading-[0.94] text-ink sm:text-[4rem]">
              Notes from clients
            </h2>
            <Link
              href="/reviews"
              className="editorial-link inline-flex shrink-0 items-center gap-1 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 hover:text-terracotta"
            >
              Read all stories
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {preview.map((story) => (
              <blockquote
                key={story.id}
                className="flex flex-col justify-between rounded-2xl bg-surface-warm p-7"
              >
                <p className="text-[1.02rem] leading-relaxed text-ink">
                  “{story.quote}”
                </p>
                <footer className="mt-7">
                  <p className="font-editorial text-xl uppercase text-ink">
                    {story.clientName}
                  </p>
                  <p className="font-label-mono mt-0.5 text-[11px] uppercase tracking-[0.06em] text-ink-subtle">
                    {story.city} · {story.specialty}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
