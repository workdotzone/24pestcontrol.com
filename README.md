# 24pestcontrol.com: SEO work

SEO audit, plans and ready-made fixes for **24 Pest Control** (https://24pestcontrol.com).

## Start here
| File | What it is |
|---|---|
| [`seo/COM-FULL-AUDIT-2026-12-21.md`](seo/COM-FULL-AUDIT-2026-12-21.md) | Full SEO audit of 24pestcontrol.com (21 Dec 2026), checked against Google's December 2026 core and spam updates |
| [`seo/SEPARATION-PLAN.md`](seo/SEPARATION-PLAN.md) | How to make 24 Pest Control clearly separate from Eco-Friendly Pests |
| [`seo/business-details/BUSINESS-DETAILS.md`](seo/business-details/BUSINESS-DETAILS.md) | Official name, address, phone and email to use everywhere |
| [`seo/business-details/schema-24pestcontrol.json`](seo/business-details/schema-24pestcontrol.json) | Ready Organization and LocalBusiness JSON-LD |
| [`seo/in-to-com-redirects.csv`](seo/in-to-com-redirects.csv) | 301 map from all 3,621 24pestcontrol.in URLs to 24pestcontrol.com |
| [`seo/com-audit-2026-12-21/`](seo/com-audit-2026-12-21) | Page-by-page crawl data (pages.csv, links.csv, summary.json) |

## Re-run the audit
```bash
python seo/com_full_audit.py seo/com-audit-new
```

The files about 24pestcontrol.in (`PLAN.md`, `area-*.csv`, `location-*`, `title-description-fixes.csv`, `redirects.csv`) are from the earlier audit of the old .in site. They are kept for reference.
