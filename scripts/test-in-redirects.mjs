/**
 * Checks every URL the old 24pestcontrol.in site published (seo/in-to-com-redirects.csv).
 *   npm run test:in-redirects                               local `next start` on port 3000
 *   npm run test:in-redirects -- http://localhost:3111      another local port
 *   npm run test:in-redirects -- https://24pestcontrol.in   the real domain, after the DNS change
 * Each URL must answer 301 or 410 on the first request, and every 301 target must load with no further redirect.
 */
import fs from "node:fs";
import http from "node:http";
import https from "node:https";

const base = new URL(process.argv[2] ?? "http://localhost:3000");
const isLocal = base.hostname === "localhost";
const COM = "https://24pestcontrol.com";
const transport = base.protocol === "https:" ? https : http;
const agent = new transport.Agent({ keepAlive: true });

const request = (origin, path, host) =>
  new Promise((resolve, reject) => {
    const url = new URL(path, origin);
    const client = url.protocol === "https:" ? https : http;
    client
      .get(url, { headers: host ? { host } : {}, agent: url.protocol === base.protocol ? agent : undefined, timeout: 30000 }, (res) => {
        res.resume();
        res.on("end", () => resolve({ status: res.statusCode, location: res.headers.location ?? "" }));
      })
      .on("timeout", function () { this.destroy(new Error(`timeout: ${url}`)); })
      .on("error", reject);
  });

async function mapLimit(items, limit, fn) {
  const queue = [...items];
  await Promise.all(Array.from({ length: limit }, async () => { while (queue.length) await fn(queue.shift()); }));
}

const oldHost = isLocal ? "24pestcontrol.in" : undefined;
const failures = [];
const expect = (ok, message) => { if (!ok) failures.push(message); };

const paths = fs.readFileSync("seo/in-to-com-redirects.csv", "utf8").replace(/^\uFEFF/, "").trim().split(/\r?\n/).slice(1).map((line) => line.split(",")[0]);
const targets = new Map();
const statuses = {};
await mapLimit(paths, 8, async (path) => {
  const { status, location } = await request(base, path, oldHost);
  statuses[status] = (statuses[status] ?? 0) + 1;
  expect(status === 301 || status === 410, `${path}: ${status} ${location}`);
  if (status === 301) {
    expect(location.startsWith(`${COM}/`), `${path}: leaves the site for ${location}`);
    targets.set(location, (targets.get(location) ?? 0) + 1);
  }
});
await mapLimit(targets.keys(), 4, async (target) => {
  const { status, location } = await request(isLocal ? base : COM, target.slice(COM.length), isLocal ? "24pestcontrol.com" : undefined);
  expect(status === 200, `target ${target}: ${status} ${location}`);
});

// [old path, status, new path]
const examples = [
  ["/", 301, "/"],
  ["/index.php", 301, "/"],
  ["/locations", 301, "/service-locations"],
  ["/contact?location=andheri", 301, "/contact?location=andheri"],
  ["/sitemap.xml", 301, "/sitemap.xml"],
  ["/services/bed-bugs.php", 301, "/services/bed-bugs-control"],
  ["/services/pest-control-residential", 301, "/services/general-pest-control"],
  ["/pest-control-andheri.php", 301, "/pest-control-andheri"],
  ["/locations/cockroach-pest-control-andheri.php", 301, "/pest-control-andheri"],
  ["/locations/pest-control-andheri-west", 301, "/pest-control-andheri"],
  ["/locations/pest-control-bhayander", 301, "/pest-control-bhayandar"],
  ["/locations/cockroach-pest-control-alibag", 301, "/services/cockroach-control"],
  ["/locations/pest-control-alibag", 301, "/service-locations"],
  ["/locations/cockroach-pest-control-delhi", 410],
  ["/locations/pest-control-termites-near-me", 410],
  ["/locations/pest-control-nowhere", 404],
  ["/admin", 404],
  ["/api/services", 404],
  ["/blog/anything/else", 404],
  ["/robots.txt", 200],
];
for (const host of isLocal ? ["24pestcontrol.in", "www.24pestcontrol.in"] : [undefined]) {
  for (const [path, status, to] of examples) {
    const got = await request(base, path, host);
    expect(got.status === status && got.location === (to ? COM + to : ""), `${host ?? base.host}${path}: ${got.status} ${got.location}`);
  }
}

console.log(`${paths.length} old URLs`, statuses, `| ${targets.size} different targets`);
if (failures.length) {
  console.error(`${failures.length} problems:\n${failures.slice(0, 40).join("\n")}`);
  process.exit(1);
}
console.log("All good.");
