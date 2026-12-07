import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { LegalDocumentView } from "@/components/legal/legal-document-view";
import type { Locale } from "@/i18n/config";
import { buildLegalMetadata } from "@/lib/legal/metadata";
import type { LegalSlug } from "@/lib/legal/routes";
import { isSupportedLocale } from "@/lib/seo/site";

export function createLegalMetadata(slug: LegalSlug) {
  return async function generateMetadata({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }): Promise<Metadata> {
    const { locale: rawLocale } = await params;
    const locale: Locale = isSupportedLocale(rawLocale) ? rawLocale : "en";
    return buildLegalMetadata(slug, locale);
  };
}

export function createLegalPage(slug: LegalSlug) {
  return async function LegalPage({
    params,
  }: {
    params: Promise<{ locale: string }>;
  }) {
    const { locale } = await params;
    if (!isSupportedLocale(locale)) {
      notFound();
    }
    setRequestLocale(locale);
    return <LegalDocumentView locale={locale} slug={slug} />;
  };
}

export function createCanonicalLegalMetadata(slug: LegalSlug): Metadata {
  return buildLegalMetadata(slug, "en");
}

export function CanonicalLegalPage({ slug }: { slug: LegalSlug }) {
  return <LegalDocumentView locale="en" slug={slug} />;
}
