/**
 * Cookie consent: the visitor's choice from the cookie banner, kept in a
 * first-party cookie for a year. Anything that sets analytics or marketing
 * cookies (for example HubSpot tracking, if it is ever added) must check
 * hasConsent("all") first and listen for CONSENT_EVENT.
 */
export type Consent = "all" | "necessary";

export const CONSENT_COOKIE = "klaveness_consent";
/** Fired on window when the visitor makes or changes a choice. */
export const CONSENT_EVENT = "klaveness:consent";
/** Fired on window to open the banner again (the footer's "Cookie settings"). */
export const CONSENT_OPEN_EVENT = "klaveness:consent-open";

export function readConsent(): Consent | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(all|necessary)`));
  return (match?.[1] as Consent | undefined) ?? null;
}

export function saveConsent(value: Consent) {
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=${60 * 60 * 24 * 365}; Path=/; SameSite=Lax${secure}`;
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: value }));
}

export function hasConsent(value: Consent) {
  return readConsent() === value;
}

export function openConsentBanner() {
  window.dispatchEvent(new Event(CONSENT_OPEN_EVENT));
}
