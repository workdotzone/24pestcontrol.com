import Link from "next/link";
import { AlertTriangle, ArrowRight, MapPin } from "lucide-react";
import { AREA_CONTENT } from "@/lib/legacy/area-content";
import { areaPageFor } from "@/lib/legacy/engine";
import { Markdown } from "@/lib/markdown";
import { PAGE_UPDATED } from "@/lib/page-dates";
import { SITE } from "@/lib/site";
import UpdatedDate from "@/components/ui/UpdatedDate";

/** Text for the homepage's Bandra section. The homepage is the Bandra page (see HOME_AREAS in lib/legacy/engine.ts). */
const bandra = AREA_CONTENT.bandra;

const pockets = [
  { name: "Bandra West", places: "Pali Hill, Carter Road, Bandstand, Hill Road, Ranwar, Chapel Road, Reclamation, Linking Road" },
  { name: "Bandra East", places: "Kalanagar, Kherwadi, Government Colony, and the station side" },
  { name: "BKC", places: "Offices, banks, restaurants and residential towers in Bandra Kurla Complex" },
];

const pests = [
  { name: "Cockroaches", href: "/services/cockroach-control", text: "Café counters, old kitchen units and shared drains." },
  { name: "Termites", href: "/services/termite-control", text: "Door frames and wardrobes on damp, sea-facing walls." },
  { name: "Wood borers", href: "/services/wood-borer-control", text: "Beams, stairs and antique furniture in older cottages." },
  { name: "Rats", href: "/services/rodent-control", text: "Food lanes, garbage points and gaps under shop shutters." },
  { name: "Mosquitoes", href: "/services/mosquito-control", text: "Terrace plants, basements and the Mithi River side." },
  { name: "Bed bugs", href: "/services/bed-bugs-control", text: "Rented flats, shared rooms and furnished stays." },
];

const neighbours = ["khar", "santacruz", "mahim", "juhu", "kurla", "andheri"];

export default function BandraSection() {
  const nearby = neighbours.map(areaPageFor).filter((a): a is NonNullable<typeof a> => Boolean(a) && a!.href.startsWith("/pest-control-"));
  return (
    <section id="bandra" aria-labelledby="bandra-heading" className="scroll-mt-28 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-[#063B00]">
            <MapPin size={16} aria-hidden="true" /> Based in Bandra East
          </p>
          <h2 id="bandra-heading" className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">Pest control for Bandra West, Bandra East and BKC</h2>
          {bandra.intro.slice(0, 1).map((text) => <p key={text} className="mt-5 text-lg leading-8 text-gray-600">{text}</p>)}
          <p className="mt-3 text-lg leading-8 text-gray-600">Each kind of building has its own pest problems, so we inspect first and plan around what we find.</p>
          <p className="mt-4 leading-7 text-gray-700"><strong>Our office:</strong> {SITE.addressLine}. Please call before you visit, as the team may be out on jobs.</p>
          <UpdatedDate date={PAGE_UPDATED["/"]} className="mt-4 text-sm text-gray-600" />
        </header>

        <dl className="mt-10 grid gap-4 md:grid-cols-3">
          {pockets.map((pocket) => (
            <div key={pocket.name} className="rounded-2xl border border-gray-200 bg-[#f7f9f3] p-6">
              <dt className="text-lg font-bold text-gray-900">{pocket.name}</dt>
              <dd className="mt-2 leading-7 text-gray-600">{pocket.places}</dd>
            </div>
          ))}
        </dl>

        <h3 className="mt-16 text-2xl font-bold text-gray-900 sm:text-3xl">Which pests trouble Bandra most?</h3>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {pests.map((pest) => (
            <li key={pest.href}>
              <Link href={pest.href} className="group flex h-full flex-col rounded-2xl border border-gray-200 p-5 transition hover:border-[#90B800] hover:shadow-md">
                <span className="flex items-center justify-between font-bold text-gray-900 group-hover:text-[#266210]">{pest.name} <ArrowRight size={17} aria-hidden="true" /></span>
                <span className="mt-2 leading-6 text-gray-600">{pest.text}</span>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-14">
          <div>
            <h3 className="mb-5 text-2xl font-bold text-gray-900 sm:text-3xl">{bandra.localHeading}</h3>
            <Markdown source={bandra.localParagraphs.join("\n\n")} />
          </div>
          <div>
            <h3 className="mb-5 text-2xl font-bold text-gray-900">{bandra.signsHeading}</h3>
            <ul className="space-y-3">
              {bandra.signs.map((sign) => (
                <li key={sign} className="flex gap-3 rounded-xl border border-amber-100 bg-amber-50/60 p-4 text-[15px] text-gray-800">
                  <AlertTriangle size={20} className="mt-0.5 shrink-0 text-amber-600" aria-hidden="true" /> <span>{sign}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {bandra.sections.map((section) => (
            <article key={section.heading} className="rounded-3xl border border-gray-200 bg-[#f7f9f3] p-7">
              <h3 className="mb-3 text-xl font-bold text-gray-900">{section.heading}</h3>
              <Markdown source={section.body} />
            </article>
          ))}
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{bandra.costHeading}</h3>
            {bandra.cost.map((text) => <p key={text} className="mt-4 leading-7 text-gray-600">{text}</p>)}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-gray-900">{bandra.preventionHeading}</h3>
            <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-gray-600 marker:text-green-600">
              {bandra.prevention.map((tip) => <li key={tip}>{tip}</li>)}
            </ul>
          </div>
        </div>

        {nearby.length > 0 && (
          <p className="mt-12 leading-8 text-gray-600">
            Just outside Bandra? We also visit{" "}
            {nearby.map((area, i) => (
              <span key={area.href}>
                <Link href={area.href} className="font-semibold text-[#266210] underline underline-offset-4 hover:text-[#063B00]">{area.name}</Link>
                {i < nearby.length - 2 ? ", " : i === nearby.length - 2 ? " and " : "."}
              </span>
            ))}
          </p>
        )}
      </div>
    </section>
  );
}
