# 24pestcontrol.com: SEO check and fix list (10 Dec 2026)

24pestcontrol.com is the main website. It is a Next.js site on Vercel. Its GitHub repository is not public; find its name in Vercel → Project → Settings → Git.

The full results for every page are in `com-all-pages-check.csv`: 148 pages (23 main pages, 49 service pages, 76 area pages).

## Already good
- Every page loads, its canonical tag points to itself, it has one H1, and no page is noindexed.
- Titles and descriptions fit Google's length limits (one exception below).
- Valid structured data on every page: Organization, LocalBusiness, Service, FAQ and Breadcrumb. No fake ratings.
- 1,400–2,800 words on service and guide pages.
- `robots.txt` allows search engines and blocks only `/admin` and `/api`.

## Fix list, most important first

### 1. Business identity is shared with another website (highest risk)
The **address** (D.N. Dube Road, Ratan Nagar, Dahisar East) and the **phone** (+91 94533 94533) in the schema and on the pages are the same ones ecofriendlypests.com uses. The client logo images also load from the Eco-Friendly Pests image folder (`ik.imagekit.io/.../eco_friendly_pests/...`). Meanwhile 24pestcontrol.in shows a third set of details: an Andheri West address and +91 9424666660.

To Google, two brands with one address and phone look like the same business listed twice. Google Business Profile rules forbid that, and it holds back both sites in local results.
- Decide the one true address and phone for 24 Pest Control, and use them on the site, in the schema, on the Business Profile and in directories.
- Show only client logos that are genuinely 24 Pest Control's own clients, uploaded to this site's own image folder.

### 2. Two websites for one business
24pestcontrol.in is still live, with 3,621 pages that compete with .com. **301-redirect the whole .in site to .com.** `in-to-com-redirects.csv` maps all 3,621 .in URLs to the closest .com page, and every target exists on .com.
- Lovable can't serve page-by-page redirects well. The simplest route is to point the 24pestcontrol.in domain at the Vercel project, then add the redirect rules in the .com code (Next.js `redirects`, or `proxy.ts` with a host check).
- Then, in Google Search Console, use **Change of Address** from .in to .com.

### 3. Area pages repeat the same text (76 pages)
Only 2–12% of each area page's sentences appear on no other area page (median 5%). This is the same doorway-page pattern found on the .in site. Each area page needs real local content: actual jobs in that area, reviews from customers there, and the common pests and building types (see `area-content-inputs.csv`).

### 4. Duplicate service pages competing with each other (about 22 pages)
Pick one page per service and 301 the others to it:

| Keep | Redirect these into it |
|---|---|
| /services/fly-control | /services/fly-pest-control, /fly-pest-control |
| /services/spider-control | /services/spider-pest-control, /spider-pest-control |
| /services/lizard-control | /services/lizard-pest-control, /lizard-pest-control |
| /services/beehive-wasp-removal | /services/honey-bee-control, /honey-bee-control |
| /services/tick-and-flea-control | /services/dog-ticks-control, /dog-ticks-control, /services/flea-control |
| /services/home-pest-control | /home-pest-control |
| /services/general-pest-control | /services/pest-control (same title today) |
| /services/herbal-pest-control | /herbal-pest-control |
| /services/commercial-pest-control | /commercial-pest-control |
| /services/bird-netting-control | /services/bird-proofing-control |
| /services/stored-product-pest-control | /services/pantry-pest-control |

Remove the redirected pages from the sitemap and from internal links.

### 5. Small fixes
- **Duplicate title:** `/` and `/services` both use "Pest Control Services in Mumbai | 24 Pest Control". Suggested home title: "24 Pest Control: Pest Control in Mumbai, Thane & Navi Mumbai" (58 characters).
- **Title too long:** `/pest-control-service-areas` is 62 characters. Suggested: "Pest Control Service Areas: Mumbai, Thane & Pune" (48).
- **Cut-off titles:** guide titles are shortened with "…" (for example "How to Get Rid of Ants in the Kitchen… | 24 Pest Control"). Write complete short titles instead of cutting them.
- **Images without alt text:** 6 client logos on most pages (142 pages affected). Add alt text such as "Sonata, a client of 24 Pest Control", but only for real clients (see fix 1).
- **Check the ₹ sign in the `priceRange` schema.** It printed as `â‚¹â‚¹` in my check, which may be my terminal or an encoding bug. Verify it in Google's Rich Results Test.

## Off-site (no code)
- **Google Business Profile:** one profile, with the one true address and phone. Then collect real reviews.
- **Directories:** Justdial, Sulekha, IndiaMART, Bing Places and Apple Business Connect, with the same name, address and phone everywhere.
- **Search Console:** verify 24pestcontrol.com, submit `/sitemap.xml`, and after the redirects are live, file the Change of Address from .in.
