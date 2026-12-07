import type { LegalSlug } from "@/lib/legal/routes";

export type LegalSection = {
  heading: string;
  paragraphs: string[];
};

export type LegalDocument = {
  slug: LegalSlug;
  title: string;
  updatedLabel: string;
  intro: string[];
  sections: LegalSection[];
  closing: string[];
};
