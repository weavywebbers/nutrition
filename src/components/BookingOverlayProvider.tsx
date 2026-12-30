"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const CAL_URL = "https://cal.com/zerodegreelabs/15min";
const CAL_EMBED_URL = `${CAL_URL}?embed=true&layout=month_view&theme=light`;

export function BookingOverlayProvider({ children }: { children: React.ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openOverlay = useCallback(() => {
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

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setIsOpen(false);
    };

    dialog.addEventListener("close", handleClose);

    // Safari fallback for light-dismiss when closedBy is unsupported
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

  // Intercept normal left-clicks on any /book link sitewide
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

      if (rawHref === "/book" || rawHref.startsWith("/book?")) {
        e.preventDefault();
        openOverlay();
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
        className="booking-dialog m-auto max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-[1040px] overflow-hidden rounded-[26px] bg-canvas p-0 text-ink shadow-[0_32px_90px_rgba(14,13,11,0.28)]"
      >
        <div className="flex max-h-[92dvh] flex-col">
          {/* Compact overlay header */}
          <div className="flex items-center justify-between gap-4 bg-olive px-5 py-4 text-canvas sm:px-7">
            <div>
              <h1
                id="booking-overlay-title"
                className="font-editorial text-2xl uppercase leading-none text-canvas sm:text-[1.85rem]"
              >
                Book a 15-min intro call
              </h1>
              <p className="mt-1 text-xs text-surface-warm/80">
                Choose a slot below via Cal.com · Arisa Nutrition
              </p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={CAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1 rounded-full bg-olive-mid px-3.5 py-2 text-xs font-medium text-canvas hover:bg-terracotta sm:inline-flex"
              >
                Open in new tab
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={closeOverlay}
                aria-label="Close booking dialog"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-surface-warm text-ink transition-colors hover:bg-terracotta hover:text-canvas"
              >
                <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Embedded Cal.com scheduler */}
          <div className="relative h-[74dvh] min-h-[520px] w-full flex-1 bg-canvas">
            {isOpen ? (
              <iframe
                src={CAL_EMBED_URL}
                title="Book a 15-minute call with Arisa Nutrition"
                className="h-full w-full border-0"
                allow="camera; microphone; fullscreen; payment"
              />
            ) : null}
          </div>
        </div>
      </dialog>
    </>
  );
}
