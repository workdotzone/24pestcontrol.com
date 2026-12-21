# 24pestcontrol.in: keep every location and make it rankable

Based on the live site as of 3 Dec 2026. The live site's code is **not** in this repo: the repo's last commit (3 Jul 2026) has 13 location slugs and no `/areas`, `/pest-guide` or sitemap. Whoever holds the live code makes these changes.

## Why the location pages don't rank today
The sitemap has 3,621 URLs, and 3,562 of them are location pages that are 91–93% identical once the area name is removed. Google's spam policy calls this "scaled content abuse" and "doorway pages". It applies **however the pages are produced**, so rewording them, or generating text with AI, doesn't fix it. A page ranks only when it has something true and useful that no other page has.

## The approach: one strong page per location, published as each becomes unique
Every real location keeps a page: **249 locations**. Two structural changes make that workable:

1. **One page per area instead of 13.** Today Andheri has 13 URLs: `pest-control-andheri` plus 12 such as `cockroach-pest-control-andheri`. Merge them into **one Andheri page** with a section per service (`#cockroach`, `#termite`…). 301-redirect the 12 combo URLs to those sections. One substantial page ranks for "cockroach control Andheri" better than 13 thin ones that compete with each other.
2. **Publish in waves.** A page becomes indexable once its row in `area-content-inputs.csv` is filled with real information. Until then it stays live for visitors with `noindex, follow`, and it is added to the sitemap only when it goes indexable.

| Wave | Locations | Count | When |
|---|---|---|---|
| 1 | Core areas near the Andheri office (Andheri, Bandra, Powai, Thane, Vashi…) | 33 | Weeks 1–4 |
| 2 | Other Mumbai, Thane and Navi Mumbai localities | 143 | Months 2–4 |
| 3 | Pune/PCMC | 50 | Once there is a Pune team or a real job history there |
| 4 | Far cities (Ahmedabad, Delhi, Chennai, Bangalore, Hyderabad…) | 23 | Only with a real local presence: a team, an address and a Business Profile there. Without one these pages can't win local results, whatever the content. |
| — | Duplicate slugs (`andheri-west` → `andheri`, `bhayander` → `bhayandar`…) | 22 | 301 now (same place, one URL) |
| — | Junk slugs (`for-termites-near-me`, `for-ticks-near-me`, `termites-near-me`) | 3 | 410 now (not locations) |

`area-decisions.csv` lists every slug with its wave and status.

## What makes a location page "ready to rank"
Each page needs the fields in `area-content-inputs.csv`, filled from **your real records**:
- Pincodes, the correct zone, the nearest technician base and the honest response time.
- Building types in the area, and the top pests **you** see there, from your job records.
- Local conditions: monsoon flooding, nearby nullahs or markets, old wooden structures.
- Societies or landmarks you've served.
- 2–3 real jobs: date, property type, pest, treatment, result. Photos if you have them.
- 1–2 real reviews from customers there (first name only, with their permission).

The page template then turns these into the page. It must also:
- Keep shared boilerplate (process, guarantee, general FAQs) short, and put the local content first.
- Never invent numbers ("1,800+ families in Andheri") or reviews. Fabricated local claims can get the site penalised, which is worse than not ranking.
- Have unique title, meta description and H1 (already true), plus `LocalBusiness`/`Service` schema with `areaServed` set to that area.
- Link to 4–6 nearby areas, and back to its `/areas/...` hub.

**Quality bar:** a page is ready when a local customer reading it would learn something specific about pest control in *their* area. A page where only the name changes is not ready.

## Technical changes (week 1)
1. Merge the service × area pages into area pages with service sections; 301 all 3,288 combo URLs to `/locations/pest-control-{area}#{service}`.
2. 301 the 22 duplicate slugs; return 410 for the 3 junk slugs.
3. Add a per-area `ready` flag (from the content sheet) that controls `index` vs `noindex, follow`, and whether the page goes in the sitemap.
4. Rebuild `sitemap.xml` from that flag, with a real `<lastmod>` for each page.
5. Remove `Crawl-delay: 10` from `robots.txt`. Don't block noindexed pages there: Google has to crawl them to see the noindex.
6. Fix the zone data (Bandra is in the Western Suburbs, not "Central Mumbai") and check every area.
7. Make the `/locations` index and the `/areas` hubs link to every location, so no page is orphaned.

## Local trust signals (start now; location pages won't rank without them)
1. **Google Business Profile** at the Andheri West address: primary category "Pest control service", service areas listed, the same phone number as the site (+91 9424666660). Link it from the site.
2. **Reviews:** send a WhatsApp review link after every job, and ask the customer to mention their area.
3. **Citations:** Justdial, Sulekha, IndiaMART, Bing Places and Apple Business Connect, with the same name, address and phone number everywhere.
4. Schema `sameAs` must point only to real, active social profiles.

## Files in this folder
| File | What it is | Who uses it |
|---|---|---|
| `location-seo-pack.csv` / `.json` | For all 249 pages: title (≤60 chars, unique), meta description (≤158, unique), H1, canonical, robots, hub link, 6 same-zone links, service section ids, Service + Breadcrumb JSON-LD (no rating markup) | Developer, to feed the location template |
| `redirects.csv` | 3,313 rules: 2,988 service-combo URLs → area page section, 286 duplicate-slug redirects, 39 junk URLs → 410 | Developer |
| `area-content-inputs.csv` | One row per location for your real local information | You / your team |
| `location-seo-report.csv` | Live check of every location page against the readiness rules | Everyone; re-run with `python check_locations.py` |
| `build_location_pack.py` | Regenerates the pack. A page flips to `index` and joins the sitemap once its content row is filled | Re-run after filling rows |

**Baseline (3 Dec 2026): 0 of 249 pages ready.** Technical basics mostly pass: every page loads, the canonicals are right and each has one H1. 38 titles are too long and 4 slugs (such as `vasai-virar`) are missing from their own title and schema; the pack fixes both. Every page fails on unique content: only 0–30% of each page's sentences appear on no other location page, against a 40% bar.

**Zones:** 55 areas carry the wrong zone label on the live site (Bandra, Khar and Santacruz as "Central Mumbai"; Powai, Ghatkopar and Mulund with no Eastern Suburbs zone; Chunabhatti as "Beyond Mumbai"…). The pack suggests corrections marked `VERIFY`. They need three new hubs: Eastern Suburbs, Vasai-Virar & Palghar, and Raigad.

## Measure (weekly)
- **Google Search Console:** submit the new sitemap after each wave. Watch the indexed count rise and "Crawled – currently not indexed" fall. Check Manual actions once.
- Request indexing for each newly ready wave-1 page.
- Expect 2–4 months before Google re-evaluates the site. Pages without unique content won't rank, whatever else is fixed.
