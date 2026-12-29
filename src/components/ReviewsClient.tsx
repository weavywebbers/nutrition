"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ImagePlus } from "lucide-react";
import { PROGRAMS, SERVICES, type ClientStory } from "@/lib/site-data";

const EDGE_BASE = process.env.NEXT_PUBLIC_EDGE_FUNCTION_BASE_URL || "";

export function ReviewsClient({ stories }: { stories: ClientStory[] }) {
  const [activeSlug, setActiveSlug] = useState<string>("all");

  // Submission state
  const [clientName, setClientName] = useState("");
  const [city, setCity] = useState("");
  const [specialtySlug, setSpecialtySlug] = useState(SERVICES[0].slug);
  const [program, setProgram] = useState(PROGRAMS[1].name);
  const [quote, setQuote] = useState("");
  const [consent, setConsent] = useState(false);
  const [imageData, setImageData] = useState<{ name: string; base64: string; type: string } | null>(
    null
  );
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle"
  );
  const [submitMessage, setSubmitMessage] = useState("");

  const availableSpecialties = useMemo(() => {
    const slugs = new Set(stories.map((s) => s.specialtySlug));
    return SERVICES.filter((s) => slugs.has(s.slug));
  }, [stories]);

  const filteredStories = useMemo(() => {
    if (activeSlug === "all") return stories;
    return stories.filter((s) => s.specialtySlug === activeSlug);
  }, [activeSlug, stories]);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setImageData(null);
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setSubmitStatus("error");
      setSubmitMessage("Optional image must be smaller than 2 MB.");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === "string" ? reader.result : "";
      const base64 = result.split(",")[1] || "";
      setImageData({ name: file.name, base64, type: file.type });
    };
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitMessage("");

    if (!consent) {
      setSubmitStatus("error");
      setSubmitMessage("Please confirm publication consent before submitting.");
      return;
    }

    setSubmitStatus("submitting");
    const specialtyTitle =
      SERVICES.find((s) => s.slug === specialtySlug)?.title || "Nutrition Care";

    try {
      if (!EDGE_BASE) {
        setSubmitStatus("done");
        setSubmitMessage(
          "Preview mode: review captured cleanly. Connect NEXT_PUBLIC_EDGE_FUNCTION_BASE_URL to commit submissions directly to content/reviews/pending/ via GitHub."
        );
        return;
      }

      const res = await fetch(`${EDGE_BASE}/submit-review`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName: clientName.trim(),
          city: city.trim(),
          specialty: specialtyTitle,
          specialtySlug,
          program,
          quote: quote.trim(),
          consent: true,
          image: imageData,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setSubmitStatus("error");
        setSubmitMessage(data.error || "Unable to submit review right now.");
        return;
      }

      setSubmitStatus("done");
      setSubmitMessage(
        "Thank you for sharing your experience. Your note has been placed in the moderation queue for Dt. Aadiba to review before publishing."
      );
      setClientName("");
      setCity("");
      setQuote("");
      setConsent(false);
      setImageData(null);
    } catch {
      setSubmitStatus("error");
      setSubmitMessage("Network error while submitting your story. Please try again.");
    }
  }

  return (
    <div className="space-y-16">
      {/* Filter chips */}
      <div>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter client stories by specialty"
        >
          <button
            type="button"
            onClick={() => setActiveSlug("all")}
            aria-pressed={activeSlug === "all"}
            className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              activeSlug === "all"
                ? "border-sage bg-sage text-white"
                : "border-border-hairline bg-surface text-ink-muted hover:text-ink"
            }`}
          >
            All specialties ({stories.length})
          </button>
          {availableSpecialties.map((service) => (
            <button
              key={service.slug}
              type="button"
              onClick={() => setActiveSlug(service.slug)}
              aria-pressed={activeSlug === service.slug}
              className={`min-h-[40px] rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
                activeSlug === service.slug
                  ? "border-sage bg-sage text-white"
                  : "border-border-hairline bg-surface text-ink-muted hover:text-ink"
              }`}
            >
              {service.title}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredStories.map((story) => (
            <blockquote
              key={story.id}
              className="flex flex-col justify-between rounded-2xl border border-border-hairline bg-surface p-6"
            >
              <div>
                <Link
                  href={`/services/${story.specialtySlug}`}
                  className="inline-block rounded-full bg-terracotta-soft px-3 py-1 text-[11px] font-medium text-[#8E543B]"
                >
                  {story.specialty}
                </Link>
                <p className="mt-4 font-editorial text-[1.1rem] leading-relaxed text-ink">
                  “{story.quote}”
                </p>
              </div>
              <footer className="mt-6 border-t border-border-hairline pt-4">
                <p className="text-sm font-medium text-ink">{story.clientName}</p>
                <p className="text-xs text-ink-subtle">
                  {story.city} · {story.program}
                </p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>

      {/* First-party moderated submission form */}
      <section
        id="share-story"
        className="rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-terracotta">
          Worked with Arisa Nutrition?
        </p>
        <h2 className="mt-2 font-editorial text-2xl font-medium text-ink sm:text-3xl">
          Share your experience
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Submitted stories enter a moderated pending queue before appearing publicly—no fake
          anonymous dumps or third-party scraping.
        </p>

        {submitStatus === "done" ? (
          <div className="mt-6 flex items-start gap-3 rounded-xl bg-sage-soft p-5 text-sm text-sage">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>{submitMessage}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="review-name" className="block text-sm font-medium text-ink">
                Name or initials
              </label>
              <input
                id="review-name"
                type="text"
                required
                maxLength={60}
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g., Ananya R."
                className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-4 text-sm text-ink"
              />
            </div>

            <div>
              <label htmlFor="review-city" className="block text-sm font-medium text-ink">
                City
              </label>
              <input
                id="review-city"
                type="text"
                required
                maxLength={50}
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="e.g., Hyderabad"
                className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-4 text-sm text-ink"
              />
            </div>

            <div>
              <label htmlFor="review-specialty" className="block text-sm font-medium text-ink">
                Specialty focus
              </label>
              <select
                id="review-specialty"
                value={specialtySlug}
                onChange={(e) => setSpecialtySlug(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink"
              >
                {SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="review-program" className="block text-sm font-medium text-ink">
                Program completed
              </label>
              <select
                id="review-program"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink"
              >
                {PROGRAMS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="review-quote" className="block text-sm font-medium text-ink">
                Your experience
              </label>
              <textarea
                id="review-quote"
                required
                minLength={20}
                maxLength={600}
                rows={4}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="Share what changed in your routine, meals, or energy..."
                className="mt-1.5 w-full rounded-lg border border-border-strong bg-canvas px-4 py-3 text-sm text-ink"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="review-image"
                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-dashed border-border-strong bg-canvas px-4 py-3 text-sm text-ink-muted hover:text-ink"
              >
                <ImagePlus className="h-4 w-4 text-sage" aria-hidden="true" />
                <span>
                  {imageData ? `Attached: ${imageData.name}` : "Optional screenshot or meal photo (max 2 MB)"}
                </span>
              </label>
              <input
                id="review-image"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-start gap-3 text-sm text-ink-muted">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-1 h-4 w-4 rounded border-border-strong accent-sage"
                />
                <span>
                  I consent to Arisa Nutrition displaying my name/initials, city, program, and
                  submitted note on this website after moderation.
                </span>
              </label>
            </div>

            {submitStatus === "error" && submitMessage ? (
              <p
                role="alert"
                className="sm:col-span-2 rounded-lg border border-terracotta/40 bg-terracotta-soft px-4 py-3 text-sm text-[#7A3F29]"
              >
                {submitMessage}
              </p>
            ) : null}

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={submitStatus === "submitting"}
                className="editorial-btn inline-flex min-h-[48px] items-center justify-center rounded-full bg-sage px-7 py-3 text-sm font-medium text-white hover:bg-sage-hover disabled:opacity-60"
              >
                {submitStatus === "submitting" ? "Submitting..." : "Submit for review"}
              </button>
            </div>
          </form>
        )}
      </section>
    </div>
  );
}
