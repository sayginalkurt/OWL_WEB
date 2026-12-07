"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  COOKIE_CONSENT_EVENT,
  hasAcceptedCookieConsent,
} from "@/lib/cookie-consent";
import { isLegalDocumentPath } from "@/lib/legal/routes";

export function PostHogProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    let cancelled = false;

    async function syncAnalytics() {
      if (isLegalDocumentPath(pathname)) {
        const { analyticsStarted } = await import("@/lib/posthog/client");
        if (!analyticsStarted() || cancelled) return;
        const { default: posthog } = await import("posthog-js");
        if (!cancelled) posthog.opt_out_capturing();
        return;
      }

      if (!hasAcceptedCookieConsent() || cancelled) return;
      const { initPostHog } = await import("@/lib/posthog/client");
      if (!cancelled) initPostHog();
    }

    void syncAnalytics();
    const onConsent = () => {
      void syncAnalytics();
    };
    window.addEventListener(COOKIE_CONSENT_EVENT, onConsent);
    return () => {
      cancelled = true;
      window.removeEventListener(COOKIE_CONSENT_EVENT, onConsent);
    };
  }, [pathname]);

  return <>{children}</>;
}
