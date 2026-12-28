# Retire 24pestcontrol.in into 24pestcontrol.com

Checked against both live sites on 28 Dec 2026. This replaces the week-1 technical changes in `PLAN.md`, which assumed .in would stay a separate site.

## Decision: redirect the .in pages, don't noindex them
.com is the main site, so .in needs no trimmed sitemap and no `noindex`. Each .in URL either redirects to its closest .com page or returns 410 (gone). Adding `noindex` first would only be an extra step that sends Google a mixed signal.

.com's own area pages stay indexed. After the December rewrites, a median of 81% of each page's sentences appear on no other area page (lowest 78%, 76 pages). The 21 Dec audit had measured 2–9%. The method is similar but not identical, and it measures wording, not whether the local claims are true.

## Where things stand
| Check | Result |
|---|---|
| .in | Still live and indexable: 3,621 URLs in its sitemap |
| Redirect map (`in-to-com-redirects.csv`) | Covers all 3,621 URLs, none missing |
| Its 99 target pages on .com | 98 return 200; `/services/home-pest-control` now redirects to `/services/general-pest-control` (201 rows affected) |
| .com code | Rules built (step 2), not deployed |
| .in hosting | Not on Vercel; DNS is at Hostinger |
| .in email | Uses Hostinger mail (MX records), so those records must survive the move |

## Step 1: Correct the redirect rules
Use rules in code, not 3,621 separate entries: Vercel limits config redirects to 1,024.

| .in URL | Result |
|---|---|
| Area with its own .com page (`cockroach-pest-control-andheri`) | 301 to `/pest-control-andheri` |
| Duplicate spelling (`andheri-west`) | 301 to the main area's page if .com has one. **Today's map sends these to a service page or the general list.** |
| Mumbai, Thane, Navi Mumbai or Pune area without a .com page, with a service | 301 to that service page |
| The same areas, no service (`pest-control-alibag`) | 301 to `/service-locations` |
| Far cities (23 areas, 299 URLs: Ahmedabad, Delhi, Chennai…) | **410**. Today's map sends them to Mumbai pages, which Google is likely to treat as soft 404s. |
| 3 junk slugs (`termites-near-me`…), 39 URLs | **410** |
| `pest-control-residential` pages | 301 straight to `/services/general-pest-control` |
| Home, about, services, guides | 301 as in the current map |
| Any other .in URL | 404 |

## Step 2: Code on .com (built and tested locally 28 Dec 2026, not deployed)
- `lib/in-redirects.ts` holds the rules; `proxy.ts` applies them to every path on `24pestcontrol.in` and `www.24pestcontrol.in`.
- `next.config.ts`: its own redirects now skip the .in hosts, because they run before `proxy.ts` and would have added a wrong hop.
- `npm run test:in-redirects` checks every old URL. Local result: 3,283 return 301, 338 return 410 (299 far-city, 39 junk), and all 100 target pages load with no second redirect.
- These rules replace `in-to-com-redirects.csv`. That file is now only the list of old URLs for the test; ignore its `to` column.

## Step 3: Move the domain (owner)
1. Confirm 24pestcontrol.in is verified in Search Console. Prefer DNS verification: an HTML tag or file disappears with the old site.
2. Export the .in Search Console data (Pages, Queries, Links) and keep a copy of the old site.
3. Deploy step 2 to .com.
4. In Vercel, add `24pestcontrol.in` and `www.24pestcontrol.in` to the .com project. **Do not choose "Redirect to another domain":** that would bypass the rules and send old paths to 404s.
5. At Hostinger, change only the web records (A for the root, and `www`) to the values Vercel shows. **Leave the MX and TXT records alone**, or .in email stops working.
6. Test the live domain: `npm run test:in-redirects -- https://24pestcontrol.in`

Rollback: point the web records back to their old values. Don't delete the old site until the test passes.

## Step 4: Tell Google (owner)
1. Search Console → .in property → Settings → **Change of Address** → 24pestcontrol.com.
2. Submit `https://24pestcontrol.com/sitemap.xml` in the .com property.
3. Update the website link to .com on the Google Business Profile, directories and social profiles.
4. Keep the .in domain registered and redirecting for at least a year, ideally for good.

Then check weekly: .in indexed pages should fall and .com should rise. Expect weeks to a few months. Redirects remove the competing site; they don't guarantee rankings.

## Decisions for the owner
- **Far cities:** confirm there is no team in any of the 23. They are listed as wave 4 in `area-decisions.csv`.
- **Mansarovar and Ambawadi** are on that list, but the names may refer to more than one place. If you meant a local area, it should redirect instead: move it from `GONE` to `NO_AREA_PAGE` in `lib/in-redirects.ts`.
