import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { SpecialtyIcon } from "@/components/SpecialtyIcon";
import { buildBreadcrumbJsonLd, buildFaqJsonLd } from "@/lib/jsonld";
import {
  BLOG_BY_SLUG,
  JOURNEY_MILESTONES,
  SERVICE_BY_SLUG,
  SERVICES,
} from "@/lib/site-data";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICE_BY_SLUG.get(slug);
  if (!service) return {};

  return {
    title: `${service.title} — Clinical Indian Nutrition Guide`,
    description: service.heroSummary,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.title} | Arisa Nutrition`,
      description: service.heroSummary,
      url: `/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICE_BY_SLUG.get(slug);
  if (!service) notFound();

  const relatedPosts = service.relatedBlogSlugs
    .map((postSlug) => BLOG_BY_SLUG.get(postSlug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post));

  const fieldMoment = JOURNEY_MILESTONES.find((m) => m.relatedServiceSlug === service.slug);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Specialties", path: "/#services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd data={buildFaqJsonLd(service.faqs)} />

      <SiteHeader />
      <main id="main-content">
        <section className="border-b border-border-hairline bg-canvas py-12 sm:py-20">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Link
              href="/#services"
              className="editorial-link inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              All specialties
            </Link>

            <div className="mt-7 flex items-center gap-3">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-hairline bg-surface text-sage">
                <SpecialtyIcon name={service.icon} className="h-5 w-5" />
              </span>
              <span className="rounded-full bg-terracotta-soft px-3 py-1 text-xs font-medium text-[#8E543B]">
                {service.tag}
              </span>
            </div>

            <h1 className="mt-5 font-editorial text-4xl font-normal leading-[1.1] tracking-[-0.025em] text-ink sm:text-5xl">
              {service.title}
            </h1>
            <p className="mt-2 font-editorial text-xl italic text-ink-muted">
              {service.symptomLead}
            </p>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {service.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href={`/book?goal=${service.slug}`}
                className="editorial-btn inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-sage px-7 py-3 text-sm font-medium text-white hover:bg-sage-hover"
              >
                Book a consultation
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href="/programs"
                className="editorial-link inline-flex min-h-[44px] items-center text-sm font-medium text-ink-muted underline decoration-border-strong underline-offset-4 hover:text-ink"
              >
                Compare programs
              </Link>
            </div>
          </div>
        </section>

        {/* Symptom context & first consult */}
        <section className="border-b border-border-hairline bg-surface py-14 sm:py-20">
          <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            <div className="rounded-2xl border border-border-hairline bg-canvas p-6 sm:p-7">
              <h2 className="font-editorial text-2xl font-medium text-ink">
                Signs this consultation can help
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.symptoms.map((symptom) => (
                  <li key={symptom} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
                    />
                    <span>{symptom}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-border-hairline bg-canvas p-6 sm:p-7">
              <h2 className="font-editorial text-2xl font-medium text-ink">
                What the first consultation covers
              </h2>
              <ul className="mt-5 space-y-3.5">
                {service.firstConsultCovers.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-ink-muted">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-sage"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Practical Indian staple swaps */}
        <section className="border-b border-border-hairline bg-canvas py-14 sm:py-20">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
              Indian kitchen-friendly swaps
            </p>
            <h2 className="mt-3 font-editorial text-3xl font-normal tracking-[-0.02em] text-ink">
              Small adjustments using everyday staples
            </h2>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {service.indianSwaps.map((swap) => (
                <div
                  key={swap.insteadOf}
                  className="rounded-2xl border border-border-hairline bg-surface p-5"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
                    Instead of
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">{swap.insteadOf}</p>

                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.08em] text-sage">
                    Try this
                  </p>
                  <p className="mt-1 font-editorial text-lg leading-snug text-ink">
                    {swap.tryThis}
                  </p>

                  <p className="mt-3 border-t border-border-hairline pt-3 text-xs leading-relaxed text-ink-subtle">
                    {swap.whyItHelps}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <FaqAccordion
          id={`faq-${service.slug}`}
          eyebrow="Specialty FAQs"
          heading={`Common questions about ${service.title}`}
          faqs={service.faqs}
        />

        {fieldMoment ? (
          <section className="border-b border-border-hairline bg-surface py-12 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <div className="grid items-center gap-6 overflow-hidden rounded-2xl border border-border-hairline bg-canvas p-4 md:grid-cols-12 md:p-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-warm md:col-span-5">
                  <Image
                    src={fieldMoment.image}
                    alt={fieldMoment.alt}
                    fill
                    sizes="(max-width: 768px) 92vw, 38vw"
                    className="editorial-photo object-cover object-top"
                  />
                </div>
                <div className="px-1 md:col-span-7 md:px-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
                    From our field work · {fieldMoment.chapter}
                  </p>
                  <h2 className="mt-2 font-editorial text-2xl font-medium text-ink">
                    {fieldMoment.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {fieldMoment.caption}
                  </p>
                  <Link
                    href="/#journey"
                    className="mt-4 inline-block text-xs font-medium text-sage underline decoration-sage/40 underline-offset-4 hover:decoration-sage"
                  >
                    Explore full clinical &amp; community story
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ) : null}

        {relatedPosts.length > 0 ? (
          <section className="border-b border-border-hairline bg-canvas py-14 sm:py-16">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
              <h2 className="font-editorial text-2xl font-medium text-ink">
                Related reading from the journal
              </h2>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="editorial-card rounded-xl border border-border-hairline bg-surface p-5"
                  >
                    <p className="text-xs text-[#8E543B]">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="mt-1.5 font-editorial text-xl font-medium text-ink">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm text-ink-muted">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </main>
      <SiteFooter />
    </>
  );
}
