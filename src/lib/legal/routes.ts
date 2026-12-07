export const LEGAL_SLUGS = [
  "privacy-policy",
  "terms-of-service",
  "data-deletion",
] as const;

export type LegalSlug = (typeof LEGAL_SLUGS)[number];

export function isLegalSlug(value: string): value is LegalSlug {
  return (LEGAL_SLUGS as readonly string[]).includes(value);
}

function normalizePath(pathname: string): string {
  const withoutHash = pathname.split("#")[0] ?? "/";
  const withoutQuery = withoutHash.split("?")[0] ?? "/";
  if (withoutQuery.length > 1 && withoutQuery.endsWith("/")) {
    return withoutQuery.slice(0, -1);
  }
  return withoutQuery || "/";
}

export function legalHref(locale: "en" | "tr", slug: LegalSlug): string {
  return locale === "tr" ? `/tr/${slug}` : `/${slug}`;
}

export function isUnprefixedLegalPath(pathname: string): boolean {
  const normalized = normalizePath(pathname);
  return LEGAL_SLUGS.some((slug) => normalized === `/${slug}`);
}

export function isLegalDocumentPath(pathname: string): boolean {
  const normalized = normalizePath(pathname);
  return LEGAL_SLUGS.some(
    (slug) =>
      normalized === `/${slug}` ||
      normalized === `/en/${slug}` ||
      normalized === `/tr/${slug}`
  );
}

export function legalIndexPaths(): string[] {
  return LEGAL_SLUGS.flatMap((slug) => [
    `/${slug}`,
    `/en/${slug}`,
    `/tr/${slug}`,
  ]);
}

export function legalLanguageAlternates(
  slug: LegalSlug,
  toAbsolute: (pathname: string) => string
): Record<"en" | "tr" | "x-default", string> {
  const english = toAbsolute(`/${slug}`);
  const turkish = toAbsolute(`/tr/${slug}`);
  return {
    en: english,
    tr: turkish,
    "x-default": english,
  };
}
