import Link from "next/link";
import { Mail } from "lucide-react";
import { SERVICES, SITE } from "@/lib/site-data";
import { BrandLogo } from "./BrandLogo";
import { FooterWebGL } from "./FooterWebGL";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-olive pb-0 pt-16 text-canvas">
      <FooterWebGL />
      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block editorial-link hover:opacity-85">
              <BrandLogo variant="light" size="md" />
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-canvas/80">
              {SITE.practitioner.name}, {SITE.practitioner.role}. One-on-one nutrition plans
              built around ordinary Indian meals.
            </p>
            <div className="mt-6">
              <Link
                href="/book"
                className="editorial-btn inline-flex min-h-[44px] items-center rounded-full bg-terracotta px-5 py-2.5 text-xs font-medium text-canvas hover:opacity-90"
              >
                Book a consultation
              </Link>
            </div>
          </div>

          <div>
            <h3 className="font-label-mono text-[11px] uppercase tracking-[0.12em] text-surface-warm/75">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-canvas/85">
              <li>
                <Link href="/#about" className="editorial-link hover:text-terracotta">
                  About
                </Link>
              </li>
              <li>
                <Link href="/#journey" className="editorial-link hover:text-terracotta">
                  Field work &amp; camps
                </Link>
              </li>
              <li>
                <Link href="/programs" className="editorial-link hover:text-terracotta">
                  Programs
                </Link>
              </li>
              <li>
                <Link href="/reviews" className="editorial-link hover:text-terracotta">
                  Client stories
                </Link>
              </li>
              <li>
                <Link href="/blog" className="editorial-link hover:text-terracotta">
                  Journal
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-label-mono text-[11px] uppercase tracking-[0.12em] text-surface-warm/75">
              Specialties
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-canvas/85">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="editorial-link hover:text-terracotta"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-label-mono text-[11px] uppercase tracking-[0.12em] text-surface-warm/75">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-canvas/85">
              <li>
                <a
                  href={`mailto:${SITE.practitioner.email}`}
                  className="inline-flex items-center gap-2 editorial-link hover:text-terracotta"
                >
                  <Mail className="h-4 w-4 text-surface-warm" strokeWidth={1.75} aria-hidden="true" />
                  <span>{SITE.practitioner.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE.practitioner.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-canvas/70 editorial-link hover:text-canvas"
                >
                  Instagram: {SITE.practitioner.instagramHandle}
                </a>
              </li>
              <li className="pt-1 text-xs leading-relaxed text-canvas/70">
                All new bookings start at{" "}
                <Link href="/book" className="underline underline-offset-2 hover:text-canvas">
                  /book
                </Link>
                . No public WhatsApp or phone line.
              </li>
              <li>
                <Link
                  href="/admin"
                  className="text-xs text-canvas/65 editorial-link hover:text-canvas"
                >
                  Moderation desk
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-2 pb-10">
          <p className="max-w-4xl text-xs leading-relaxed text-canvas/70">
            {SITE.disclaimer}
          </p>
          <p className="font-label-mono mt-4 text-[11px] text-canvas/60">{SITE.copyright}</p>
        </div>
      </div>

      {/* Full-width edge-to-edge brand wordmark anchored flush at bottom (0px) */}
      <div className="relative z-10 w-full leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1200 175"
          className="block h-auto w-full select-none"
          preserveAspectRatio="xMidYMax meet"
        >
          <text
            x="600"
            y="168"
            textAnchor="middle"
            textLength="1188"
            lengthAdjust="spacingAndGlyphs"
            fill="#f8f3dd"
            style={{
              fontFamily: "var(--font-serif)",
              fontWeight: 700,
              fontSize: "212px",
              letterSpacing: "-0.02em",
            }}
          >
            ARISA NUTRITION
          </text>
        </svg>
      </div>
    </footer>
  );
}
