import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { BLOG_POSTS, SERVICE_BY_SLUG } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Clinical Nutrition Journal",
  description:
    "Calm, evidence-informed notes on Indian meals, PCOS, thyroid care, diabetes pacing, and clinical nutrition reflections by Dt. Aadiba Azeemuddin.",
  alternates: { canonical: "/blog" },
};

export default function BlogIndexPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border-hairline bg-canvas py-12 sm:py-16">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
              Journal
            </p>
            <h1 className="mt-3 font-editorial text-4xl font-normal tracking-[-0.025em] text-ink sm:text-5xl">
              Clinical notes &amp; reflections
            </h1>
            <p className="mt-4 max-w-2xl text-base text-ink-muted">
              Practical essays written for Indian households—free of fad diets, sensational
              headlines, or supplement hype.
            </p>
          </div>
        </section>

        <section className="border-b border-border-hairline bg-surface py-14 sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            {BLOG_POSTS.map((post) => {
              const service = SERVICE_BY_SLUG.get(post.relatedServiceSlug);
              return (
                <article
                  key={post.slug}
                  className="editorial-card flex flex-col overflow-hidden rounded-2xl border border-border-hairline bg-canvas"
                >
                  <div className="relative aspect-[16/10] bg-canvas">
                    <Image
                      src={post.coverImage}
                      alt={post.coverAlt}
                      fill
                      sizes="(max-width: 768px) 92vw, 44vw"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#8E543B]">
                        {post.category} · {post.readTime}
                      </p>
                      <h2 className="mt-2 font-editorial text-2xl font-medium leading-snug text-ink">
                        <Link href={`/blog/${post.slug}`} className="hover:text-sage">
                          {post.title}
                        </Link>
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-border-hairline pt-4">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-sage"
                      >
                        Read article
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      {service ? (
                        <Link
                          href={`/services/${service.slug}`}
                          className="text-xs text-ink-subtle underline decoration-border-strong underline-offset-2 hover:text-ink"
                        >
                          {service.title}
                        </Link>
                      ) : null}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
