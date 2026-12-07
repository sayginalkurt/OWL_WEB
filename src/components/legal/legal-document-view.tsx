import { getLegalDocument } from "@/content/legal";
import { LEGAL_REVISION } from "@/content/legal/revision";
import type { Locale } from "@/i18n/config";
import { parseLegalText } from "@/lib/legal/inline";
import { legalHref, type LegalSlug } from "@/lib/legal/routes";

const linkClassName =
  "rounded-sm underline decoration-foreground/35 underline-offset-4 hover:decoration-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function LegalText({ text }: { text: string }) {
  const parts = parseLegalText(text);

  return (
    <>
      {parts.map((part, index) => {
        if (part.type === "text") {
          return <span key={index}>{part.value}</span>;
        }

        if (part.external) {
          return (
            <a
              key={index}
              href={part.href}
              className={linkClassName}
              target="_blank"
              rel="noopener noreferrer"
            >
              {part.label}
            </a>
          );
        }

        return (
          <a key={index} href={part.href} className={linkClassName}>
            {part.label}
          </a>
        );
      })}
    </>
  );
}

export function LegalDocumentView({
  locale,
  slug,
}: {
  locale: Locale;
  slug: LegalSlug;
}) {
  const document = getLegalDocument(locale, slug);
  const ui =
    locale === "tr"
      ? { languages: "Diller", version: `Belge sürümü ${LEGAL_REVISION.version}` }
      : { languages: "Languages", version: `Document version ${LEGAL_REVISION.version}` };

  return (
    <main className="section-page-surface">
      <div aria-hidden className="section-page-surface-glow" />
      <article
        lang={locale}
        data-legal-version={LEGAL_REVISION.version}
        data-legal-effective={LEGAL_REVISION.effectiveDate}
        className="relative mx-auto w-full max-w-3xl px-4 pt-24 pb-20 sm:px-6"
      >
        <nav aria-label={ui.languages} className="flex flex-wrap gap-3 text-sm">
          <a
            href={legalHref("en", slug)}
            hrefLang="en"
            lang="en"
            aria-current={locale === "en" ? "true" : undefined}
            className={
              locale === "en"
                ? `${linkClassName} font-semibold text-foreground`
                : `${linkClassName} text-muted-foreground`
            }
          >
            English
          </a>
          <a
            href={legalHref("tr", slug)}
            hrefLang="tr"
            lang="tr"
            aria-current={locale === "tr" ? "true" : undefined}
            className={
              locale === "tr"
                ? `${linkClassName} font-semibold text-foreground`
                : `${linkClassName} text-muted-foreground`
            }
          >
            Türkçe
          </a>
        </nav>

        <div className="mt-8 max-w-[68ch]">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            {document.title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            <time dateTime={LEGAL_REVISION.effectiveDate}>{document.updatedLabel}</time>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{ui.version}</p>

          {document.intro.map((paragraph) => (
            <p key={paragraph} className="mt-8 text-base leading-7 text-foreground/90">
              <LegalText text={paragraph} />
            </p>
          ))}

          {document.sections.map((section) => (
            <section key={section.heading} className="mt-10">
              <h2 className="text-xl font-semibold tracking-tight text-foreground">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="mt-3 text-base leading-7 text-foreground/90"
                >
                  <LegalText text={paragraph} />
                </p>
              ))}
            </section>
          ))}

          {document.closing.map((paragraph) => (
            <p key={paragraph} className="mt-10 text-base leading-7 text-foreground/90">
              <LegalText text={paragraph} />
            </p>
          ))}
        </div>
      </article>
    </main>
  );
}
