"""SEO readiness check for every 24pestcontrol.in location page.

Usage:
    python check_locations.py                  # fetch live pages, write report
    python check_locations.py --cache DIR      # reuse/save downloaded HTML in DIR

Reads area-decisions.csv (same folder) for the list of locations and writes
location-seo-report.csv plus a summary to the terminal. Re-run after each change.
"""
import argparse, concurrent.futures, csv, html, json, os, re, sys, urllib.request
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = "https://24pestcontrol.in"
MIN_WORDS = 600          # main-content words on the page
MIN_UNIQUE = 0.40        # share of the page's sentences found on no other location page

def fetch(slug, cache):
    path = os.path.join(cache, f"{slug}.html") if cache else None
    if path and os.path.exists(path):
        return 200, open(path, encoding="utf-8", errors="ignore").read()
    req = urllib.request.Request(f"{SITE}/locations/pest-control-{slug}",
                                 headers={"User-Agent": "Mozilla/5.0 (seo-audit)", "Accept-Encoding": "identity"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            body = r.read().decode("utf-8", "ignore"); code = r.status
    except urllib.error.HTTPError as e:
        return e.code, ""
    except Exception:
        return 0, ""
    if path:
        open(path, "w", encoding="utf-8").write(body)
    return code, body

def first(pattern, s):
    m = re.search(pattern, s, re.I | re.S)
    return html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip() if m else ""

def name_of(slug):
    return " ".join(w.capitalize() for w in slug.split("-"))

def analyse(slug, s):
    name = name_of(slug)
    body = re.sub(r"<(script|style|noscript)[^>]*>.*?</\1>", " ", s, flags=re.S | re.I)
    main = re.search(r"<main[^>]*>(.*?)</main>", body, re.S | re.I)
    main = main.group(1) if main else body
    main = re.sub(r"<(header|footer|nav)[^>]*>.*?</\1>", " ", main, flags=re.S | re.I)
    text = html.unescape(re.sub(r"<[^>]+>", " ", main))
    words = text.split()
    # sentences with the location name masked, for cross-page duplication
    masked = re.sub(re.escape(name), "@", " ".join(words), flags=re.I)
    sents = {x.strip().lower() for x in re.split(r"(?<=[.!?])\s+", masked) if len(x.split()) >= 6}
    schemas = []
    for blk in re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', s, re.S | re.I):
        try:
            schemas.append(json.loads(blk))
        except Exception:
            schemas.append(None)
    flat = json.dumps([x for x in schemas if x])
    imgs = re.findall(r"<img[^>]*>", s, re.I)
    loc_links = set(re.findall(r'href="(?:https://24pestcontrol\.in)?(/locations/pest-control-[a-z0-9-]+)"', s))
    loc_links.discard(f"/locations/pest-control-{slug}")
    return {
        "title": first(r"<title[^>]*>(.*?)</title>", s),
        "desc": html.unescape((re.search(r'name="description"\s+content="([^"]*)"', s) or [None, ""])[1]),
        "h1s": [html.unescape(re.sub(r"<[^>]+>", "", h)).strip() for h in re.findall(r"<h1[^>]*>(.*?)</h1>", s, re.S | re.I)],
        "canonical": (re.search(r'rel="canonical"\s+href="([^"]*)"', s) or [None, ""])[1],
        "robots": (re.search(r'name="robots"\s+content="([^"]*)"', s) or [None, "index, follow (default)"])[1],
        "words": len(words), "sents": sents,
        "schema_ok": bool(schemas) and None not in schemas,
        "area_served": name.lower() in flat.lower() and "areaServed" in flat,
        "fake_rating": "aggregateRating" in flat or "ratingValue" in flat,
        "img_no_alt": sum(1 for i in imgs if not re.search(r'alt="[^"]+"', i)),
        "loc_links": len(loc_links), "name": name,
        "zone": first(r'name="description"\s+content="[^"]*? in [^,]+, ([^"]+?) for ', s),
    }

def main():
    ap = argparse.ArgumentParser(); ap.add_argument("--cache"); a = ap.parse_args()
    if a.cache: os.makedirs(a.cache, exist_ok=True)
    rows = [r for r in csv.DictReader(open(os.path.join(HERE, "area-decisions.csv"), encoding="utf-8")) if r["wave"] in ("1", "2", "3", "4")]
    slugs = [r["area_slug"] for r in rows]; wave = {r["area_slug"]: r["wave"] for r in rows}
    with concurrent.futures.ThreadPoolExecutor(4) as ex:
        pages = dict(zip(slugs, ex.map(lambda s: fetch(s, a.cache), slugs)))
    data = {s: analyse(s, b) for s, (c, b) in pages.items() if c == 200}
    sent_count = Counter(x for d in data.values() for x in d["sents"])
    titles = Counter(d["title"] for d in data.values()); descs = Counter(d["desc"] for d in data.values())
    out, fails = [], Counter()
    for s in slugs:
        code = pages[s][0]
        if s not in data:
            out.append([s, wave[s], code, "", "", "", "", "", "", "", "FAIL: page not reachable"]); fails["not reachable"] += 1; continue
        d = data[s]; issues = []
        uniq = sum(1 for x in d["sents"] if sent_count[x] == 1) / max(1, len(d["sents"]))
        if not d["title"] or not 30 <= len(d["title"]) <= 65: issues.append(f"title length {len(d['title'])} (aim 30-65)")
        if titles[d["title"]] > 1: issues.append("title duplicated")
        if d["name"].lower() not in d["title"].lower(): issues.append("area missing from title")
        if not 70 <= len(d["desc"]) <= 160: issues.append(f"description length {len(d['desc'])} (aim 70-160)")
        if descs[d["desc"]] > 1: issues.append("description duplicated")
        if len(d["h1s"]) != 1: issues.append(f"{len(d['h1s'])} H1s")
        elif d["name"].lower() not in d["h1s"][0].lower(): issues.append("area missing from H1")
        if d["canonical"].rstrip("/") != f"{SITE}/locations/pest-control-{s}": issues.append("canonical not self")
        if "noindex" in d["robots"]: issues.append("noindex")
        if not d["schema_ok"]: issues.append("schema missing/invalid")
        elif not d["area_served"]: issues.append("schema areaServed lacks this area")
        if d["fake_rating"]: issues.append("rating schema present (needs real reviews)")
        if d["img_no_alt"]: issues.append(f"{d['img_no_alt']} images without alt")
        if d["loc_links"] < 4: issues.append(f"only {d['loc_links']} links to other locations")
        if d["words"] < MIN_WORDS: issues.append(f"{d['words']} words (<{MIN_WORDS})")
        if uniq < MIN_UNIQUE: issues.append(f"unique content {uniq:.0%} (<{MIN_UNIQUE:.0%})")
        for i in issues: fails[re.sub(r"\d+%?", "N", i.split(" (")[0])] += 1
        out.append([s, wave[s], code, d["title"], len(d["desc"]), d["zone"], d["words"], f"{uniq:.0%}", d["loc_links"],
                    "READY" if not issues else "NOT READY", "; ".join(issues)])
    rep = os.path.join(HERE, "location-seo-report.csv")
    with open(rep, "w", newline="", encoding="utf-8") as f:
        w = csv.writer(f); w.writerow(["area_slug", "wave", "http", "title", "desc_len", "zone_on_page", "words", "unique_content", "links_to_other_locations", "verdict", "issues"]); w.writerows(out)
    ready = sum(1 for r in out if r[9] == "READY")
    print(f"{ready}/{len(out)} location pages READY. Report: {rep}")
    for k, v in fails.most_common(): print(f"  {v:4d}  {k}")

if __name__ == "__main__":
    main()
