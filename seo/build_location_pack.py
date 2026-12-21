"""Build the SEO pack for all 249 location pages.

Inputs (same folder): area-decisions.csv, location-seo-report.csv (zone shown on the live page),
area-content-inputs.csv (your real local data; a page is marked index only when its row is filled).
Outputs: location-seo-pack.csv / .json (metadata, links, schema per page) and redirects.csv.
"""
import csv, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = "https://24pestcontrol.in"
BRAND = "24pestcontrol"
PHONE = "+91 9424666660"
SERVICES = ["cockroach", "termite", "bed-bugs", "rodent", "mosquito", "lizard", "fly", "spider",
            "wood-borer", "pre-termite", "post-termite", "residential", "commercial"]
COMBO_SERVICES = ["bed-bugs", "cockroach", "commercial", "fly", "lizard", "mosquito", "post-termite",
                  "pre-termite", "residential", "rodent", "spider", "wood-borer"]

DISPLAY = {"bkc": "BKC", "cst": "CST", "jb-nagar": "JB Nagar", "midc": "MIDC", "cbd-belapur": "CBD Belapur",
           "sher-e-punjab-colony-andheri": "Sher-e-Punjab Colony", "samata-nagar-thane": "Samata Nagar",
           "savarkar-nagar-thane": "Savarkar Nagar", "shell-colony-chembur": "Shell Colony",
           "vasai-virar": "Vasai-Virar", "mira-road": "Mira Road", "kondhwa-budruk": "Kondhwa Budruk",
           "wadgaon-budruk": "Wadgaon Budruk", "pimple-saudagar": "Pimple Saudagar", "pimple-gurav": "Pimple Gurav"}

# Zone corrections (current live label -> suggested). VERIFY before publishing.
ZONE_FIX = {
    **{s: "Western Suburbs" for s in "bandra khar pali-hill kalina kherwadi kala-nagar bkc marol sakinaka santacruz goregaon kandivali".split()},
    **{s: "Eastern Suburbs" for s in "bhandup ghatkopar kanjurmarg mulund powai vikhroli nahur kurla tilak-nagar chembur govandi mankhurd deonar trombay-koliwada vidyavihar pant-nagar kannamwar-nagar shell-colony-chembur nehru-nagar".split()},
    "marine-lines": "South Mumbai (SoBo)", "naupada": "Thane & Kalyan", "dadar": "Central Mumbai",
    "chuna-bhatti": "Central Mumbai", "koombarwara": "Central Mumbai",
    "thane": "Thane & Kalyan", "kalyan": "Thane & Kalyan", "dombivli": "Thane & Kalyan",
    **{s: "Vasai-Virar & Palghar" for s in "vasai virar nalasopara naigaon vasai-virar palghar boisar dahanu".split()},
    **{s: "Raigad" for s in "alibag karjat khopoli neral pen roha kolad raigad".split()},
    "hyderabad": "Beyond Mumbai",
}
ZONE_CITY = {"South Mumbai (SoBo)": "Mumbai", "Central Mumbai": "Mumbai", "Western Suburbs": "Mumbai",
             "Eastern Suburbs": "Mumbai", "Thane & Kalyan": "Thane", "Navi Mumbai": "Navi Mumbai",
             "Pune & PCMC": "Pune", "Vasai-Virar & Palghar": "Palghar", "Raigad": "Raigad"}
ZONE_HUB = {"South Mumbai (SoBo)": "/areas/south-mumbai", "Central Mumbai": "/areas/central-mumbai",
            "Western Suburbs": "/areas/western-suburbs", "Eastern Suburbs": "/areas/eastern-suburbs (new hub)",
            "Thane & Kalyan": "/areas/thane-and-kalyan", "Navi Mumbai": "/areas/navi-mumbai",
            "Pune & PCMC": "/areas/pune-and-pcmc", "Vasai-Virar & Palghar": "/areas/vasai-virar-and-palghar (new hub)",
            "Raigad": "/areas/raigad (new hub)", "Beyond Mumbai": "/areas/beyond-mumbai"}

DESC_TEMPLATES = [
    "Pest control in {name}, {city}: cockroach, termite, bed bug and rodent treatment. Free inspection, same-day visits, from ₹1,200. Call {phone}.",
    "Need pest control in {name}? Our {zone} technicians treat cockroaches, termites, bed bugs and rats. Free inspection, from ₹1,200. Call {phone}.",
    "Cockroach, termite and bed bug control for homes and offices in {name}, {city}. Same-day visits, 30-day re-treatment, from ₹1,200.",
    "{name} pest control for flats, societies and shops: cockroaches, termites, rodents, mosquitoes. Free inspection and same-day visits. Call {phone}.",
]

def disp(slug):
    return DISPLAY.get(slug) or " ".join(w.capitalize() for w in slug.split("-"))

def title_for(name, city):
    for t in (f"Pest Control in {name}, {city} from ₹1,200 | {BRAND}",
              f"Pest Control in {name}, {city} | {BRAND}",
              f"Pest Control in {name} | {BRAND}",
              f"{name} Pest Control | {BRAND}"):
        if len(t) <= 60 and (city.lower() not in name.lower() or ", " + city not in t):
            return t
    return f"{name} Pest Control | {BRAND}"[:60]

def main():
    sys.stdout.reconfigure(encoding="utf-8")
    dec = list(csv.DictReader(open(os.path.join(HERE, "area-decisions.csv"), encoding="utf-8")))
    live = {r["area_slug"]: r for r in csv.DictReader(open(os.path.join(HERE, "location-seo-report.csv"), encoding="utf-8"))}
    inputs = {r["area_slug"]: r for r in csv.DictReader(open(os.path.join(HERE, "area-content-inputs.csv"), encoding="utf-8"))}
    required = ["top_3_pests_from_your_job_records", "real_job_1 (date, property, pest, treatment, result)",
                "real_job_2", "review_1 (first name + text, with permission)", "local_problem_notes (monsoon, nullah, market, old wood…)"]
    keep = [r for r in dec if r["wave"] in ("1", "2", "3", "4")]
    zones = {}
    for r in keep:
        s = r["area_slug"]; cur = live.get(s, {}).get("zone_on_page", "")
        if cur not in ZONE_HUB: cur = ""
        zones[s] = (cur, ZONE_FIX.get(s, cur or "Beyond Mumbai"))
    by_zone = {}
    for s, (_, z) in zones.items(): by_zone.setdefault(z, []).append(s)

    pack, redirects = [], []
    for i, r in enumerate(keep):
        s = r["area_slug"]; name = disp(s); cur, zone = zones[s]
        city = ZONE_CITY.get(zone, name)
        ready = all(inputs.get(s, {}).get(k, "").strip() for k in required)
        peers = sorted(by_zone[zone]); j = peers.index(s)
        nearby = [p for p in (peers[j+1:] + peers[:j])][:6]
        url = f"{SITE}/locations/pest-control-{s}"
        fmt = lambda t: t.format(name=name, city=city, zone=zone, phone=PHONE).replace(f"{name}, {name}", name)
        desc = fmt(DESC_TEMPLATES[i % len(DESC_TEMPLATES)])
        if len(desc) > 158: desc = fmt(DESC_TEMPLATES[2])
        place = {"@type": "Place", "name": f"{name}, {city}" if city != name else name}
        if city != name: place["containedInPlace"] = {"@type": "City", "name": city}
        schema = {"@context": "https://schema.org", "@graph": [
            {"@type": "Service", "@id": url + "#service", "name": f"Pest control in {name}",
             "serviceType": "Pest control", "provider": {"@id": SITE + "/#business"}, "areaServed": place, "url": url,
             "hasOfferCatalog": {"@type": "OfferCatalog", "name": f"Pest control services in {name}",
                                 "itemListElement": [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": sv.replace('-', ' ').title() + " control",
                                                      "url": f"{url}#{sv}"}} for sv in SERVICES]}},
            {"@type": "BreadcrumbList", "itemListElement": [
                {"@type": "ListItem", "position": 1, "name": "Home", "item": SITE + "/"},
                {"@type": "ListItem", "position": 2, "name": zone, "item": SITE + ZONE_HUB[zone].split(" ")[0]},
                {"@type": "ListItem", "position": 3, "name": name, "item": url}]}]}
        pack.append({
            "area_slug": s, "url": url, "wave": r["wave"], "display_name": name,
            "zone_live": cur, "zone_suggested": zone, "zone_changed": "VERIFY" if cur != zone else "",
            "city": city, "title": title_for(name, city), "meta_description": desc,
            "h1": f"Pest Control in {name}", "canonical": url,
            "robots": "index, follow" if ready else "noindex, follow",
            "in_sitemap": "yes" if ready else "no (fill area-content-inputs.csv)",
            "hub": ZONE_HUB[zone], "nearby_links": " ".join(f"/locations/pest-control-{p}" for p in nearby),
            "service_section_ids": " ".join("#" + sv for sv in SERVICES),
            "schema_jsonld": json.dumps(schema, ensure_ascii=False)})
        for sv in COMBO_SERVICES:
            redirects.append([f"/locations/{sv}-pest-control-{s}", f"/locations/pest-control-{s}#{sv}", 301])

    for r in dec:
        s = r["area_slug"]
        if r["status"].startswith("301"):
            tgt = r["redirect_target"]
            redirects.append([f"/locations/pest-control-{s}", tgt, 301])
            for sv in COMBO_SERVICES:
                if tgt.startswith("/areas/"):
                    redirects.append([f"/locations/{sv}-pest-control-{s}", f"/services/pest-control-{sv}", 301])
                else:
                    redirects.append([f"/locations/{sv}-pest-control-{s}", f"{tgt}#{sv}", 301])
        elif r["status"].startswith("410"):
            redirects.append([f"/locations/pest-control-{s}", "", 410])
            for sv in COMBO_SERVICES:
                redirects.append([f"/locations/{sv}-pest-control-{s}", "", 410])

    cols = list(pack[0].keys())
    with open(os.path.join(HERE, "location-seo-pack.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, cols); w.writeheader(); w.writerows(pack)
    json.dump(pack, open(os.path.join(HERE, "location-seo-pack.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    with open(os.path.join(HERE, "redirects.csv"), "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["from", "to", "status"]); w.writerows(redirects)
    print(len(pack), "pages;", sum(p["robots"].startswith("index") for p in pack), "ready to index;",
          sum(1 for p in pack if p["zone_changed"]), "zone changes to verify;", len(redirects), "redirect rules")
    print("max title", max(len(p["title"]) for p in pack), "| max desc", max(len(p["meta_description"]) for p in pack),
          "| dup titles", len(pack) - len({p["title"] for p in pack}), "| dup descs", len(pack) - len({p["meta_description"] for p in pack}))

if __name__ == "__main__":
    main()
