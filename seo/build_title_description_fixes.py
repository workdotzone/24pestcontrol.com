"""Shorten every too-long page title (> 60 chars) and meta description (> 160 chars) on 24pestcontrol.in.

Input:  all-pages-technical-check.csv  (live crawl of every sitemap URL)
Output: title-description-fixes.csv    (only the pages that change: old and new values side by side)
"""
import csv, os, re, sys
from collections import Counter

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = "https://24pestcontrol.in"
BRAND = "24pestcontrol"
T_MAX, D_MAX = 60, 160

# Hand-written replacements for the main pages (path -> (title or None, description or None)).
MANUAL = {
    "/": ("Pest Control in Mumbai from ₹1,200 | 24pestcontrol", None),
    "/services": ("Pest Control Services in Mumbai from ₹1,200 | 24pestcontrol",
                  "Pest control in Mumbai, Thane & Navi Mumbai from ₹1,200: cockroach, termite, bed bug, rodent and mosquito treatment. Free inspection, same-day service."),
    "/locations": ("Pest Control Areas: Mumbai, Thane & Navi Mumbai",
                   "24pestcontrol serves Mumbai, Thane, Navi Mumbai, Pune and nearby areas, including Andheri, Bandra, Borivali, Powai and Vashi. Same-day visits available."),
    "/pricing": (None, "Pest control charges in Mumbai by service and flat size: cockroach, bed bug, termite, mosquito and rodent prices. Free inspection, quote before work."),
    "/pest-guide": (None, "Free Mumbai pest guide: identify cockroaches, bed bugs, termites, mosquitoes, rats and ants, spot the signs early and learn which treatments work."),
    "/services/pest-control-cockroach": ("Cockroach Control in Mumbai from ₹1,500 | 24pestcontrol",
                                         "Cockroach control in Mumbai from ₹1,500: gel bait and crack treatment for German and American cockroaches. Same-day service, 30-day re-treatment."),
    "/services/pest-control-wood-borer": (None, "Wood borer control in Mumbai, Thane & Navi Mumbai from ₹1,800. Low-odour treatment, same-day slots, free inspection and 30-day re-treatment."),
    "/services/pest-control-pre-termite": (None, "Pre-construction termite treatment in Mumbai, Thane & Navi Mumbai from ₹3,500. Soil treatment before the slab is cast. Free site inspection."),
    "/services/pest-control-commercial": ("Commercial Pest Control Mumbai from ₹5,000 | 24pestcontrol",
                                          "Commercial pest control for offices, shops and restaurants in Mumbai, Thane & Navi Mumbai from ₹5,000. Low-odour treatment, free inspection."),
    "/services/pest-control-residential": ("Home Pest Control in Mumbai from ₹2,500 | 24pestcontrol",
                                           "Home pest control for flats and bungalows in Mumbai, Thane & Navi Mumbai from ₹2,500. Low-odour treatment, same-day slots, 30-day re-treatment."),
    "/services/pest-control-bed-bugs": (None, "Bed bug treatment in Mumbai from ₹3,000 for mattresses, beds and sofas, with a follow-up visit and 30-day re-treatment. Free inspection."),
    "/services/pest-control-post-termite": ("Anti-Termite Treatment in Mumbai from ₹2,500 | 24pestcontrol",
                                            "Anti-termite treatment for Mumbai homes from ₹2,500: drilling, soil injection and wall-void treatment for mud tubes and damaged woodwork. Free inspection."),
    "/pest-guide/cockroaches": ("Cockroaches in Mumbai: Identify & Control | 24pestcontrol", None),
    "/pest-guide/cockroaches/get-rid": ("How to Get Rid of Cockroaches at Home | 24pestcontrol",
                                        "How to get rid of cockroaches at home in Mumbai: cut water and food sources, seal hiding spots, use gel bait correctly and know when to call a pro."),
    "/pest-guide/bed-bugs": ("Bed Bugs in Mumbai: Identify & Control | 24pestcontrol", None),
    "/pest-guide/termites": ("Termites in Mumbai: Identify & Control | 24pestcontrol", None),
    "/pest-guide/mosquitoes": ("Mosquitoes in Mumbai: Identify & Control | 24pestcontrol",
                               "Mumbai's monsoon turns uncovered containers, blocked gutters and unused tanks into mosquito breeding spots. How to find them and protect your family."),
    "/pest-guide/mosquitoes/get-rid": ("How to Get Rid of Mosquitoes in Mumbai Flats | 24pestcontrol", None),
    "/pest-guide/rats-and-mice": ("Rats & Mice in Mumbai: Identify & Control | 24pestcontrol",
                                  "Rats and mice spoil food, chew wiring and plumbing, and breed fast. How to spot the signs early in Mumbai homes and what control actually works."),
    "/pest-guide/rats-and-mice/get-rid": ("How to Get Rid of Rats at Home Safely | 24pestcontrol",
                                          "How to get rid of rats and mice at home in Mumbai: remove food, seal entry gaps, set traps safely and know when to call a professional."),
    "/pest-guide/ants": ("Ants in Mumbai: Identify & Control | 24pestcontrol", None),
    "/pest-guide/ants/get-rid": ("Get Rid of Ants at Home: Bait vs Spray | 24pestcontrol", None),
    "/pest-guide/wood-borer": ("Wood Borer Treatment: Signs & Solutions | 24pestcontrol",
                               "Wood borer guide for Mumbai homes: spot tiny holes and yellow powder, know which furniture is at risk, stop re-infestation and tell borers from termites."),
    "/pest-guide/pre-construction-termite-treatment": ("Pre-Construction Termite Treatment Guide | 24pestcontrol",
                                                       "Pre-construction anti-termite treatment explained: when it is done, why it matters and what to ask your contractor before the slab is cast."),
    "/pest-guide/lizards": (None, "How to get rid of lizards at home: why they come indoors, how to keep them out of the kitchen, cut the insects they eat and remove them humanely."),
    "/pest-guide/spiders": (None, "How to get rid of spiders at home: why they move indoors, where webs build up, simple cleaning and sealing steps, and when to call a professional."),
    "/pest-guide/restaurant-pest-control": ("Restaurant Pest Control in Mumbai: Guide | 24pestcontrol",
                                            "Pest control for Mumbai restaurants and commercial kitchens: common pests, daily habits that prevent them and what a regular service plan covers."),
    "/pest-guide/rats-in-false-ceiling": ("Rats in False Ceilings & Kitchen Ducts | 24pestcontrol",
                                          "Scratching above the ceiling at night? How rats reach false ceilings and kitchen ducts in Mumbai flats, the signs to check and how to block them."),
    "/pest-guide/pests-after-renovation": (None, "Why cockroaches, termites and rodents appear after a flat renovation, what to check before and after the work, and the right time to plan treatment."),
    "/pest-guide/drain-flies-vs-fruit-flies": ("Drain Flies vs Fruit Flies: How to Tell | 24pestcontrol",
                                               "Small flies in your bathroom or kitchen? How to tell drain flies from fruit flies, where each breeds in Mumbai homes and the cleaning that stops them."),
    "/pest-guide/booklice-damp-walls": ("Tiny Bugs on Damp Walls: Booklice? | 24pestcontrol", None),
}

def area_title(name):
    return f"{name}: Pest Control by Area | {BRAND}"

def area_desc(name, n):
    return (f"Pest control across {name}: {n} localities with same-day visits, licensed technicians "
            f"and a 30-day guarantee. Pick your area for local prices.")

def shorten_title(t):
    """Try progressively shorter forms of 'Head | From ₹N | 24pestcontrol'."""
    parts = [p.strip() for p in t.split(" | ")]
    brand = parts[-1] if parts[-1] == BRAND else None
    head = parts[0]
    mids = parts[1:-1] if brand else parts[1:]
    price = next((m for m in mids if m.startswith("From ₹")), None)
    head_nocity = re.sub(r",\s+[^,]+$", "", head)               # drop ", Mumbai" / ", Navi Mumbai"
    head_noparen = re.sub(r"\s*\([^)]*\)", "", head)            # drop "(East & West)"
    cands = []
    for h in dict.fromkeys([head, head_noparen, head_nocity, re.sub(r",\s+[^,]+$", "", head_noparen)]):
        if price:
            cands.append(f"{h} from {price[5:]} | {BRAND}")
        cands.append(f"{h} | {BRAND}")
    for h in dict.fromkeys([head, head_noparen, head_nocity]):
        if price:
            cands.append(f"{h} from {price[5:]}")
        cands.append(h)
    return next((c for c in cands if len(c) <= T_MAX), cands[-1][:T_MAX])

def main():
    sys.stdout.reconfigure(encoding="utf-8")
    rows = list(csv.DictReader(open(os.path.join(HERE, "all-pages-technical-check.csv"), encoding="utf-8")))
    new = {}
    for r in rows:
        path = r["url"].replace(SITE, "") or "/"
        t, d = r["title"], r["desc"]
        nt, nd = t, d
        if path in MANUAL:
            mt, md = MANUAL[path]
            nt, nd = mt or t, md or d
        elif path.startswith("/areas/"):
            m = re.match(r"Pest Control in (.+?) — (\d+) Areas", t)
            if m:
                name = m.group(1).replace("Areas Beyond Mumbai", "Beyond Mumbai")
                nt = area_title(name) if len(area_title(name)) <= T_MAX else f"Pest Control: {name} | {BRAND}"
                nd = area_desc(name, m.group(2))
        elif len(t) > T_MAX:
            nt = shorten_title(t)
        if len(nd) > D_MAX:
            print("STILL LONG DESC:", path, len(nd))
        new[r["url"]] = (nt, nd)
    # uniqueness check across the whole site
    tc = Counter(v[0] for v in new.values()); dc = Counter(v[1] for v in new.values())
    out = []
    for r in rows:
        nt, nd = new[r["url"]]
        if (nt, nd) != (r["title"], r["desc"]):
            out.append([r["url"], r["kind"], r["title"], len(r["title"]), nt, len(nt),
                        r["desc"] if nd != r["desc"] else "(unchanged)", len(r["desc"]),
                        nd if nd != r["desc"] else "(unchanged)", len(nd)])
    with open(os.path.join(HERE, "title-description-fixes.csv"), "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f)
        w.writerow(["url", "page_type", "old_title", "old_title_len", "new_title", "new_title_len",
                    "old_description", "old_desc_len", "new_description", "new_desc_len"])
        w.writerows(out)
    long_t = [u for u, v in new.items() if len(v[0]) > T_MAX]
    long_d = [u for u, v in new.items() if len(v[1]) > D_MAX]
    dup_t = sum(c for c in tc.values() if c > 1); dup_d = sum(c for c in dc.values() if c > 1)
    print(f"{len(out)} pages changed | titles still > {T_MAX}: {len(long_t)} | descriptions still > {D_MAX}: {len(long_d)} "
          f"| pages sharing a title: {dup_t} | pages sharing a description: {dup_d}")
    for u in long_t[:5]: print("  long title:", u, new[u][0])
    for t, c in tc.items():
        if c > 1: print("  shared title:", c, t)

if __name__ == "__main__":
    main()
