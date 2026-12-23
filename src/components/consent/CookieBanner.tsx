"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { CONSENT_OPEN_EVENT, readConsent, saveConsent, type Consent } from "@/lib/consent";

/**
 * Cookie banner: shown at the bottom of the screen until the visitor accepts
 * all cookies or keeps only the necessary ones. "Cookie settings" in the
 * footer opens it again.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Read the cookie after hydration so server and client render the same.
    const show = () => setOpen(true);
    if (readConsent() === null) show();
    window.addEventListener(CONSENT_OPEN_EVENT, show);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, show);
  }, []);

  if (!open) return null;

  const choose = (value: Consent) => {
    saveConsent(value);
    setOpen(false);
  };

  return (
    <section
      role="region"
      aria-labelledby="cookie-banner-title"
      className="fixed inset-x-3 bottom-3 z-[60] sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-[30rem]"
    >
      <div className="rounded-media border border-line bg-white p-[clamp(1.25rem,2vw,1.75rem)] shadow-[0_18px_50px_-12px_rgba(0,20,70,0.35)]">
        <h2 id="cookie-banner-title" className="font-serif text-[1.25rem] leading-snug text-copy">
          We use cookies
        </h2>
        <p className="mt-2 text-[0.9375rem] leading-relaxed font-light text-pretty text-ink-soft">
          Necessary cookies keep the website working. With your permission, we also use cookies
          that help us understand how the site is used. You can change your choice at any time
          under Cookie settings at the bottom of every page.
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => choose("all")}
            className="rounded-full bg-navy px-5 py-2.5 text-[0.9375rem] font-semibold text-white transition-colors hover:bg-blue-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => choose("necessary")}
            className="rounded-full border border-navy px-5 py-2.5 text-[0.9375rem] font-semibold text-navy transition-colors hover:bg-mist focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange"
          >
            Necessary only
          </button>
          <Link
            href="/cookie-policy"
            className="ml-1 text-[0.9375rem] text-orange-ink underline decoration-orange/40 underline-offset-4 hover:decoration-orange"
          >
            View cookies
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Footer link that opens the banner again. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => import("@/lib/consent").then((m) => m.openConsentBanner())}
      className={className}
    >
      Cookie settings
    </button>
  );
}
