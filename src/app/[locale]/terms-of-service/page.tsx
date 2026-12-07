import { createLegalMetadata, createLegalPage } from "@/lib/legal/page";

const slug = "terms-of-service" as const;

export const generateMetadata = createLegalMetadata(slug);

export default createLegalPage(slug);
