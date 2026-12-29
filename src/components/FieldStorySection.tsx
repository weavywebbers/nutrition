import Image from "next/image";
import Link from "next/link";
import { JOURNEY_MILESTONES } from "@/lib/site-data";

export function FieldStorySection() {
  const featured = JOURNEY_MILESTONES[0];
  const moments = JOURNEY_MILESTONES.slice(1);

  return (
    <section id="journey" className="bg-canvas py-16 sm:py-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <h2 className="font-editorial text-[2.5rem] uppercase leading-[0.94] text-ink sm:text-[3.75rem]">
            Work outside the screen
          </h2>
          <p className="max-w-sm text-sm text-ink-muted">
            Hospital training, community diet camps, and school outreach. Every photo is from a
            real session.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <figure className="lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-olive/10">
              <Image
                src={featured.image}
                alt={featured.alt}
                fill
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="editorial-photo object-cover object-top"
              />
            </div>
            <figcaption className="mt-3.5">
              <p className="font-label-mono text-[10px] uppercase tracking-[0.12em] text-ink-subtle">
                {featured.chapter}
              </p>
              <h3 className="mt-1 font-editorial text-2xl uppercase text-ink">
                {featured.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                {featured.caption}
              </p>
            </figcaption>
          </figure>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {moments.slice(0, 4).map((item) => (
              <figure key={item.id}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-olive/10">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 28vw"
                    className="editorial-photo object-cover object-top"
                  />
                </div>
                <figcaption className="mt-3">
                  <h3 className="font-editorial text-xl uppercase leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {moments.slice(4).map((item) => (
            <figure key={item.id}>
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-olive/10">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 31vw"
                  className="editorial-photo object-cover object-center"
                />
              </div>
              <figcaption className="mt-3">
                <h3 className="font-editorial text-xl uppercase leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {item.caption}
                </p>
                {item.relatedServiceSlug ? (
                  <Link
                    href={`/services/${item.relatedServiceSlug}`}
                    className="mt-2.5 inline-block text-xs font-medium text-olive underline decoration-border-strong underline-offset-4 hover:text-terracotta"
                  >
                    Read the related guide
                  </Link>
                ) : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
