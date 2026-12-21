// Copy the built-in content (data/snapshot/*.json) into a new, empty MongoDB database.
// Usage: MONGODB_URI="mongodb+srv://..." npm run seed
// Safe to re-run: a collection that already has documents is skipped, so nothing is overwritten.
import { readFileSync } from "node:fs";
import mongoose from "mongoose";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("Set MONGODB_URI first (the database connection string).");
  process.exit(1);
}

const read = (name) => JSON.parse(readFileSync(new URL(`../data/snapshot/${name}.json`, import.meta.url), "utf8"));
const now = new Date();
const stamp = (doc, i = 0) => ({ ...doc, createdAt: doc.createdAt ? new Date(doc.createdAt) : new Date(now.getTime() + i), updatedAt: now });

const plan = [
  ["services", read("services").map((s, i) => stamp({ ...s, order: Number(s.order) || i, isActive: s.isActive !== false }, i))],
  ["testimonials", read("testimonials").map((r, i) => stamp({ ...r, rating: Math.round(Number(r.rating) || 5) }, i))],
  ["faqs", read("faqs").map((f, i) => stamp({ ...f, locationSlug: null, serviceSlug: null, serviceOverview: false }, i))],
  ["clients", read("clients").map((c, i) => stamp(c, i))],
  ["menus", read("menu").map((m, i) => stamp(m, i))],
  ["locations", read("locations").map((l, i) => stamp({ ...l, isActive: l.isActive !== false }, i))],
];

await mongoose.connect(uri);
const db = mongoose.connection.db;
for (const [collection, docs] of plan) {
  const existing = await db.collection(collection).countDocuments();
  if (existing > 0) {
    console.log(`skip ${collection}: already has ${existing} documents`);
    continue;
  }
  if (docs.length) await db.collection(collection).insertMany(docs);
  console.log(`added ${docs.length} ${collection}`);
}
await mongoose.disconnect();
