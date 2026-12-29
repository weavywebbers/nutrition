"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Clock, Lock, Mail, X } from "lucide-react";
import { SITE } from "@/lib/site-data";
import { BookingForm } from "./BookingForm";

interface OpenOptions {
  program?: string;
  goal?: string;
}

export function BookingOverlayProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [openOptions, setOpenOptions] = useState<OpenOptions>({});
  const [isOpen, setIsOpen] = useState(false);

  const openOverlay = useCallback((opts: OpenOptions = {}) => {
    setOpenOptions(opts);
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
      setIsOpen(true);
    }
  }, []);

  const closeOverlay = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  }, []);

  // Sync React state on native close (Esc, back gesture, form button)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setIsOpen(false);
    };

    dialog.addEventListener("close", handleClose);

    // Progressive enhancement light-dismiss fallback where closedBy is unsupported (Safari)
    let cleanupFallback = () => {};
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e) && dialog.open) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onDown);
      dialog.addEventListener("pointerup", onUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onDown);
        dialog.removeEventListener("pointerup", onUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback();
    };
  }, []);

  // Intercept any normal left-click on links targeting /book across the entire site
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;
      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;

      // Match /book and /book?... relative links only
      if (rawHref === "/book" || rawHref.startsWith("/book?")) {
        e.preventDefault();
        const url = new URL(rawHref, window.location.origin);
        openOverlay({
          program: url.searchParams.get("program") || undefined,
          goal: url.searchParams.get("goal") || undefined,
        });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [openOverlay]);

  return (
    <>
      {children}

      <dialog
        ref={dialogRef}
        id="booking-overlay-dialog"
        aria-labelledby="booking-overlay-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="booking-dialog m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-[980px] overflow-hidden rounded-[26px] bg-canvas p-0 text-ink shadow-[0_32px_90px_rgba(14,13,11,0.28)]"
      >
        <div className="grid max-h-[92dvh] overflow-y-auto md:grid-cols-12">
          {/* Left editorial split pane (deep olive) */}
          <aside className="flex flex-col justify-between bg-olive p-6 text-canvas sm:p-8 md:col-span-5 md:p-9">
            <div>
              <p className="font-label-mono text-[10px] uppercase tracking-[0.14em] text-surface-warm/80">
                Arisa Nutrition · Private Intake
              </p>
              <h1
                id="booking-overlay-title"
                className="mt-3 font-editorial text-[2.4rem] uppercase leading-[0.92] text-canvas sm:text-[3rem]"
              >
                Let’s plan your first call
              </h1>
              <p className="mt-4 text-sm leading-relaxed text-canvas/85">
                Share your goal, preferred program, and a good time window. Pricing and open
                video-call slots come back privately by email.
              </p>
            </div>

            <div className="mt-8 space-y-5">
              <ul className="space-y-3 text-xs text-canvas/80">
                <li className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                  <span>Detailed health notes stay locked until email verification.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                  <span>Typical reply within 1–2 business days.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-terracotta" aria-hidden="true" />
                  <a
                    href={`mailto:${SITE.practitioner.email}`}
                    className="underline decoration-canvas/35 underline-offset-2 hover:text-canvas"
                  >
                    {SITE.practitioner.email}
                  </a>
                </li>
              </ul>

              <div className="flex items-center gap-3 pt-2">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full bg-olive-mid">
                  <Image
                    src={SITE.practitioner.portrait}
                    alt={SITE.practitioner.name}
                    fill
                    sizes="48px"
                    className="editorial-photo object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-canvas">{SITE.practitioner.name}</p>
                  <p className="text-xs text-canvas/70">
                    {SITE.practitioner.role} · {SITE.practitioner.experience}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Right form pane (butter-cream) */}
          <div className="relative bg-canvas p-6 sm:p-8 md:col-span-7 md:p-9">
            <button
              type="button"
              onClick={closeOverlay}
              aria-label="Close booking form"
              className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-warm text-ink transition-colors hover:bg-terracotta hover:text-canvas"
            >
              <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <div className="pr-10">
              <p className="font-editorial text-2xl uppercase leading-none text-ink">
                Request pricing &amp; availability
              </p>
              <p className="mt-1.5 text-xs text-ink-subtle">
                No WhatsApp spam. Every new consultation begins here.
              </p>
            </div>

            <div className="mt-6">
              {isOpen ? (
                <Suspense
                  fallback={
                    <p className="py-6 text-sm text-ink-muted">Loading consultation form...</p>
                  }
                >
                  <BookingForm
                    compact
                    initialProgramProp={openOptions.program}
                    initialGoalProp={openOptions.goal}
                  />
                </Suspense>
              ) : null}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
