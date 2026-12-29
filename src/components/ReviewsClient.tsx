"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck,
  Check,
  CheckCircle2,
  Heart,
  ImagePlus,
  Link2,
  PenLine,
  Share2,
} from "lucide-react";
import {
  FEED_POSTS,
  PROGRAMS,
  SERVICES,
  SITE,
  type ClientStory,
  type StoryFeedPost,
} from "@/lib/site-data";

const EDGE_BASE = process.env.NEXT_PUBLIC_EDGE_FUNCTION_BASE_URL || "";
const LIKES_STORAGE_KEY = "arisa_story_likes_v1";

function formatShortDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export function ReviewsClient({ stories }: { stories: ClientStory[] }) {
  const [activeSlug, setActiveSlug] = useState<string>("all");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [composerOpen, setComposerOpen] = useState(false);

  // Submission state (moderated GitHub pending/ queue)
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

  // Load saved likes & highlight direct permalink (#post-<id>)
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(LIKES_STORAGE_KEY);
      if (saved) setLikedIds(JSON.parse(saved) as Record<string, boolean>);
    } catch {
      // ignore storage errors
    }

    const hash = window.location.hash.replace(/^#/, "");
    if (hash.startsWith("post-")) {
      setHighlightedId(hash);
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }
  }, []);

  // Merge practitioner X-style notes + approved client stories chronologically
  const allPosts = useMemo<StoryFeedPost[]>(() => {
    const clientPosts: StoryFeedPost[] = stories.map((story, idx) => ({
      id: story.id,
      authorType: "client",
      authorName: story.clientName,
      handle: story.city.toLowerCase().replace(/\s+/g, ""),
      date: story.date,
      specialty: story.specialty,
      specialtySlug: story.specialtySlug,
      body: story.quote,
      program: story.program,
      likes: 18 + (idx % 5) * 7,
      mediaUrl: story.imageUrl,
      mediaAlt: story.imageUrl ? `Shared by ${story.clientName}` : undefined,
    }));

    return [...FEED_POSTS, ...clientPosts].sort((a, b) =>
      b.date.localeCompare(a.date)
    );
  }, [stories]);

  const availableSpecialties = useMemo(() => {
    const slugs = new Set(allPosts.map((p) => p.specialtySlug));
    return SERVICES.filter((s) => slugs.has(s.slug));
  }, [allPosts]);

  const filteredPosts = useMemo(() => {
    if (activeSlug === "all") return allPosts;
    return allPosts.filter((p) => p.specialtySlug === activeSlug);
  }, [activeSlug, allPosts]);

  function toggleLike(postId: string) {
    setLikedIds((prev) => {
      const next = { ...prev, [postId]: !prev[postId] };
      try {
        window.localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }

  async function handleSharePermalink(post: StoryFeedPost) {
    const url = `${window.location.origin}/reviews#post-${post.id}`;
    setHighlightedId(`post-${post.id}`);

    // Prefer native share sheet on mobile iOS when available
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${post.authorName} — Arisa Nutrition`,
          text: post.body.slice(0, 120),
          url,
        });
        return;
      } catch {
        // user cancelled or unavailable — fall back to clipboard copy
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(post.id);
      setTimeout(() => setCopiedId((curr) => (curr === post.id ? null : curr)), 2200);
    } catch {
      window.prompt("Copy this permalink:", url);
    }
  }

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
          "Preview mode: story queued locally. Connect NEXT_PUBLIC_EDGE_FUNCTION_BASE_URL to commit submissions directly to content/reviews/pending/ via GitHub."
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
        setSubmitMessage(data.error || "Unable to submit story right now.");
        return;
      }

      setSubmitStatus("done");
      setSubmitMessage(
        "Thank you for sharing. Your post is in the moderation queue for Dt. Aadiba to approve."
      );
      setClientName("");
      setCity("");
      setQuote("");
      setConsent(false);
      setImageData(null);
    } catch {
      setSubmitStatus("error");
      setSubmitMessage("Network error while submitting. Please try again.");
    }
  }

  return (
    <div className="mx-auto max-w-[660px]">
      {/* X-style profile header card */}
      <div className="overflow-hidden rounded-[24px] bg-surface-warm">
        <div className="relative h-28 bg-olive sm:h-36">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(218,119,86,0.35),transparent_55%)]"
          />
        </div>

        <div className="px-5 pb-6 sm:px-7">
          <div className="-mt-12 flex items-end justify-between gap-4 sm:-mt-14">
            <div className="relative h-24 w-24 overflow-hidden rounded-full border-4 border-surface-warm bg-canvas sm:h-28 sm:w-28">
              <Image
                src="/images/illustrations/aadiba-avatar.jpg"
                alt="Illustrated portrait avatar of Dt. Aadiba Azeemuddin"
                fill
                priority
                sizes="112px"
                className="object-cover object-center"
              />
            </div>

            <button
              type="button"
              onClick={() => setComposerOpen((prev) => !prev)}
              className="editorial-btn inline-flex min-h-[40px] items-center gap-2 rounded-full bg-olive px-5 py-2 text-xs font-medium text-canvas hover:bg-terracotta"
            >
              <PenLine className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{composerOpen ? "Close composer" : "Share a story"}</span>
            </button>
          </div>

          <div className="mt-4">
            <h1 className="flex items-center gap-1.5 font-editorial text-3xl uppercase leading-none text-ink">
              <span>{SITE.practitioner.name}</span>
              <BadgeCheck className="h-5 w-5 text-terracotta" aria-hidden="true" />
            </h1>
            <p className="font-label-mono mt-1 text-xs text-ink-subtle">
              {SITE.practitioner.instagramHandle} · Arisa Nutrition
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              Short notes on Indian meals, PCOS, blood sugar, thyroid care, and verified client
              experiences. Likes and direct permalink sharing are open—no comments to keep the
              feed calm and spam-free.
            </p>

            <div className="font-label-mono mt-4 flex flex-wrap gap-5 text-[11px] text-ink-subtle">
              <span>
                <strong className="font-medium text-ink">{allPosts.length}</strong> posts
              </span>
              <span>
                <strong className="font-medium text-ink">{stories.length}</strong> client notes
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Collapsible X-style composer for moderated client submissions */}
      {composerOpen ? (
        <section
          aria-label="Share your story"
          className="mt-5 rounded-[24px] bg-surface p-5 sm:p-6"
        >
          <p className="font-editorial text-xl uppercase text-ink">Post your experience</p>
          <p className="mt-1 text-xs text-ink-subtle">
            Submitted stories go to a moderated queue before appearing in the feed.
          </p>

          {submitStatus === "done" ? (
            <div className="mt-4 flex items-start gap-3 rounded-xl bg-surface-warm p-4 text-sm text-olive">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
              <p>{submitMessage}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-4">
              <textarea
                id="story-quote"
                required
                minLength={20}
                maxLength={600}
                rows={3}
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                placeholder="What changed in your meals, routine, or energy?"
                className="w-full rounded-xl bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-subtle"
              />

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  maxLength={60}
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Your name or initials"
                  className="min-h-[44px] w-full rounded-xl bg-canvas px-3.5 text-sm text-ink"
                />
                <input
                  type="text"
                  required
                  maxLength={50}
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="min-h-[44px] w-full rounded-xl bg-canvas px-3.5 text-sm text-ink"
                />
                <select
                  aria-label="Specialty focus"
                  value={specialtySlug}
                  onChange={(e) => setSpecialtySlug(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl bg-canvas px-3.5 text-sm text-ink"
                >
                  {SERVICES.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Program completed"
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="min-h-[44px] w-full rounded-xl bg-canvas px-3.5 text-sm text-ink"
                >
                  {PROGRAMS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-surface-warm px-4 py-2 text-xs font-medium text-ink">
                  <ImagePlus className="h-3.5 w-3.5 text-olive" aria-hidden="true" />
                  <span>{imageData ? imageData.name : "Optional image (max 2 MB)"}</span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                <button
                  type="submit"
                  disabled={submitStatus === "submitting"}
                  className="editorial-btn inline-flex min-h-[40px] items-center rounded-full bg-terracotta px-6 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-canvas hover:opacity-90 disabled:opacity-60"
                >
                  {submitStatus === "submitting" ? "Posting..." : "Submit post"}
                </button>
              </div>

              <label className="flex items-start gap-2.5 text-xs text-ink-muted">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  required
                  className="mt-0.5 h-4 w-4 accent-olive"
                />
                <span>
                  I consent to Arisa Nutrition displaying my name/initials, city, and note on
                  this feed after moderation.
                </span>
              </label>

              {submitStatus === "error" && submitMessage ? (
                <p role="alert" className="text-xs font-medium text-[#93000a]">
                  {submitMessage}
                </p>
              ) : null}
            </form>
          )}
        </section>
      ) : null}

      {/* X-style specialty filter pills */}
      <div
        className="mt-6 flex gap-2 overflow-x-auto pb-2"
        role="group"
        aria-label="Filter feed by specialty"
      >
        <button
          type="button"
          onClick={() => setActiveSlug("all")}
          aria-pressed={activeSlug === "all"}
          className={`shrink-0 min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
            activeSlug === "all"
              ? "bg-olive text-canvas"
              : "bg-surface-warm text-ink-muted hover:text-ink"
          }`}
        >
          All posts
        </button>
        {availableSpecialties.map((service) => (
          <button
            key={service.slug}
            type="button"
            onClick={() => setActiveSlug(service.slug)}
            aria-pressed={activeSlug === service.slug}
            className={`shrink-0 min-h-[38px] rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              activeSlug === service.slug
                ? "bg-olive text-canvas"
                : "bg-surface-warm text-ink-muted hover:text-ink"
            }`}
          >
            {service.title}
          </button>
        ))}
      </div>

      {/* Single-column X-style feed (likes + permalink share, NO comments) */}
      <div className="mt-4 space-y-4">
        {filteredPosts.map((post) => {
          const isLiked = Boolean(likedIds[post.id]);
          const likeCount = post.likes + (isLiked ? 1 : 0);
          const isHighlighted = highlightedId === `post-${post.id}`;
          const isCopied = copiedId === post.id;

          return (
            <article
              key={post.id}
              id={`post-${post.id}`}
              className={`rounded-[22px] p-5 transition-colors duration-300 sm:p-6 ${
                isHighlighted ? "bg-[#f0e2c6] ring-2 ring-terracotta/50" : "bg-surface"
              }`}
            >
              <div className="flex gap-3.5">
                {/* Avatar */}
                {post.authorType === "practitioner" ? (
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-surface-warm">
                    <Image
                      src="/images/illustrations/aadiba-avatar.jpg"
                      alt="Dt. Aadiba Azeemuddin"
                      fill
                      sizes="44px"
                      className="object-cover object-center"
                    />
                  </div>
                ) : (
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-olive font-editorial text-lg uppercase text-canvas">
                    {post.authorName.charAt(0)}
                  </div>
                )}

                {/* Post content */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="font-semibold text-ink">{post.authorName}</span>
                    {post.verified ? (
                      <BadgeCheck
                        className="h-4 w-4 shrink-0 self-center text-terracotta"
                        aria-label="Verified practitioner"
                      />
                    ) : null}
                    <span className="font-label-mono text-xs text-ink-subtle">
                      @{post.handle.replace(/^@/, "")}
                    </span>
                    <span className="text-xs text-ink-subtle">·</span>
                    <a
                      href={`#post-${post.id}`}
                      onClick={() => setHighlightedId(`post-${post.id}`)}
                      className="font-label-mono text-[11px] text-ink-subtle hover:underline"
                    >
                      {formatShortDate(post.date)}
                    </a>
                  </div>

                  <p className="mt-2 whitespace-pre-line text-[0.98rem] leading-relaxed text-ink">
                    {post.body}
                  </p>

                  {post.mediaUrl ? (
                    <div className="relative mt-3.5 aspect-[4/3] overflow-hidden rounded-2xl bg-canvas">
                      <Image
                        src={post.mediaUrl}
                        alt={post.mediaAlt || post.specialty}
                        fill
                        sizes="(max-width: 768px) 84vw, 540px"
                        className="object-cover object-center"
                      />
                    </div>
                  ) : null}

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <Link
                      href={`/services/${post.specialtySlug}`}
                      className="rounded-full bg-surface-warm px-3 py-1 text-[11px] font-medium text-olive hover:bg-olive hover:text-canvas transition-colors"
                    >
                      {post.specialty}
                    </Link>
                    {post.program ? (
                      <span className="text-[11px] text-ink-subtle">{post.program}</span>
                    ) : null}
                  </div>

                  {/* Action row: Like count + Share Permalink ONLY (no commenting) */}
                  <div className="mt-4 flex items-center gap-6">
                    <button
                      type="button"
                      onClick={() => toggleLike(post.id)}
                      aria-pressed={isLiked}
                      aria-label={isLiked ? "Unlike post" : "Like post"}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                        isLiked
                          ? "bg-terracotta-soft text-terracotta"
                          : "text-ink-subtle hover:bg-surface-warm hover:text-ink"
                      }`}
                    >
                      <Heart
                        className={`h-4 w-4 ${isLiked ? "fill-terracotta text-terracotta" : ""}`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="font-editorial-num">{likeCount}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleSharePermalink(post)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-ink-subtle transition-colors hover:bg-surface-warm hover:text-ink"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-4 w-4 text-olive" aria-hidden="true" />
                          <span className="text-olive">Link copied</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                          <span>Share</span>
                        </>
                      )}
                    </button>

                    <a
                      href={`#post-${post.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        handleSharePermalink(post);
                      }}
                      className="ml-auto inline-flex items-center gap-1 text-[11px] text-ink-subtle hover:text-ink"
                      aria-label="Copy permalink"
                    >
                      <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Permalink</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
