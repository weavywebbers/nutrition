"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Lock, MailCheck, ShieldCheck } from "lucide-react";
import { PROGRAMS, SERVICES } from "@/lib/site-data";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: "light" | "dark" | "auto";
          callback: (token: string) => void;
          "expired-callback"?: () => void;
        }
      ) => string;
      reset?: (widgetId?: string) => void;
    };
  }
}

const EDGE_BASE = process.env.NEXT_PUBLIC_EDGE_FUNCTION_BASE_URL || "";
const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "1x00000000000000000000AA";

const DIETARY_STYLES = [
  "Vegetarian",
  "Eggetarian",
  "Non-vegetarian",
  "Jain / No onion-garlic",
  "Vegan / Plant-forward",
];

const TIME_WINDOWS = [
  "Weekday mornings (9 AM – 12 PM IST)",
  "Weekday afternoons (2 PM – 5 PM IST)",
  "Weekday evenings (6 PM – 8 PM IST)",
  "Saturday morning (10 AM – 1 PM IST)",
];

type SubmitState = "idle" | "submitting" | "awaiting_verification" | "verified" | "error";

export function BookingForm({
  initialProgramProp,
  initialGoalProp,
  compact = false,
}: {
  initialProgramProp?: string;
  initialGoalProp?: string;
  compact?: boolean;
}) {
  const searchParams = useSearchParams();
  const initialProgram = initialProgramProp || searchParams.get("program") || "4-week";
  const initialGoal = initialGoalProp || searchParams.get("goal") || "pcos-pcod";

  const [goal, setGoal] = useState(
    SERVICES.some((s) => s.slug === initialGoal) ? initialGoal : "pcos-pcod"
  );
  const [program, setProgram] = useState(
    PROGRAMS.some((p) => p.id === initialProgram) ? initialProgram : "4-week"
  );

  useEffect(() => {
    if (initialGoalProp && SERVICES.some((s) => s.slug === initialGoalProp)) {
      setGoal(initialGoalProp);
    }
  }, [initialGoalProp]);

  useEffect(() => {
    if (initialProgramProp && PROGRAMS.some((p) => p.id === initialProgramProp)) {
      setProgram(initialProgramProp);
    }
  }, [initialProgramProp]);
  const [dietaryStyle, setDietaryStyle] = useState(DIETARY_STYLES[0]);
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");

  // Post-verification gate state
  const [verificationCode, setVerificationCode] = useState("");
  const [intakeRefId, setIntakeRefId] = useState("");
  const [healthNotes, setHealthNotes] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);

  const [state, setState] = useState<SubmitState>("idle");
  const [message, setMessage] = useState("");

  const mountedAtRef = useRef<number>(Date.now());
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);

  useEffect(() => {
    mountedAtRef.current = Date.now();

    if (!EDGE_BASE || !turnstileRef.current) return;

    const mountWidget = () => {
      if (!turnstileRef.current || !window.turnstile || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_SITE_KEY,
        theme: "light",
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      mountWidget();
      return;
    }

    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = mountWidget;
    document.head.appendChild(script);
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    const dwellMs = Date.now() - mountedAtRef.current;
    if (dwellMs < 3000) {
      setState("error");
      setMessage("Please take a moment to review your details before submitting.");
      return;
    }

    setState("submitting");

    const payload = {
      goal,
      program,
      dietaryStyle,
      timeWindow,
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      website: honeypot, // Honeypot field (must stay empty)
      dwellMs,
      turnstileToken: turnstileToken || "dev-local-token",
    };

    try {
      if (!EDGE_BASE) {
        // Local UI preview mode when edge backend env var is not yet configured
        setIntakeRefId(`preview-${Date.now()}`);
        setState("awaiting_verification");
        setMessage(
          "Preview mode: edge backend URL is not configured yet. Connect NEXT_PUBLIC_EDGE_FUNCTION_BASE_URL to enable live Turnstile, MX, and email verification."
        );
        return;
      }

      const res = await fetch(`${EDGE_BASE}/book-intake`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        refId?: string;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setState("error");
        setMessage(
          data.error || "We could not submit your request. Please check your details and try again."
        );
        window.turnstile?.reset?.(widgetIdRef.current ?? undefined);
        return;
      }

      setIntakeRefId(data.refId || "");
      setState("awaiting_verification");
      setMessage(
        data.message ||
          "We sent a 6-digit verification code to your email. Enter it below to confirm your request and unlock private health notes."
      );
    } catch {
      setState("error");
      setMessage("Network error while sending your request. Please try again in a moment.");
    }
  }

  async function handleVerifyEmail(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");

    if (!verificationCode.trim() || verificationCode.trim().length < 4) {
      setMessage("Please enter the verification code from your inbox.");
      return;
    }

    if (!EDGE_BASE) {
      setState("verified");
      setMessage("Email verified (preview mode). Detailed health notes are now unlocked below.");
      return;
    }

    try {
      const res = await fetch(`${EDGE_BASE}/book-intake`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "verify-email",
          refId: intakeRefId,
          email: email.trim().toLowerCase(),
          code: verificationCode.trim(),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        setMessage(data.error || "Invalid or expired verification code.");
        return;
      }
      setState("verified");
      setMessage("Email verified. You may now optionally share private lab or health context.");
    } catch {
      setMessage("Unable to verify code right now. Please try again.");
    }
  }

  async function handleSavePrivateNotes(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!healthNotes.trim()) return;
    if (!EDGE_BASE) {
      setNotesSaved(true);
      return;
    }

    try {
      const res = await fetch(`${EDGE_BASE}/book-intake`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "attach-notes",
          refId: intakeRefId,
          email: email.trim().toLowerCase(),
          code: verificationCode.trim(),
          healthNotes: healthNotes.trim(),
        }),
      });
      if (res.ok) setNotesSaved(true);
    } catch {
      setMessage("Could not save notes right now. You can also bring them to your call.");
    }
  }

  if (state === "awaiting_verification") {
    return (
      <div className="rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <MailCheck className="mt-0.5 h-6 w-6 shrink-0 text-sage" aria-hidden="true" />
          <div>
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Verify your email to continue
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">{message}</p>
          </div>
        </div>

        <form onSubmit={handleVerifyEmail} className="mt-6 space-y-4">
          <div>
            <label htmlFor="verify-code" className="block text-sm font-medium text-ink">
              Verification code
            </label>
            <input
              id="verify-code"
              type="text"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
              value={verificationCode}
              onChange={(e) => setVerificationCode(e.target.value)}
              placeholder="Enter 6-digit code"
              className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-4 text-base text-ink tracking-widest"
            />
          </div>

          <button
            type="submit"
            className="editorial-btn inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-sage px-6 py-3 text-sm font-medium text-white hover:bg-sage-hover"
          >
            Confirm email &amp; unlock health notes
          </button>
        </form>
      </div>
    );
  }

  if (state === "verified") {
    return (
      <div className="rounded-2xl border border-sage/35 bg-surface p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-sage" aria-hidden="true" />
          <div>
            <h2 className="font-editorial text-2xl font-medium text-ink">
              Consultation request confirmed
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Thank you, {fullName}. Dt. Aadiba’s desk will email pricing and available video call
              slots to <span className="font-medium text-ink">{email}</span>.
            </p>
          </div>
        </div>

        <div className="mt-8 border-t border-border-hairline pt-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-sage">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Private post-verification step (optional)</span>
          </div>

          {notesSaved ? (
            <p className="mt-3 rounded-lg bg-sage-soft p-4 text-sm text-sage">
              Your private notes have been attached to your verified request.
            </p>
          ) : (
            <form onSubmit={handleSavePrivateNotes} className="mt-4 space-y-4">
              <label htmlFor="private-notes" className="block text-sm text-ink-muted">
                You may now optionally share recent diagnoses, medications, or lab values (such
                as HbA1c, TSH, vitamin D) ahead of the call.
              </label>
              <textarea
                id="private-notes"
                rows={4}
                maxLength={1200}
                value={healthNotes}
                onChange={(e) => setHealthNotes(e.target.value)}
                placeholder="Recent labs, current medications, or meal routine details..."
                className="w-full rounded-lg border border-border-strong bg-canvas px-4 py-3 text-sm text-ink"
              />
              <button
                type="submit"
                className="editorial-btn inline-flex min-h-[44px] items-center justify-center rounded-full border border-border-strong bg-canvas px-6 py-2.5 text-sm font-medium text-ink hover:bg-surface-warm"
              >
                Save private context
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={
        compact
          ? "bg-canvas p-0"
          : "rounded-2xl border border-border-hairline bg-surface p-6 sm:p-8"
      }
      noValidate={false}
    >
      <div className="flex items-center gap-2 text-xs font-medium text-sage">
        <ShieldCheck className="h-4 w-4" aria-hidden="true" />
        <span>Zero-spam protected intake · No public notes box</span>
      </div>

      {/* Honeypot field for bots — visually hidden, excluded from tab order */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="intake-goal" className="block text-sm font-medium text-ink">
            Primary health goal
          </label>
          <select
            id="intake-goal"
            required
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink"
          >
            {SERVICES.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="intake-program" className="block text-sm font-medium text-ink">
            Program tier
          </label>
          <select
            id="intake-program"
            required
            value={program}
            onChange={(e) => setProgram(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink"
          >
            {PROGRAMS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="intake-diet" className="block text-sm font-medium text-ink">
            Dietary style
          </label>
          <select
            id="intake-diet"
            required
            value={dietaryStyle}
            onChange={(e) => setDietaryStyle(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink"
          >
            {DIETARY_STYLES.map((style) => (
              <option key={style} value={style}>
                {style}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="intake-window" className="block text-sm font-medium text-ink">
            Preferred time window
          </label>
          <select
            id="intake-window"
            required
            value={timeWindow}
            onChange={(e) => setTimeWindow(e.target.value)}
            className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-3.5 text-sm text-ink"
          >
            {TIME_WINDOWS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="my-6 border-t border-border-hairline" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="intake-name" className="block text-sm font-medium text-ink">
            Full name
          </label>
          <input
            id="intake-name"
            type="text"
            autoComplete="name"
            required
            minLength={2}
            maxLength={80}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-4 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="intake-email" className="block text-sm font-medium text-ink">
            Email address
          </label>
          <input
            id="intake-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-4 text-sm text-ink"
          />
        </div>

        <div>
          <label htmlFor="intake-phone" className="block text-sm font-medium text-ink">
            Phone number
          </label>
          <input
            id="intake-phone"
            type="tel"
            autoComplete="tel"
            required
            pattern="[0-9+\-\s()]{10,16}"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="mt-1.5 min-h-[48px] w-full rounded-lg border border-border-strong bg-canvas px-4 text-sm text-ink"
          />
        </div>
      </div>

      {/* Cloudflare Turnstile slot */}
      <div className="mt-6">
        <div ref={turnstileRef} />
        <p className="mt-2 text-xs text-ink-subtle">
          Detailed health notes and lab history stay locked until after your email is verified,
          protecting your privacy and keeping the clinic inbox spam-free.
        </p>
      </div>

      {state === "error" && message ? (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-terracotta/40 bg-terracotta-soft px-4 py-3 text-sm text-[#7A3F29]"
        >
          {message}
        </p>
      ) : null}

      <div className="mt-6">
        <button
          type="submit"
          disabled={state === "submitting"}
          className="editorial-btn flex min-h-[48px] w-full items-center justify-center rounded-full bg-sage px-6 py-3 text-sm font-medium text-white hover:bg-sage-hover disabled:opacity-60"
        >
          {state === "submitting"
            ? "Checking availability..."
            : "Request pricing & availability"}
        </button>
      </div>
    </form>
  );
}
