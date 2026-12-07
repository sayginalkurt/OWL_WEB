"use client";

import { usePathname } from "next/navigation";
import { CookieConsentBanner } from "./cookie-consent-banner";
import { isLegalDocumentPath } from "@/lib/legal/routes";

export function CookieConsentGate() {
  const pathname = usePathname();
  if (isLegalDocumentPath(pathname)) {
    return null;
  }
  return <CookieConsentBanner />;
}
