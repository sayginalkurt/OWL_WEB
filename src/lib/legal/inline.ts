import { SITE_URL, toAbsoluteUrl } from "@/lib/seo/site";

export type LegalInlinePart =
  | { type: "text"; value: string }
  | { type: "link"; href: string; label: string; external: boolean };

const TOKEN = /https:\/\/\S+|info@owlintelligence\.co\.uk/g;

function splitTrailingPunctuation(token: string): { raw: string; trailing: string } {
  let raw = token;
  let trailing = "";
  while (raw.length > 0 && /[.,;:)]$/.test(raw)) {
    trailing = raw.slice(-1) + trailing;
    raw = raw.slice(0, -1);
  }
  return { raw, trailing };
}

function classifyLink(raw: string): Extract<LegalInlinePart, { type: "link" }> {
  if (raw.startsWith("info@")) {
    return {
      type: "link",
      href: `mailto:${raw}`,
      label: raw,
      external: false,
    };
  }

  const internal = raw.match(
    /^https:\/\/(?:www\.)?owlintelligence\.co\.uk(\/[^?#]*)?$/
  );
  if (internal) {
    const path = internal[1] && internal[1] !== "/" ? internal[1] : "/";
    return {
      type: "link",
      href: path,
      label: path === "/" ? SITE_URL : toAbsoluteUrl(path),
      external: false,
    };
  }

  return { type: "link", href: raw, label: raw, external: true };
}

export function parseLegalText(text: string): LegalInlinePart[] {
  const parts: LegalInlinePart[] = [];
  let cursor = 0;

  for (const match of text.matchAll(TOKEN)) {
    const index = match.index ?? 0;
    if (index > cursor) {
      parts.push({ type: "text", value: text.slice(cursor, index) });
    }
    const token = splitTrailingPunctuation(match[0]);
    parts.push(classifyLink(token.raw));
    cursor = index + token.raw.length;
  }

  if (cursor < text.length) {
    parts.push({ type: "text", value: text.slice(cursor) });
  }

  return parts;
}
