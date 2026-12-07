import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { LegalDocumentView } from "@/components/legal/legal-document-view";
import { englishLegalDocuments } from "@/content/legal/en";
import { turkishLegalDocuments } from "@/content/legal/tr";

describe("published legal copy", () => {
  it("names the Turkish company and does not publish credentials", () => {
    const serialized = JSON.stringify({
      en: englishLegalDocuments,
      tr: turkishLegalDocuments,
    });

    expect(serialized).toContain(
      "OWL INTELLIGENCE YAZILIM VE ARAŞTIRMA HİZMETLERİ ANONİM ŞİRKETİ"
    );
    expect(serialized).toContain("info@owlintelligence.co.uk");
    expect(serialized).not.toMatch(/app secret|access token|client_secret/i);
  });
});

describe("LegalDocumentView", () => {
  it("renders one heading, both language links, and a mailto without a consent wall", () => {
    render(<LegalDocumentView locale="tr" slug="data-deletion" />);

    expect(
      screen.getByRole("heading", { level: 1, name: "Kişisel Verilerin Silinmesi" })
    ).toBeInTheDocument();
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("link", { name: "English" })).toHaveAttribute(
      "href",
      "/data-deletion"
    );
    expect(screen.getByRole("link", { name: "Türkçe" })).toHaveAttribute(
      "href",
      "/tr/data-deletion"
    );
    expect(
      screen.getAllByRole("link", { name: "info@owlintelligence.co.uk" }).length
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: "info@owlintelligence.co.uk" })[0]
    ).toHaveAttribute("href", "mailto:info@owlintelligence.co.uk");
    expect(screen.queryByTestId("cookie-consent-banner")).not.toBeInTheDocument();
  });
});
