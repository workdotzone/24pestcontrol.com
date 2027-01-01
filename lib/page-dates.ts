/**
 * The real day each page's own text last changed (YYYY-MM-DD). Shown on the page, in its schema and in the sitemap.
 *
 * Change a date ONLY when the page's text really changes. Design changes, a new footer or moving a date forward
 * "to look fresh" don't count: Google compares dates with the content and ignores sites whose dates are not reliable.
 * Area pages keep their dates in lib/legacy/area-content.ts. Edits saved in the admin panel are dated automatically.
 */
export const PAGE_UPDATED: Record<string, string> = {
  "/": "2027-01-01",
  "/services": "2027-01-01",
  "/about": "2027-01-01",
  "/contact": "2027-01-01",
  "/clients": "2026-12-22",
  "/testimonials": "2026-12-22",
  "/book-now": "2026-12-21",
  "/service-locations": "2026-12-21",
  "/pest-control-service-areas": "2027-01-01",
  "/pest-faq": "2026-12-22",
  "/pest-control-guides": "2026-12-22",
  "/pest-control-preparation-checklist": "2026-12-22",
};

/** The pest guides were last changed together. Give one its own line in PAGE_UPDATED when it is edited alone. */
export const GUIDES_UPDATED = "2026-12-22";

/** The service texts in lib/content/services*.ts were last rewritten together. */
export const SERVICES_UPDATED = "2026-12-22";

/** The later of two ISO dates. */
export const latestDate = (a?: string, b?: string) => (!a ? b : !b ? a : a > b ? a : b);
