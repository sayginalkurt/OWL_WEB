export const COOKIE_CONSENT_KEY = "owl-cookie-consent";
export const COOKIE_CONSENT_EVENT = "owl-cookie-consent-accepted";

export function hasAcceptedCookieConsent() {
  if (typeof document === "undefined" || typeof window === "undefined") {
    return false;
  }

  const cookieAccepted = document.cookie
    .split(";")
    .some((entry) => entry.trim() === `${COOKIE_CONSENT_KEY}=accepted`);

  return cookieAccepted || window.localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted";
}

export function persistCookieConsent() {
  if (typeof document !== "undefined") {
    document.cookie = `${COOKIE_CONSENT_KEY}=accepted; Path=/; Max-Age=31536000; SameSite=Lax`;
  }

  if (typeof window !== "undefined") {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
  }
}
