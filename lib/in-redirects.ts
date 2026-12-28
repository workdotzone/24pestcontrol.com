import { SERVICE_AREAS, areaOf, areaPageFor } from "@/lib/legacy/engine";

/**
 * 24pestcontrol.in was the old website. Every URL it published goes straight to its closest page here (301),
 * or is reported as gone (410) when 24 Pest Control doesn't serve that place. See seo/IN-CLEANUP-PLAN.md;
 * `npm run test:in-redirects` checks all 3,621 old URLs.
 */
export const isInHost = (host: string | null) => /^(www\.)?24pestcontrol\.in$/i.test((host ?? "").split(":", 1)[0]);

/** A path on this site, 410 = gone for good, 404 = the old site never had it. */
export type InTarget = string | 410 | 404;

const AREAS_LIST = "/service-locations";

/** Service id in .in URLs → service page here. Always the final URL, so nobody is redirected twice. */
const SERVICES: Record<string, string> = {
  "bed-bugs": "/services/bed-bugs-control",
  cockroach: "/services/cockroach-control",
  commercial: "/services/commercial-pest-control",
  fly: "/services/fly-control",
  lizard: "/services/lizard-control",
  mosquito: "/services/mosquito-control",
  "post-termite": "/services/post-construction-termite-treatment",
  "pre-termite": "/services/pre-construction-termite-treatment",
  residential: "/services/general-pest-control",
  rodent: "/services/rodent-control",
  spider: "/services/spider-control",
  "wood-borer": "/services/wood-borer-control",
};

const PAGES: Record<string, string> = {
  "": "/",
  index: "/",
  about: "/about",
  contact: "/contact",
  services: "/services",
  pricing: "/services",
  locations: AREAS_LIST,
  areas: AREAS_LIST,
  "sitemap.xml": "/sitemap.xml",
};

/** /pest-guide/{topic} and its /signs, /get-rid and /species pages. */
const GUIDES: Record<string, string> = {
  cockroaches: "/how-to-get-rid-of-cockroaches",
  "bed-bugs": "/bed-bug-treatment-guide",
  termites: "/termite-signs-and-prevention",
  mosquitoes: "/mosquito-prevention-monsoon",
  "rats-and-mice": "/rodent-control-guide",
  ants: "/how-to-get-rid-of-ants",
  "wood-borer": "/wood-borer-signs-and-treatment",
  "pre-construction-termite-treatment": "/services/pre-construction-termite-treatment",
  "restaurant-pest-control": "/services/restaurant-pest-control",
  lizards: "/pest-control-guides",
  spiders: "/pest-control-guides",
  "rats-in-false-ceiling": "/pest-control-guides",
  "pests-after-renovation": "/pest-control-guides",
  "drain-flies-vs-fruit-flies": "/pest-control-guides",
  "booklice-damp-walls": "/pest-control-guides",
};

const words = (list: string) => new Set(list.split(/\s+/));

/** Cities outside the service area, and slugs that were never places. */
const GONE = words(
  "ahmedabad ahmednagar ambawadi aurangabad bangalore chennai delhi hyderabad kidwai-nagar kolhapur lucknow malegaon " +
    "mansarovar model-town mukherjee-nagar nashik patliputra-nagar rohini salimar-bagh sangli satara solapur varanasi " +
    "termites-near-me for-termites-near-me for-ticks-near-me",
);

/** Served places the old site listed that have no area page here. */
const NO_AREA_PAGE = words(
  "alibag ambegaon asangaon bavdhan bhuleshwar bkc boisar budhwar-peth central-mumbai charni-road chikhali chinchpokli " +
    "chuna-bhatti coton-green cst dahanu dharavi digha diva dockyard-road dongri dronagiri fort ganesh-peth girgaon girgaum " +
    "gulmohar-road guru-nanak-nagar guruwar-peth handewadi hill-road jb-nagar kaju-pada kajupada kala-nagar kalbadevi kalher " +
    "karjat kasara kemps-corner khadakpada kherwadi khetwadi khira-nagar khopoli kolad koliwada kondhwa kondhwa-budruk " +
    "koombarwara kopar koregaon landewadi lonavala magarpatta magathane mahape manjri marine-drive marunji masjid-bandar " +
    "mazgaon midc mogra-village mohammadwadi morarji-nagar moshi motilal-nagar mumbai-cst mundhwa murbad nagpada narayan-peth " +
    "nehru-nagar neral nigdi palghar pashan peddar-road pen pimpali pimple-gurav pimple-saudagar pradhikaran rahatani raigad " +
    "ram-mandir rasta-peth ravet reay-road roha sandhurst-road sandhurst-road-railway-station shaniwar-peth shirvane " +
    "shukrawar-peth somwar-peth south-mumbai talegaon tardeo titvala trombay-koliwada undri uran urse vadgaon vadgaon-budruk " +
    "vadgaon-sheri vangani vashinaka vasind vazira-naka veera-desai-road viman-nagar vishrant-wadi wadgaon-anand " +
    "wadgaon-budruk wadgaon-sheri wagholi wakad wanwadi warje",
);

const OWN_PAGE = new Set(Object.values(SERVICE_AREAS).flat());

/** "cockroach-pest-control-andheri" or "pest-control-andheri" (no service). */
function locationTarget(slug: string): InTarget {
  const match = slug.match(/^(?:(.+?)-)?pest-control-(.+)$/);
  if (!match) return 404;
  const service = match[1] === undefined ? AREAS_LIST : SERVICES[match[1]];
  if (!service) return 404;

  const place = match[2] === "bhayander" ? "bhayandar" : match[2];
  if (GONE.has(place)) return 410;
  if (NO_AREA_PAGE.has(place)) return service;
  // Neighbourhoods and spelling variants lead to the area page that covers them: lokhandwala → andheri.
  return (OWN_PAGE.has(areaOf(place)) && areaPageFor(place)?.href) || 404;
}

export function inTarget(pathname: string): InTarget {
  const path = pathname.toLowerCase().replace(/^\/+|\/+$/g, "").replace(/\.(php|html)$/, "");
  if (Object.hasOwn(PAGES, path)) return PAGES[path];

  const [section, slug, ...rest] = path.split("/");
  // Early versions of the old site had the area pages at the root: /pest-control-andheri.php
  if (slug === undefined) return section === "pest-guide" ? "/pest-control-guides" : locationTarget(section);
  if (section === "pest-guide") {
    const known = Object.hasOwn(GUIDES, slug) && (rest.length === 0 || (rest.length === 1 && /^(signs|get-rid|species)$/.test(rest[0])));
    return known ? GUIDES[slug] : 404;
  }
  if (rest.length) return 404;
  if (section === "locations") return locationTarget(slug);
  if (section === "areas") return /^(south-mumbai|central-mumbai|western-suburbs|thane-and-kalyan|navi-mumbai|pune-and-pcmc|beyond-mumbai)$/.test(slug) ? AREAS_LIST : 404;
  if (section === "services") {
    const id = slug.replace(/^pest-control-/, "");
    return Object.hasOwn(SERVICES, id) ? SERVICES[id] : 404;
  }
  return 404;
}
