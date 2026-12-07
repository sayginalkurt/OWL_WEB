import type { Locale } from "@/i18n/config";
import type { LegalSlug } from "@/lib/legal/routes";
import { englishLegalDocuments } from "./en";
import { turkishLegalDocuments } from "./tr";
import type { LegalDocument } from "./types";

const documents = {
  en: englishLegalDocuments,
  tr: turkishLegalDocuments,
} as const;

export function getLegalDocument(locale: Locale, slug: LegalSlug): LegalDocument {
  return documents[locale][slug];
}
