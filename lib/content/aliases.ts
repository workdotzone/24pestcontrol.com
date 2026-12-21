import { SERVICE_CONTENT } from "./services";

/**
 * Old /services/<slug> addresses that the previous 24pestcontrol.com site still answered, though they were not
 * in its sitemap. Each was a near-copy of one of the main services, so it now redirects there (one page ranks
 * instead of two). Targets must be service slugs that exist in Admin → Services.
 */
const RETIRED_SERVICE_PAGES: Record<string, string> = {
  "bird-proofing-control": "bird-netting-control",
  "dog-ticks-control": "tick-and-flea-control",
  "flea-control": "tick-and-flea-control",
  "tick-flea-control": "tick-and-flea-control",
  "fly-pest-control": "fly-control",
  "home-pest-control": "general-pest-control",
  "pest-control": "general-pest-control",
  "honey-bee-control": "beehive-wasp-removal",
  "lizard-pest-control": "lizard-control",
  "pantry-pest-control": "stored-product-pest-control",
  "spider-pest-control": "spider-control",
  "wildlife-control": "rodent-control",
};

/**
 * alias slug → canonical service slug, e.g. "rat-control" → "rodent-control".
 * Used by proxy.ts to 308-redirect before the page streams (so search engines get a real redirect).
 * A core service saved in the admin under an alias slug is still published at the canonical slug
 * (lib/data.ts toPublicService), so these redirects can never loop.
 */
export const SERVICE_ALIASES: Record<string, string> = {
  ...RETIRED_SERVICE_PAGES,
  ...Object.fromEntries(SERVICE_CONTENT.flatMap((content) => (content.aliases ?? []).map((alias) => [alias, content.slug]))),
};
