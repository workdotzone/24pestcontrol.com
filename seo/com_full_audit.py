"""Full crawl + SEO checks for https://24pestcontrol.com

Usage: python com_full_audit.py OUTPUT_DIR
Writes pages.csv, links.csv, summary.json into OUTPUT_DIR.
"""
import concurrent.futures, csv, html, json, os, re, sys, time, urllib.error, urllib.parse, urllib.request
from collections import Counter, defaultdict

SITE = "https://24pestcontrol.com"
HOST = "24pestcontrol.com"
UA = {"User-Agent": "Mozilla/5.0 (compatible; seo-audit)", "Accept-Encoding": "identity"}
MAX_PAGES = 800


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None


opener = urllib.request.build_opener(NoRedirect)


def fetch(url):
    """Return (status, location, headers, body, seconds) without following redirects."""
    t = time.time()
    try:
        r = opener.open(urllib.request.Request(url, headers=UA), timeout=40)
        body = r.read().decode("utf-8", "ignore")
        return r.status, "", dict(r.headers), body, time.time() - t
    except urllib.error.HTTPError as e:
        return e.code, e.headers.get("Location", ""), dict(e.headers), "", time.time() - t
    except Exception as e:
        return 0, "", {}, str(e), time.time() - t


def norm(href, base):
    if not href or href.startswith(("mailto:", "tel:", "javascript:", "#", "data:", "whatsapp:", "sms:")):
        return None
    u = urllib.parse.urljoin(base, html.unescape(href))
    p = urllib.parse.urlsplit(u)
    if p.scheme not in ("http", "https"):
        return None
    return urllib.parse.urlunsplit((p.scheme, p.netloc.lower(), p.path or "/", p.query, ""))


def first(pat, s):
    m = re.search(pat, s, re.I | re.S)
    return html.unescape(re.sub(r"<[^>]+>", "", m.group(1))).strip() if m else ""


def text_of(fragment):
    return html.unescape(re.sub(r"<[^>]+>", " ", fragment))


def analyse(url, s, headers, secs):
    body = re.sub(r"<(script|style|noscript|svg)[^>]*>.*?</\1>", " ", s, flags=re.S | re.I)
    m = re.search(r"<main[^>]*>(.*?)</main>", body, re.S | re.I)
    main = m.group(1) if m else body
    main_words = text_of(main).split()
    lds, ld_err = [], 0
    for b in re.findall(r'<script[^>]+application/ld\+json[^>]*>(.*?)</script>', s, re.S | re.I):
        try:
            lds.append(json.loads(b))
        except Exception:
            ld_err += 1
    ldtxt = json.dumps(lds, ensure_ascii=False)
    types = sorted(set(re.findall(r'"@type": "([^"]+)"', ldtxt)) | set(t for lst in re.findall(r'"@type": \[([^\]]+)\]', ldtxt) for t in re.findall(r'"([^"]+)"', lst)))
    imgs = re.findall(r"<img\b[^>]*>", s, re.I)
    img_srcs = [first(r'src="([^"]*)"', i) or first(r'srcset="([^" ,]*)', i) for i in imgs]
    links = [norm(h, url) for h in re.findall(r'<a\b[^>]*href="([^"]*)"', s, re.I)]
    links = [l for l in links if l]
    internal = [l for l in links if urllib.parse.urlsplit(l).netloc in (HOST, "www." + HOST)]
    external = [l for l in links if l not in internal]
    visible = text_of(body)
    return {
        "url": url,
        "seconds": round(secs, 2),
        "html_kb": round(len(s) / 1024),
        "lang": first(r'<html[^>]*lang="([^"]*)"', s),
        "viewport": bool(re.search(r'name="viewport"', s)),
        "title": first(r"<title[^>]*>(.*?)</title>", s),
        "desc": html.unescape((re.search(r'<meta[^>]+name="description"[^>]+content="([^"]*)"', s) or [None, ""])[1]),
        "canonical": (re.search(r'<link[^>]+rel="canonical"[^>]+href="([^"]*)"', s) or [None, ""])[1],
        "robots_meta": (re.search(r'<meta[^>]+name="robots"[^>]+content="([^"]*)"', s) or [None, ""])[1],
        "x_robots": headers.get("X-Robots-Tag", headers.get("x-robots-tag", "")),
        "og_title": bool(re.search(r'property="og:title"', s)),
        "og_image": (re.search(r'property="og:image"[^>]+content="([^"]*)"', s) or [None, ""])[1],
        "h1": [first(r"(.*)", h) for h in re.findall(r"<h1[^>]*>(.*?)</h1>", s, re.S | re.I)],
        "h2_count": len(re.findall(r"<h2[\s>]", s, re.I)),
        "words": len(main_words),
        "main_text": " ".join(main_words),
        "img_count": len(imgs),
        "img_no_alt": sum(1 for i in imgs if not re.search(r'\balt="[^"]+"', i)),
        "img_no_dims": sum(1 for i in imgs if not (re.search(r'\bwidth=', i) and re.search(r'\bheight=', i))),
        "img_external_hosts": sorted({urllib.parse.urlsplit(x).netloc for x in img_srcs if x.startswith("http") and HOST not in x}),
        "img_srcs_sample": [x for x in img_srcs if x][:40],
        "internal_links": sorted(set(internal)),
        "external_links": sorted(set(external)),
        "schema_types": types,
        "schema_errors": ld_err,
        "schema_has_rating": "ratingValue" in ldtxt or "aggregateRating" in ldtxt,
        "date_published": (re.search(r'"datePublished": "([^"]+)"', ldtxt) or [None, ""])[1],
        "date_modified": (re.search(r'"dateModified": "([^"]+)"', ldtxt) or [None, ""])[1],
        "author": (re.search(r'"author": \{[^}]*"name": "([^"]+)"', ldtxt) or [None, ""])[1],
        "visible_dates": sorted(set(re.findall(r"(?:Updated|Last updated|Published|Reviewed)[^<]{0,40}?20\d\d", visible, re.I)))[:3],
        "phones": sorted(set(re.sub(r"\D", "", p)[-10:] for p in re.findall(r"tel:([+\d\-\s()]+)", s))),
        "phones_schema": sorted(set(re.sub(r"\D", "", p)[-10:] for p in re.findall(r'"telephone": "([^"]+)"', ldtxt))),
        "addresses_schema": sorted(set(re.findall(r'"streetAddress": "([^"]+)"', ldtxt))),
        "faq_count": ldtxt.count('"@type": "Question"'),
        "wa_links": len(re.findall(r'wa\.me|api\.whatsapp', s)),
        "form": bool(re.search(r"<form\b", s, re.I)),
    }


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    sys.stdout.reconfigure(encoding="utf-8")
    # sitemaps
    sm_urls, sm_lastmod, sm_files = [], {}, []
    st, _, _, idx, _ = fetch(SITE + "/sitemap.xml")
    children = re.findall(r"<sitemap>\s*<loc>([^<]+)</loc>", idx) or [SITE + "/sitemap.xml"]
    for c in children:
        cst, _, _, x, _ = fetch(c.strip())
        sm_files.append((c, cst, x.count("<url>")))
        for blk in re.findall(r"<url>(.*?)</url>", x, re.S):
            loc = first(r"<loc>(.*?)</loc>", blk)
            sm_urls.append(loc)
            sm_lastmod[loc] = first(r"<lastmod>(.*?)</lastmod>", blk)
    sm_set = set(sm_urls)
    # BFS crawl
    seen, queue, pages, status = set(), [SITE + "/"] + sm_urls, {}, {}
    redirects, inbound = {}, defaultdict(set)
    while queue and len(seen) < MAX_PAGES:
        batch = []
        while queue and len(batch) < 24:
            u = queue.pop(0)
            if u not in seen:
                seen.add(u); batch.append(u)
        with concurrent.futures.ThreadPoolExecutor(6) as ex:
            res = list(ex.map(fetch, batch))
        for u, (c, loc, hd, s, secs) in zip(batch, res):
            status[u] = c
            if c in (301, 302, 307, 308):
                redirects[u] = (c, urllib.parse.urljoin(u, loc))
                tgt = norm(loc, u)
                if tgt and HOST in tgt and tgt not in seen:
                    queue.append(tgt)
                continue
            if c != 200 or "text/html" not in hd.get("Content-Type", hd.get("content-type", "text/html")):
                continue
            pages[u] = analyse(u, s, hd, secs)
            for l in pages[u]["internal_links"]:
                inbound[l].add(u)
                if l not in seen and not re.search(r"\.(pdf|jpg|jpeg|png|webp|svg|gif|xml|txt|ico)$", l, re.I) and "/admin" not in l and "/api/" not in l:
                    queue.append(l)
    # page-level analysis
    title_c = Counter(p["title"] for p in pages.values())
    desc_c = Counter(p["desc"] for p in pages.values())
    sent_pages = defaultdict(set)
    sents_of = {}
    for u, p in pages.items():
        slug = urllib.parse.urlsplit(u).path.strip("/").split("/")[-1]
        name = re.sub(r"^pest-control-", "", slug).replace("-", " ")
        t = re.sub(re.escape(name), "@", p["main_text"], flags=re.I) if name else p["main_text"]
        ss = {x.strip().lower() for x in re.split(r"(?<=[.!?])\s+", t) if len(x.split()) >= 7}
        sents_of[u] = ss
        for x in ss:
            sent_pages[x].add(u)
    rows = []
    for u, p in pages.items():
        ss = sents_of[u]
        uniq = sum(1 for x in ss if len(sent_pages[x]) == 1) / max(1, len(ss))
        boiler = sum(1 for x in ss if len(sent_pages[x]) >= 10) / max(1, len(ss))
        path = urllib.parse.urlsplit(u).path
        kind = ("home" if path == "/" else "area" if re.match(r"^/pest-control-(?!service-areas|guides|preparation|amc)", path) and path.count("/") == 1 else
                "service" if path.startswith("/services/") else "guide" if re.match(r"^/(how-to|.*-guide|.*-signs|.*-prevention|.*-checklist|mosquito-prevention)", path) else "page")
        issues = []
        if u not in sm_set: issues.append("not in sitemap")
        if not inbound.get(u) and path != "/": issues.append("no internal links point here")
        if not 30 <= len(p["title"]) <= 60: issues.append(f"title length {len(p['title'])}")
        if "…" in p["title"] or "..." in p["title"]: issues.append("title cut off with …")
        if title_c[p["title"]] > 1: issues.append("duplicate title")
        if not 70 <= len(p["desc"]) <= 160: issues.append(f"description length {len(p['desc'])}")
        if desc_c[p["desc"]] > 1: issues.append("duplicate description")
        if p["canonical"].rstrip("/") != u.rstrip("/"): issues.append(f"canonical -> {p['canonical']}")
        if "noindex" in (p["robots_meta"] + p["x_robots"]).lower(): issues.append("noindex")
        if len(p["h1"]) != 1: issues.append(f"{len(p['h1'])} H1")
        if p["schema_errors"]: issues.append("invalid JSON-LD")
        if p["schema_has_rating"]: issues.append("rating markup")
        if p["img_no_alt"]: issues.append(f"{p['img_no_alt']} images without alt")
        if p["words"] < 300: issues.append(f"thin ({p['words']} words)")
        if kind in ("area",) and uniq < 0.4: issues.append(f"unique text {uniq:.0%}")
        if kind in ("service", "guide", "page", "home") and uniq < 0.3 and p["words"] >= 300: issues.append(f"unique text {uniq:.0%}")
        if kind == "guide" and not (p["date_modified"] or p["visible_dates"]): issues.append("no visible/structured update date")
        if kind == "guide" and not p["author"]: issues.append("no author")
        if p["seconds"] > 1.5: issues.append(f"slow HTML response {p['seconds']}s")
        rows.append({**{k: v for k, v in p.items() if k not in ("main_text", "internal_links", "external_links", "img_srcs_sample")},
                     "kind": kind, "h1": " | ".join(p["h1"])[:150], "inbound_links": len(inbound.get(u, ())),
                     "outbound_internal": len(p["internal_links"]), "unique_text": round(uniq, 2), "boilerplate_share": round(boiler, 2),
                     "in_sitemap": u in sm_set, "sitemap_lastmod": sm_lastmod.get(u, ""), "issues": "; ".join(issues)})
    with open(os.path.join(out, "pages.csv"), "w", newline="", encoding="utf-8-sig") as f:
        w = csv.DictWriter(f, list(rows[0].keys())); w.writeheader()
        for r in sorted(rows, key=lambda r: (r["kind"], r["url"])):
            w.writerow({k: (json.dumps(v, ensure_ascii=False) if isinstance(v, (list, dict)) else v) for k, v in r.items()})
    broken = [(src, l, status.get(l)) for l, srcs in inbound.items() for src in srcs if status.get(l) not in (None, 200, 301, 302, 307, 308)]
    with open(os.path.join(out, "links.csv"), "w", newline="", encoding="utf-8-sig") as f:
        w = csv.writer(f); w.writerow(["type", "from", "to", "status"])
        for src, l, c in broken: w.writerow(["broken internal link", src, l, c])
        for u, (c, t) in redirects.items():
            for src in inbound.get(u, ()): w.writerow([f"internal link to redirect ({c})", src, u + " -> " + t, c])
    ext = Counter(urllib.parse.urlsplit(l).netloc for p in pages.values() for l in p["external_links"])
    summary = {
        "sitemaps": sm_files, "sitemap_urls": len(sm_urls), "sitemap_dupes": len(sm_urls) - len(sm_set),
        "sitemap_lastmod_values": Counter(sm_lastmod.values()).most_common(5),
        "crawled_html_pages": len(pages), "status_counts": Counter(status.values()),
        "sitemap_urls_not_200": [(u, status.get(u)) for u in sm_urls if status.get(u) != 200][:50],
        "found_by_crawl_not_in_sitemap": sorted(u for u in pages if u not in sm_set)[:80],
        "redirects": {u: v for u, v in list(redirects.items())[:60]},
        "broken_internal_links": len(broken), "kinds": Counter(r["kind"] for r in rows),
        "issue_counts": Counter(re.sub(r"\d+(\.\d+)?%?", "N", re.sub(r" -> .*", "", i)) for r in rows for i in r["issues"].split("; ") if i).most_common(40),
        "phones_on_pages": Counter(x for p in pages.values() for x in p["phones"]).most_common(),
        "phones_in_schema": Counter(x for p in pages.values() for x in p["phones_schema"]).most_common(),
        "addresses_in_schema": Counter(x for p in pages.values() for x in p["addresses_schema"]).most_common(),
        "image_hosts": Counter(h for p in pages.values() for h in p["img_external_hosts"]).most_common(10),
        "image_folders": Counter(re.sub(r"/[^/]*$", "", re.sub(r"^https?://[^/]+", "", s)) for p in pages.values() for s in p["img_srcs_sample"]).most_common(15),
        "external_link_hosts": ext.most_common(25),
        "schema_types": Counter(t for p in pages.values() for t in p["schema_types"]).most_common(40),
        "words_by_kind": {k: sorted(r["words"] for r in rows if r["kind"] == k)[::max(1, len([1 for r in rows if r['kind'] == k]) // 6)] for k in set(r["kind"] for r in rows)},
        "unique_by_kind": {k: sorted(r["unique_text"] for r in rows if r["kind"] == k)[::max(1, len([1 for r in rows if r['kind'] == k]) // 6)] for k in set(r["kind"] for r in rows)},
        "response_seconds_p50_p90": sorted(p["seconds"] for p in pages.values())[len(pages) // 2::max(1, int(len(pages) * 0.4))],
    }
    json.dump(summary, open(os.path.join(out, "summary.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1, default=str)
    print(json.dumps(summary, ensure_ascii=False, indent=1, default=str)[:9000])


if __name__ == "__main__":
    main()
