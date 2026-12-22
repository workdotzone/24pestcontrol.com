import samples from "@/data/snapshot/testimonials.json";

/**
 * Reviews and claims the owner has not confirmed (22 Dec 2026). Nothing is deleted from the database:
 * this only decides what the public site shows.
 */

/**
 * Names of reviewers the owner has confirmed as real customers. The ten reviews that came with the site were all
 * created at the same instant, so they stay hidden until their name is added here. New reviews are not affected.
 */
const CONFIRMED_REVIEWERS: string[] = [];

const letters = (value: string) => value.toLowerCase().replace(/[^a-z]+/g, "");
const HIDDEN_REVIEWS = new Set(samples.filter((r) => !CONFIRMED_REVIEWERS.includes(r.name)).map((r) => letters(r.text)));

export const isUnconfirmedReview = (text: string) => HIDDEN_REVIEWS.has(letters(text));

/** Stock phrases in the stored service text that claim an approval or ranking we can't show proof of. */
const CLAIMS: [RegExp, string][] = [
  [/\b(provides|Book) certified /g, "$1 "],
  [/\baudit-compliant /gi, ""],
  [/\bGovt\.-Approved\b/g, "Registered"],
  [/\bgovt\.-approved\b/gi, "registered"],
  [/^Best (?=.+ in Mumbai$)/, ""],
];

function clean<T>(value: T): T {
  if (typeof value === "string") return CLAIMS.reduce<string>((text, [find, use]) => text.replace(find, use), value) as T;
  if (Array.isArray(value)) return value.map(clean) as T;
  if (value && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, clean(item)])) as T;
  }
  return value; // dates, ObjectIds, numbers …
}

export const withoutUnprovenClaims = clean;
