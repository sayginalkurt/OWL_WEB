import { CanonicalLegalPage, createCanonicalLegalMetadata } from "@/lib/legal/page";

const slug = "terms-of-service" as const;

export const metadata = createCanonicalLegalMetadata(slug);

export default function TermsOfServicePage() {
  return <CanonicalLegalPage slug={slug} />;
}
