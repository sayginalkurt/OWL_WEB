"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { Button } from "@/components/ui/button";
import {
  COOKIE_CONSENT_KEY,
  hasAcceptedCookieConsent,
  persistCookieConsent,
} from "@/lib/cookie-consent";
import { legalHref } from "@/lib/legal/routes";
import { getLegalContent } from "./legal-content";

export { COOKIE_CONSENT_KEY };

export function CookieConsentBanner() {
  const locale = useLocale() === "tr" ? "tr" : "en";
  const copy = getLegalContent(locale).cookie;
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- keep hydration-safe gating without changing behavior
    setVisible(!hasAcceptedCookieConsent());
    // eslint-disable-next-line react-hooks/set-state-in-effect -- keep hydration-safe gating without changing behavior
    setReady(true);
  }, []);

  const handleAccept = () => {
    persistCookieConsent();
    setVisible(false);
  };

  if (!ready || !visible) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[60] px-4">
      <div
        className="pointer-events-auto mx-auto max-w-5xl rounded-[1.35rem] border border-border/70 bg-background/92 p-5 shadow-[0_24px_80px_-34px_rgba(3,8,20,0.7)] backdrop-blur-xl"
        data-testid="cookie-consent-banner"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.24em] text-chart-3">
              {copy.badge}
            </p>
            <h2 className="mt-2 text-base font-semibold tracking-tight text-foreground sm:text-lg">
              {copy.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {copy.body}
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <a
                href={legalHref(locale, "privacy-policy")}
                className="rounded-full border border-border/70 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {copy.privacyLabel}
              </a>
              <a
                href={legalHref(locale, "terms-of-service")}
                className="rounded-full border border-border/70 px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {copy.termsLabel}
              </a>
            </div>
          </div>

          <div className="flex justify-start lg:justify-end">
            <Button onClick={handleAccept} className="min-w-40">
              {copy.accept}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
