# 24pestcontrol.com: full SEO audit, 21 Dec 2026

The audit is measured against Google's published guidance: helpful, people-first content, E-E-A-T, and the spam policies on scaled content, doorway pages and duplicate sites. That guidance is what the December 2026 core update (2–18 Dec) and spam update (8–9 Dec) enforce, and the January 2027 update is expected to weigh freshness more.

**What was checked:** all 200 URLs the crawler found. That is the 148 sitemap pages plus 52 `/book-now?service=…` variants. Lighthouse mobile ran on the home, cockroach service and Andheri pages. Content was compared against ecofriendlypests.com, with the brand names masked.

Raw data is in `com-audit-2026-12-21/pages.csv` (one row per page), `links.csv` and `summary.json`. Re-run with `python com_full_audit.py <folder>`.

## Scorecard
| Area | Status | Notes |
|---|---|---|
| Crawling and indexing | 🟢 Good | All 200 URLs return 200, no broken links, correct 404s, http/www/trailing-slash redirect to one URL, robots.txt and sitemaps fine |
| Speed / Core Web Vitals (lab, mobile) | 🟢 Good | Performance 95 on all 3 pages; LCP 2.2–2.8 s, CLS 0, TBT 70–230 ms |
| Technical SEO basics | 🟢 Good | Lighthouse SEO 100, best practices 100; one H1 per page; valid JSON-LD; HTTPS + HSTS |
| Titles and descriptions | 🟡 Minor | 3 duplicate-title pairs, 11 titles cut off with "…", 1 title 62 characters |
| **Content originality** | 🔴 Critical | 60–85% of sampled pages copy ecofriendlypests.com; 76 area pages are 2–9% unique |
| **Business identity (E-E-A-T, local)** | 🔴 Critical | Same address and phone as ecofriendlypests.com; About page has no people, licence or history |
| **Duplicate sites** | 🔴 Critical | 24pestcontrol.in is still live (3,621 pages), not redirected |
| Internal duplication | 🟠 High | About 11 groups of duplicate service pages; 16 pages with no internal links |
| Freshness and authorship | 🟠 High | 11 guides have no author and no published/updated date; 118 of 148 sitemap URLs have no `lastmod` |
| Reviews / trust | 🟠 High | 10 on-site reviews, all dated Dec 2026, with no link to a verifiable source |
| Accessibility | 🟡 Minor | Colour contrast fails; 142 pages have 6 client-logo images with no alt text |

## 🔴 Critical: likely why the site isn't ranking

### 1. Most of the text is copied from another website
Brand names were masked before comparing the same page on both sites:

| Page | Sentences also on ecofriendlypests.com |
|---|---|
| /how-to-get-rid-of-cockroaches | 85% |
| /about | 82% |
| /services/bed-bugs-control | 75% |
| /pest-faq | 61% |
| /services/termite-control | 60% |
| /pest-control-andheri, /pest-control-thane | 36–41% |
| / (home) | 0% (original) |

Google picks one version of duplicated content to rank and filters out the rest. A second site with the same text, address and phone is also what the spam policies describe as **duplicate or doorway sites**. Each page needs to be rewritten in 24 Pest Control's own words, with its own photos, jobs, prices and FAQs, not a reworded copy.

### 2. The same business identity as ecofriendlypests.com
Both sites publish **D.N. Dube Road, Ratan Nagar, Dahisar (East)** and **+91 94533 94533**, in the schema, on every page and in `llms.txt`. The client-logo images load from the `eco_friendly_pests` image folder on ImageKit. To Google this is one business under two names. That breaks Google Business Profile rules and weakens trust for both sites.
- If 24 Pest Control is a separate business, give it its own address, phone number and Business Profile, and its own photos and logos.
- If it is the same business, run **one** brand and website and 301-redirect the other.

### 3. 24pestcontrol.in still competes with .com
`https://24pestcontrol.in/` still returns 200 with its own pages. `in-to-com-redirects.csv` (made earlier) maps all 3,621 .in URLs to the closest .com page. Point the .in domain at Vercel, add those 301s, then file a **Change of Address** in Search Console.

### 4. The 76 area pages are templates
Only 2–9% of each area page is unique, and the rest is about 1,800 words of shared text. This is the "scaled content" pattern the spam update targets. Either:
- add real local content to each page (jobs, reviews, pests seen, building types; use `area-content-inputs.csv`), or
- `noindex` the pages without it until they have some.

## 🟠 High

### 5. Duplicate service pages (cannibalisation)
These pages compete with each other. Many of the extras get no internal links at all (16 orphan pages). Keep one URL per service and 301 the rest to it:

| Keep | 301 these to it |
|---|---|
| /services/fly-control | /services/fly-pest-control, /fly-pest-control |
| /services/spider-control | /services/spider-pest-control, /spider-pest-control |
| /services/lizard-control | /services/lizard-pest-control, /lizard-pest-control |
| /services/beehive-wasp-removal | /services/honey-bee-control, /honey-bee-control |
| /services/tick-and-flea-control | /services/dog-ticks-control, /dog-ticks-control, /services/flea-control |
| /services/home-pest-control | /home-pest-control |
| /services/general-pest-control | /services/pest-control |
| /services/herbal-pest-control | /herbal-pest-control |
| /services/commercial-pest-control | /commercial-pest-control |
| /services/bird-netting-control | /services/bird-proofing-control |
| /services/stored-product-pest-control | /services/pantry-pest-control |
| /services/wildlife-control | (no inbound links: link it, merge it or remove it) |

About 30 service pages also share roughly 70% boilerplate with each other (the industry pages such as hotel, school, office, hospital and warehouse). Cut the shared blocks and write what is specific to each industry.

### 6. Freshness and authorship (the January 2027 update is expected to weigh freshness)
- 11 guides use `Article` schema but have **no author, `datePublished` or `dateModified`**, and show no "Updated on" date. Add a named author (a real technician or manager, with a short bio and experience), a visible "Last reviewed" date, and the same data in the schema.
- 118 of 148 sitemap URLs have no `<lastmod>`. Output the real last-edited date for each page, and never stamp the build time on everything.
- Review the guides each season (monsoon, pre-summer) and update facts, prices and advice when they change.

### 7. Trust signals (E-E-A-T)
- The **About** page names no people and gives no licence number, founding year or office photos. Add the owner or manager name, the pest control operator licence or registration details, years in business, team photos and real job photos.
- **Reviews:** 10 reviews are shown on the site, all dated Dec 2026, rated 4.9/5. Make sure each is a real customer review, and link to the Google Business Profile where people can verify them. Never add reviews that can't be verified: Google's policies and consumer law both prohibit fake reviews.
- Show the reviews' source and let new ones come in from Google.

## 🟡 Minor fixes
| Fix | Pages |
|---|---|
| Duplicate titles: `/` and `/services` both use "Pest Control Services in Mumbai \| 24 Pest Control"; `/services/general-pest-control` = `/services/pest-control`; `/book-now` shares its title and description with the ?service variants | 5 |
| Titles cut off with "…" (e.g. "How to Get Rid of Ants in the Kitchen… \| 24 Pest Control"): write complete titles of 60 characters or less | 11 guides + /services/pest-control-amc + /services/restaurant-pest-control |
| `/pest-control-service-areas` title is 62 characters | 1 |
| Add `alt` text to the 6 client logos, but only for genuine 24 Pest Control clients | 142 |
| Fix colour contrast (Lighthouse accessibility 96–97) | site-wide |
| `/blog` is noindexed with 271 words: either publish real posts or remove the link | 1 |
| Add `noindex` to `/book-now?service=…` variants (canonical is already right; this stops 52 extra URLs being crawled) | 52 |
| Speed polish: the mobile LCP on service pages is 2.8 s in the lab test (target < 2.5 s); about 100 KiB of image savings on the home page; trim legacy JS (14 KiB) and the DOM size (1,600–2,400 elements) | site-wide |
| HTML takes more than 1.5 s to arrive on 13 pages (e.g. /services/pantry-pest-control 3.75 s, /contact 2.2 s). Make sure these pages are statically generated or cached on Vercel | 13 |

## Already good (keep it)
- `robots.txt` allows Google, Bing and the AI search crawlers (OAI-SearchBot, PerplexityBot, Claude-SearchBot and others) and blocks only `/admin` and `/api`. `llms.txt` exists.
- Structured data: Organization, LocalBusiness, Service, FAQPage, BreadcrumbList and Article, all valid. No fake rating markup.
- Every page has a self-referencing canonical, one H1 and an Open Graph image. The site works on mobile and the layout doesn't shift (CLS 0).

## AI search (AI Overviews / AI Mode)
AI answers cite pages that are original, specific and trustworthy, so fixes 1, 2, 6 and 7 matter here too. Also:
- Put a direct 2–3 sentence answer at the top of each guide and service section.
- Include concrete facts: prices, treatment steps, re-entry times, warranty terms.
- Keep `llms.txt`'s key facts true. It currently repeats the address and phone that ecofriendlypests.com also uses.

## Do first (order)
1. Decide the business identity: one real address, phone and Business Profile for 24 Pest Control.
2. Redirect 24pestcontrol.in to .com (`in-to-com-redirects.csv`) and file a Change of Address.
3. Rewrite the copied pages in original words, starting with home, the top 6 services, about and the guides. Use real photos.
4. Merge the duplicate service pages and fix the orphan pages.
5. Add authors, dates and `lastmod` values; strengthen the About page and reviews.
6. Add local content to the area pages, or noindex them until it exists.
7. Then the minor fixes.

Measure in Search Console. Google advises waiting at least a week after an update finishes before comparing results, and holiday traffic in late December will distort comparisons.
