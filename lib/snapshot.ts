import services from "@/data/snapshot/services.json";
import testimonials from "@/data/snapshot/testimonials.json";
import faqs from "@/data/snapshot/faqs.json";
import clients from "@/data/snapshot/clients.json";
import menu from "@/data/snapshot/menu.json";
import locations from "@/data/snapshot/locations.json";

/**
 * Built-in copy of the 24 Pest Control content (services, reviews, FAQs, client logos, menu, locations),
 * captured from the live website on 21 Dec 2026 (see data/snapshot/README.md).
 *
 * The site reads MongoDB when MONGODB_URI is set. When it is not set, or the database cannot be reached,
 * pages use this snapshot instead, so the website never loses its content.
 * `npm run seed` copies the snapshot into an empty database.
 */
export const SNAPSHOT_DATE = "2026-12-21T00:00:00.000Z";

export function hasDatabase() {
  return Boolean(process.env.MONGODB_URI);
}

type Lean = Record<string, unknown> & { _id?: { toString(): string } };

export const snapshot = {
  services: (): Lean[] =>
    services.map((s) => ({ ...s, _id: `snapshot-service-${s.slug}`, updatedAt: SNAPSHOT_DATE, createdAt: SNAPSHOT_DATE })),
  testimonials: () =>
    testimonials.map((r, i) => ({
      id: `snapshot-review-${i + 1}`,
      name: r.name,
      designation: r.designation,
      service: r.service,
      serviceSlug: undefined as string | undefined,
      rating: Math.max(1, Math.min(5, Math.round(Number(r.rating) || 5))),
      text: r.text,
      createdAt: r.createdAt ?? undefined,
    })),
  generalFaqs: () => faqs.map((f) => ({ question: f.question, answer: f.answer })),
  clients: () => clients.map((c, i) => ({ id: `snapshot-client-${i + 1}`, name: c.name, image: c.image })),
  menu: () => menu,
  locations: () =>
    locations.map((l) => ({ ...l, _id: `snapshot-location-${l.slug}`, updatedAt: SNAPSHOT_DATE })),
};
