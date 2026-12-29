import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/jsonld";
import { BLOG_BY_SLUG, BLOG_POSTS, SERVICE_BY_SLUG, SITE } from "@/lib/site-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_BY_SLUG.get(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      images: [post.coverImage],
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = BLOG_BY_SLUG.get(slug);
  if (!post) notFound();

  const relatedService = SERVICE_BY_SLUG.get(post.relatedServiceSlug);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Journal", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />
      <JsonLd
        data={buildArticleJsonLd({
          title: post.title,
          description: post.excerpt,
          slug: post.slug,
          publishedAt: post.publishedAt,
          image: post.coverImage,
        })}
      />

      <SiteHeader />
      <main id="main-content">
        <article className="border-b border-border-hairline bg-canvas py-12 sm:py-20">
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/blog"
              className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              Back to journal
            </Link>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
              {post.category} · {post.readTime}
            </p>
            <h1 className="mt-3 font-editorial text-3xl font-normal leading-tight tracking-[-0.02em] text-ink sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm text-ink-subtle">
              By {SITE.practitioner.name}, {SITE.practitioner.role} · Published{" "}
              {new Date(post.publishedAt).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>

            <div className="mt-8 overflow-hidden rounded-2xl border border-border-hairline bg-canvas">
              <div className="relative aspect-[16/10]">
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 92vw, 720px"
                  className="object-cover object-center"
                />
              </div>
            </div>

            <div className="mt-10 space-y-8">
              {post.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className="font-editorial text-2xl font-medium text-ink">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-4 text-[1.02rem] leading-relaxed text-ink-muted">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>

            {relatedService ? (
              <div className="mt-12 rounded-2xl border border-border-hairline bg-surface p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-sage">
                  Related clinical specialty
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-medium text-ink">
                  {relatedService.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{relatedService.shortDescription}</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/services/${relatedService.slug}`}
                    className="editorial-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-border-strong bg-canvas px-5 py-2 text-sm font-medium text-ink hover:bg-surface-warm"
                  >
                    Read {relatedService.title} guide
                  </Link>
                  <Link
                    href={`/book?goal=${relatedService.slug}`}
                    className="editorial-btn inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-sage px-5 py-2 text-sm font-medium text-white hover:bg-sage-hover"
                  >
                    Book a consultation
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ) : null}
          </div>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
