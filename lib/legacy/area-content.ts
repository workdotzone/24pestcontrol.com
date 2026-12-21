import type { FaqItem, ServiceSection } from "@/lib/content/types";

/**
 * Hand-written content for priority area pages, keyed by area slug (as in /pest-control-<slug>).
 * It replaces the shared template text on that page, so each page here is genuinely about its area.
 * Topics come from real Search Console queries (East/West searches, "price list", "bed bug … chembur").
 * Only write what is true: describe the area and how treatment is done. Never invent jobs, prices or reviews.
 */
export type AreaContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  quickAnswer: string;
  intro: string[];
  localHeading: string;
  localParagraphs: string[];
  signsHeading: string;
  signs: string[];
  sections: ServiceSection[];
  preventionHeading: string;
  prevention: string[];
  costHeading: string;
  cost: string[];
  /** Shown before the general FAQs. */
  faqs: FaqItem[];
  /** Date (YYYY-MM-DD) this page's text was last really changed. Defaults to AREA_CONTENT_UPDATED. */
  updated?: string;
};

/** The day the hand-written area pages went live. Change an area's own `updated` when you edit its text. */
export const AREA_CONTENT_UPDATED = "2026-12-21";

/**
 * Empty on purpose: the hand-written area texts in the original code belong to another website, and copying them
 * here would create duplicate content. Add 24 Pest Control's own text per area (key = area slug) when it is written.
 */
export const AREA_CONTENT: Record<string, AreaContent> = {};
