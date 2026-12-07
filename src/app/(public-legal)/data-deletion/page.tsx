import { CanonicalLegalPage, createCanonicalLegalMetadata } from "@/lib/legal/page";

const slug = "data-deletion" as const;

export const metadata = createCanonicalLegalMetadata(slug);

export default function DataDeletionPage() {
  return <CanonicalLegalPage slug={slug} />;
}
