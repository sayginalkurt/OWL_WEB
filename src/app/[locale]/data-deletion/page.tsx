import { createLegalMetadata, createLegalPage } from "@/lib/legal/page";

const slug = "data-deletion" as const;

export const generateMetadata = createLegalMetadata(slug);

export default createLegalPage(slug);
