/**
 * Single source of truth for business identity (NAP), URLs and SEO defaults.
 * Keep Name / Address / Phone identical everywhere (site, Google Business Profile,
 * directories) — consistent NAP is a core local-SEO and GEO/AEO trust signal.
 */
const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const isVercelUrl = configuredSiteUrl && new URL(configuredSiteUrl).hostname.endsWith(".vercel.app");
export const SITE_URL = (isVercelUrl ? "https://24pestcontrol.com" : configuredSiteUrl || "https://24pestcontrol.com").replace(/\/+$/, "");

export const SITE = {
  name: "24 Pest Control",
  legalName: "24 Pest Control",
  shortName: "24 Pest Control",
  tagline: "Pest control for homes and businesses in Mumbai, Thane & Navi Mumbai",
  description:
    "24 Pest Control provides inspection-led pest control for homes, housing societies and businesses in Mumbai, Thane and Navi Mumbai — cockroach, termite, bed bug, rodent, mosquito and wood borer treatments.",
  phone: "+91-94246-66660",
  phoneDisplay: "+91 94246 66660",
  phoneHref: "tel:+919424666660",
  whatsappHref: "https://wa.me/919424666660",
  email: "jitendra.gupta700@gmail.com",
  logo: "/logo-24pestcontrol.png",
  logoWidth: 1774,
  logoHeight: 887,
  defaultOgImage: "/og/default.jpg",
  address: {
    streetAddress: "Shop 841, Samadhan Cooperative Housing Society, Siddharth Nagar, Bandra East",
    addressLocality: "Mumbai",
    addressRegion: "Maharashtra",
    postalCode: "400051",
    addressCountry: "IN",
  },
  /** One-line address for visible text. Keep identical to the Google Business Profile. */
  addressLine: "Shop 841, Samadhan Cooperative Housing Society, Siddharth Nagar, Bandra East, Mumbai, Maharashtra 400051",
  /** What the contact page map searches for: Google Maps knows the building, not the shop number. */
  mapQuery: "Samadhan Cooperative Housing Society, Siddharth Nagar, Bandra East, Mumbai, Maharashtra 400051",
  // The building's own pin on Google Maps (1 Jan 2027). Match it to the Google Business Profile pin once that exists.
  geo: { latitude: 19.05746, longitude: 72.84718 },
  areaServed: ["Mumbai", "Thane", "Navi Mumbai", "Mira Road", "Bhayandar", "Vasai", "Virar", "Pune"],
  // Confirmed by the owner (21 Dec 2026): 9 am – 9 pm, all seven days.
  openingHours: { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "09:00", closes: "21:00" },
  // Add real profile URLs here (Google Business Profile, Justdial, Facebook, Instagram, LinkedIn).
  // Only real, owned profiles belong in sameAs — leave empty rather than linking to generic home pages.
  sameAs: [] as string[],
} as const;

export function absoluteUrl(path = "/") {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith("/") ? path : `/${path}`;
  return clean === "/" ? `${SITE_URL}/` : `${SITE_URL}${clean}`;
}

export const ORG_ID = `${SITE_URL}/#organization`;
export const BUSINESS_ID = `${SITE_URL}/#localbusiness`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

/** Safe JSON-LD serialiser — escapes `<` so content can never close the script tag. */
export function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Normalise any admin-entered slug ("/services/Cockroach Control/") to "cockroach-control". */
export function normalizeSlug(value: unknown) {
  if (typeof value !== "string") return "";
  return value
    .trim()
    .toLowerCase()
    .replace(/^\/?services\//, "")
    .replace(/^\/+|\/+$/g, "")
    .replace(/[^a-z0-9-\s]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Trim text to a length on a word boundary — used for meta descriptions and card excerpts. */
export function truncate(text: string, max = 158) {
  const clean = (text || "").replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > max * 0.6 ? lastSpace : cut.length).replace(/[,.;:\s]+$/, "")}…`;
}
