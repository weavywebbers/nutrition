import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BLOG_POSTS } from "@/lib/site-data";

export function JournalPreview() {
  return (
    <section id="blog" className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <h2 className="font-editorial text-[2.8rem] uppercase leading-[0.94] text-ink sm:text-[4rem]">
              Latest journal
            </h2>
            <Link
              href="/blog"
              className="editorial-link inline-flex shrink-0 items-center gap-1 text-sm font-medium text-ink underline decoration-border-strong underline-offset-4 hover:text-terracotta"
            >
              Browse all posts
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {BLOG_POSTS.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="editorial-card group flex flex-col overflow-hidden rounded-2xl bg-surface-warm"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-canvas">
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 92vw, 31vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="font-label-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="mt-2 font-editorial text-2xl uppercase leading-[1.02] text-ink group-hover:text-terracotta">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
