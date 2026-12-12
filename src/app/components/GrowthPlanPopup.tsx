"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEYS = {
  count: "adwogi-growth-popup-auto-count",
  closedAt: "adwogi-growth-popup-last-closed",
  submitted: "adwogi-growth-popup-submitted",
};

const Icon = ({ children, className = "" }: { children: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`} aria-hidden="true">{children}</span>
);

const readCount = () => {
  try {
    return Number(window.localStorage.getItem(STORAGE_KEYS.count) || "0");
  } catch {
    return 0;
  }
};

const writeCount = (count: number) => {
  try {
    window.localStorage.setItem(STORAGE_KEYS.count, String(count));
  } catch {
    // The popup still works when storage is unavailable.
  }
};

const isSubmitted = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEYS.submitted) === "true";
  } catch {
    return false;
  }
};

export default function GrowthPlanPopup() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const autoTimer = useRef<number | null>(null);
  const openKind = useRef<"automatic" | "manual" | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const openAutomatically = useCallback(() => {
    if (isSubmitted()) return;
    if (openKind.current !== null) return;

    const count = readCount();
    if (count >= 2) return;

    openKind.current = "automatic";
    setOpen(true);
    writeCount(count + 1);
  }, []);

  const openManually = useCallback(() => {
    if (autoTimer.current !== null) {
      window.clearTimeout(autoTimer.current);
      autoTimer.current = null;
    }
    openKind.current = "manual";
    setOpen(true);
  }, []);

  const closePopup = useCallback(() => {
    setOpen(false);
    const kind = openKind.current;
    openKind.current = null;

    if (!isSubmitted()) {
      const count = readCount();
      if ((kind === "automatic" || kind === "manual") && count === 1) {
        if (kind === "automatic") {
          try {
            window.localStorage.setItem(STORAGE_KEYS.closedAt, String(Date.now()));
          } catch {
            // The popup remains usable when storage is unavailable.
          }
        }

        const closedAt = kind === "automatic"
          ? Date.now()
          : Number(window.localStorage.getItem(STORAGE_KEYS.closedAt) || "0");
        const remaining = closedAt
          ? Math.max(0, closedAt + 60000 - Date.now())
          : 0;

        if (autoTimer.current !== null) window.clearTimeout(autoTimer.current);
        if (remaining === 0 && closedAt === 0) {
          // Manual opening before the first automatic display does not start
          // the automatic cooldown.
          return;
        }
        autoTimer.current = window.setTimeout(openAutomatically, remaining);
      }
    }
  }, [openAutomatically]);

  useEffect(() => {
    if (isSubmitted()) return;

    const count = readCount();
    if (count === 0) {
      if (autoTimer.current !== null) window.clearTimeout(autoTimer.current);
      autoTimer.current = window.setTimeout(openAutomatically, 4000);
    } else if (count === 1) {
      try {
        const closedAt = Number(window.localStorage.getItem(STORAGE_KEYS.closedAt) || "0");
        if (closedAt) {
          const remaining = Math.max(0, closedAt + 60000 - Date.now());
          if (autoTimer.current !== null) window.clearTimeout(autoTimer.current);
          autoTimer.current = window.setTimeout(openAutomatically, remaining);
        }
      } catch {
        // No-op: the browser may block localStorage.
      }
    }

    const onOpen = () => openManually();
    window.addEventListener("open-growth-plan", onOpen);

    return () => {
      window.removeEventListener("open-growth-plan", onOpen);
      if (autoTimer.current !== null) window.clearTimeout(autoTimer.current);
      autoTimer.current = null;
    };
  }, [openAutomatically, openManually]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.requestAnimationFrame(() => closeButtonRef.current?.focus());

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closePopup();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closePopup]);

  const submitGrowth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const url = String(formData.get("website") || "").trim();
    if (!url) return;

    setSubmitting(true);
    setStatus("Sending your free growth plan request…");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Website Growth Plan Visitor",
          email: "growth-plan@website-visitor.local",
          phone: "",
          service: "Free Growth Plan",
          message: "Please review this website.",
          url,
        }),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok) throw new Error(result?.error || "Unable to send your request.");

      form.reset();
      try {
        window.localStorage.setItem(STORAGE_KEYS.submitted, "true");
        window.localStorage.setItem(STORAGE_KEYS.count, "2");
      } catch {
        // Permanent suppression may fall back to this mounted component session.
      }
      if (autoTimer.current !== null) window.clearTimeout(autoTimer.current);
      autoTimer.current = null;
      setStatus(`Thanks — we’ve received your website for review: ${url}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Unable to send your request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <div className="growth-plan-float fixed z-40 flex flex-col items-end">
        <button
          type="button"
          onClick={openManually}
          className="inline-flex items-center gap-gutter-sm rounded-full border border-navy/10 bg-accent px-gutter-lg py-gutter-md text-on-accent shadow-lg font-label text-label-lg hover:bg-navy hover:text-on-navy transition-colors duration-150"
          aria-haspopup="dialog"
        >
          <Icon className="text-title-md">trending_up</Icon>
          <span>Get Your Free Growth Plan</span>
        </button>
      </div>

      <a
        href="https://wa.me/971500000000"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with AdWogi on WhatsApp"
        className="whatsapp-float fixed z-40 inline-flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-success text-white shadow-lg hover:bg-navy transition-colors duration-150"
      >
        <Icon className="text-[28px]">chat</Icon>
      </a>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="growth-plan-title"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) closePopup();
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-navy/70 px-gutter-md py-gutter-md backdrop-blur-sm"
          style={{
            height: "100dvh",
            paddingTop: "max(16px, env(safe-area-inset-top))",
            paddingRight: "max(16px, env(safe-area-inset-right))",
            paddingBottom: "max(16px, env(safe-area-inset-bottom))",
            paddingLeft: "max(16px, env(safe-area-inset-left))",
          }}
        >
          <div className="w-full max-w-2xl max-h-[calc(100dvh-32px)] overflow-y-auto overflow-x-hidden rounded-lg border border-outline-variant bg-surface-container-lowest shadow-xl">
            <div className="sticky top-0 z-10 flex items-start justify-between gap-gutter-md bg-navy px-gutter-lg py-gutter-lg text-on-navy">
              <div className="flex flex-col gap-gutter-xs">
                <div className="inline-flex items-center gap-gutter-sm">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  <span className="font-mono text-mono-xs uppercase text-accent">Free Growth Plan • Dubai &amp; Global</span>
                </div>
                <h2 id="growth-plan-title" className="font-headline text-headline-md text-on-navy">Get Your Free Growth Plan</h2>
                <p className="font-body text-body-md text-on-navy-variant">Share your website to start, or connect directly with our team.</p>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close modal"
                onClick={closePopup}
                className="sticky top-0 z-20 flex h-11 w-11 shrink-0 touch-manipulation items-center justify-center rounded-full border border-on-navy/20 text-on-navy hover:border-accent hover:bg-accent hover:text-on-accent transition-colors duration-150"
              >
                <Icon className="text-title-md">close</Icon>
              </button>
            </div>

            <div className="flex flex-col gap-gutter-lg bg-surface p-gutter-lg">
              <section className="flex flex-col gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-xs uppercase text-on-surface-variant">01 / Have a website?</span>
                  <span className="rounded-full bg-accent px-gutter-sm py-gutter-xs font-mono text-mono-xs uppercase text-on-accent">Free Audit</span>
                </div>
                <h3 className="font-title text-title-lg text-on-surface">Give us the URL—we’ll start from there.</h3>
                <form onSubmit={submitGrowth} className="flex flex-col gap-gutter-sm pt-gutter-xs sm:flex-row">
                  <label className="sr-only" htmlFor="growth-website-url">Website URL</label>
                  <div className="relative flex-1">
                    <Icon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-title-md text-on-surface-variant">language</Icon>
                    <input
                      id="growth-website-url"
                      name="website"
                      type="url"
                      required
                      disabled={submitting}
                      placeholder="https://yourcompany.ae"
                      className="w-full rounded-full border border-outline-variant bg-surface py-gutter-sm pl-10 pr-gutter-md text-body-md text-on-surface focus:border-navy focus:outline-none focus:ring-1 focus:ring-navy"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex shrink-0 items-center justify-center gap-gutter-xs rounded-full bg-accent px-gutter-lg py-gutter-sm font-label text-label-lg text-on-accent hover:bg-navy hover:text-on-navy disabled:cursor-not-allowed disabled:opacity-60 transition-colors duration-150"
                  >
                    <span>{submitting ? "Sending…" : "Start Here"}</span>
                    <Icon className="text-title-md">arrow_outward</Icon>
                  </button>
                </form>
                {status && (
                  <p role="status" className="font-body text-body-md text-on-surface">
                    {status}
                  </p>
                )}
              </section>

              <section className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="font-mono text-mono-xs uppercase text-on-surface-variant">02 / Connect with us</span>
                  <span className="font-mono text-mono-xs text-on-surface-variant">Direct Access</span>
                </div>
                <div className="grid grid-cols-1 gap-gutter-md sm:grid-cols-2">
                  {[
                    ["call", "Direct Call", "+971 50 000 0000", "tel:+971500000000"],
                    ["chat", "WhatsApp", "Message on WhatsApp →", "https://wa.me/971500000000"],
                    ["mail", "Email", "connect@adwogi.com →", "mailto:connect@adwogi.com?subject=Free%20Growth%20Plan"],
                    ["calendar_month", "Book a Meeting", "Open Calendar →", "https://cal.com/adwogi/strategy-call"],
                  ].map(([icon, title, action, href]) => (
                    <a
                      key={title}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="group flex flex-col justify-between gap-gutter-sm rounded-md border border-outline-variant bg-surface-container-lowest p-gutter-md hover:border-navy transition-colors duration-150"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-on-accent">
                        <Icon className="text-title-md">{icon}</Icon>
                      </span>
                      <strong className="font-title text-title-md text-on-surface">{title}</strong>
                      <span className="font-mono text-mono-xs text-on-surface-variant">{action}</span>
                    </a>
                  ))}
                </div>
              </section>

              <div className="flex flex-wrap items-center justify-between gap-gutter-sm border-t border-outline-variant pt-gutter-sm font-mono text-mono-xs text-on-surface-variant">
                <span>Sun–Fri • Dubai (GST) &amp; Global Time Zones</span>
                <span>40+ UAE Founders Served</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
