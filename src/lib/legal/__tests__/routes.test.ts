import { describe, expect, it } from "vitest";
import { toAbsoluteUrl } from "@/lib/seo/site";
import { parseLegalText } from "@/lib/legal/inline";
import {
  isLegalDocumentPath,
  isUnprefixedLegalPath,
  legalHref,
  legalIndexPaths,
  legalLanguageAlternates,
} from "@/lib/legal/routes";
import { buildLegalMetadata } from "@/lib/legal/metadata";

describe("legal routes", () => {
  it("keeps unprefixed English URLs canonical and points x-default there", () => {
    expect(legalHref("en", "privacy-policy")).toBe("/privacy-policy");
    expect(legalHref("tr", "data-deletion")).toBe("/tr/data-deletion");
    expect(isUnprefixedLegalPath("/privacy-policy")).toBe(true);
    expect(isUnprefixedLegalPath("/en/privacy-policy")).toBe(false);
    expect(isLegalDocumentPath("/tr/terms-of-service")).toBe(true);
    expect(legalIndexPaths()).toHaveLength(9);

    const alternates = legalLanguageAlternates("terms-of-service", toAbsoluteUrl);
    expect(alternates.en).toBe(
      "https://www.owlintelligence.co.uk/terms-of-service"
    );
    expect(alternates.tr).toBe(
      "https://www.owlintelligence.co.uk/tr/terms-of-service"
    );
    expect(alternates["x-default"]).toBe(alternates.en);
  });

  it("canonicalizes the English duplicate to the unprefixed URL", () => {
    const english = buildLegalMetadata("privacy-policy", "en");
    const turkish = buildLegalMetadata("privacy-policy", "tr");

    expect(english.alternates?.canonical).toBe(
      "https://www.owlintelligence.co.uk/privacy-policy"
    );
    expect(turkish.alternates?.canonical).toBe(
      "https://www.owlintelligence.co.uk/tr/privacy-policy"
    );
    expect(english.alternates?.languages?.["x-default"]).toBe(
      "https://www.owlintelligence.co.uk/privacy-policy"
    );
    expect(turkish.alternates?.languages?.tr).toBe(
      "https://www.owlintelligence.co.uk/tr/privacy-policy"
    );
  });
});

describe("parseLegalText", () => {
  it("turns contact details and internal legal URLs into links on the canonical host", () => {
    const parts = parseLegalText(
      "Contact info@owlintelligence.co.uk. Deletion instructions: https://owlintelligence.co.uk/data-deletion."
    );

    expect(parts).toEqual([
      { type: "text", value: "Contact " },
      {
        type: "link",
        href: "mailto:info@owlintelligence.co.uk",
        label: "info@owlintelligence.co.uk",
        external: false,
      },
      { type: "text", value: ". Deletion instructions: " },
      {
        type: "link",
        href: "/data-deletion",
        label: "https://www.owlintelligence.co.uk/data-deletion",
        external: false,
      },
      { type: "text", value: "." },
    ]);
  });
});
