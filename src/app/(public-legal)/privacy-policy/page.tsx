import { CanonicalLegalPage, createCanonicalLegalMetadata } from "@/lib/legal/page";

const slug = "privacy-policy" as const;

export const metadata = createCanonicalLegalMetadata(slug);

export default function PrivacyPolicyPage() {
  return <CanonicalLegalPage slug={slug} />;
}
