import { createHash } from "node:crypto";
import retired from "./retired-text.json";

/**
 * All 30 service pages were rewritten on 22 Dec 2026: the six main ones because their old text was shared with
 * another website, the other 24 because they repeated one template.
 * That old text is still stored in the database, and database text normally wins over lib/content/services.ts.
 *
 * retired-text.json holds fingerprints of the old text only. A field that still contains exactly the old text is
 * treated as empty, so the rewritten text shows. As soon as someone edits a field in the admin, it no longer
 * matches and the admin version is used. The database itself is never changed here.
 */
const FINGERPRINTS = new Set<string>(retired.fingerprints);

/** Letters only, without links, HTML or markdown, so formatting differences don't matter. */
function letters(value: string) {
  return value
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .toLowerCase()
    .replace(/[^a-z]+/g, "");
}

const hash = (value: string) => createHash("sha256").update(value).digest("hex").slice(0, 16);

/** The live page shortens long titles and descriptions, so these are compared by their opening letters. */
const PREFIX: Record<string, number> = { metaTitle: 20, metaDescription: 90 };

export function isRetiredText(slug: string, field: string, value: unknown) {
  if (typeof value !== "string" || !value.trim()) return false;
  const text = PREFIX[field] ? letters(value).slice(0, PREFIX[field]) : letters(value);
  return FINGERPRINTS.has(hash(`${slug}|${field}|${text}`));
}

const TEXT_FIELDS = ["shortDescription", "fullContent", "metaTitle", "metaDescription", "h1", "quickAnswer"];

/** Copy of a service record with any retired text blanked out. `slug` is the canonical service slug. */
export function withoutRetiredText<T extends Record<string, unknown>>(slug: string, doc: T): T {
  const copy: Record<string, unknown> = { ...doc };
  for (const field of TEXT_FIELDS) if (isRetiredText(slug, field, copy[field])) copy[field] = "";
  if (Array.isArray(copy.faqs)) {
    copy.faqs = (copy.faqs as { question?: unknown; answer?: unknown }[]).filter((faq) => !isRetiredText(slug, "faq", `${faq?.question} ${faq?.answer}`));
  }
  return copy as T;
}
