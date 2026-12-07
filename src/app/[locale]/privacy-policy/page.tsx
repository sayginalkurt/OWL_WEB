import { createLegalMetadata, createLegalPage } from "@/lib/legal/page";

const slug = "privacy-policy" as const;

export const generateMetadata = createLegalMetadata(slug);

export default createLegalPage(slug);
