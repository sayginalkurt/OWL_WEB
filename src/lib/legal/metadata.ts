import type { Metadata } from "next";
import { getLegalDocument } from "@/content/legal";
import { LEGAL_REVISION } from "@/content/legal/revision";
import type { Locale } from "@/i18n/config";
import type { LegalSlug } from "@/lib/legal/routes";
import { legalHref, legalLanguageAlternates } from "@/lib/legal/routes";
import { toAbsoluteUrl } from "@/lib/seo/site";

function descriptionFor(locale: Locale, slug: LegalSlug): string {
  const document = getLegalDocument(locale, slug);
  return document.intro[0] ?? document.sections[0]?.paragraphs[0] ?? document.title;
}

export function buildLegalMetadata(slug: LegalSlug, locale: Locale): Metadata {
  const document = getLegalDocument(locale, slug);
  const canonicalPath = legalHref(locale, slug);
  const languages = legalLanguageAlternates(slug, toAbsoluteUrl);
  const canonical = toAbsoluteUrl(canonicalPath);
  const description = descriptionFor(locale, slug);

  return {
    title: document.title,
    description,
    alternates: {
      canonical,
      languages,
    },
    robots: {
      index: true,
      follow: true,
    },
    other: {
      "legal:version": LEGAL_REVISION.version,
      "legal:effective-date": LEGAL_REVISION.effectiveDate,
    },
    openGraph: {
      title: document.title,
      description,
      url: canonical,
      siteName: "OWL Intelligence",
      locale: locale === "tr" ? "tr_TR" : "en_GB",
      type: "website",
    },
  };
}
