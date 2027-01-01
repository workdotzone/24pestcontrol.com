import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import BandraSection from "@/components/home/BandraSection";
import HomeServices from "@/components/home/HomeServices";
import AboutSection from "@/components/home/AboutSection";
import Clients from "@/components/home/Clients";
import FAQ from "@/components/home/FAQ";
import SeoContent from "@/components/SeoContent";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import { JsonLd, faqPageSchema } from "@/components/faq/FaqAccordion";
import { getClients, getHomeFaqs, getReviews, getServices } from "@/lib/data";
import { buildFaqList } from "@/lib/content/generic";
import type { FaqItem } from "@/lib/content/types";
import { AREA_CONTENT } from "@/lib/legacy/area-content";
import { PAGE_UPDATED } from "@/lib/page-dates";
import { BUSINESS_ID, SITE, SITE_URL, absoluteUrl } from "@/lib/site";

const title = "Pest Control in Bandra, Mumbai | 24 Pest Control";
const description =
  "Pest control in Bandra West, Bandra East and BKC for flats, cottages, cafés and offices. Inspection first, written quote. Open 9 am to 9 pm, every day.";

const BANDRA_FAQS: FaqItem[] = [
  { question: "Where is your office in Bandra?", answer: `${SITE.addressLine}. We are open every day from 9 am to 9 pm. Please call +91 94246 66660 before you visit.` },
  { question: "Which parts of Bandra do you cover?", answer: "All of it: Bandra West, Bandra East and BKC. That includes Pali Hill, Carter Road, Bandstand, Hill Road, Reclamation, Kalanagar and Kherwadi. Share your building name and the nearest landmark when you book." },
  { question: "How much does pest control cost in Bandra?", answer: "It depends on the pest, the size of the property and the number of visits. A cockroach treatment in a flat and termite work in an old cottage are very different jobs. We inspect first and then give you a fixed price in writing." },
  { question: "Can you come on a Sunday or in the evening?", answer: "Yes. We are open every day from 9 am to 9 pm. Call or WhatsApp +91 94246 66660 to ask which slots are free in Bandra." },
];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: SITE.name,
    url: `${SITE_URL}/`,
    title,
    description,
    images: [{ url: SITE.defaultOgImage, width: 1200, height: 630, alt: "24 Pest Control — pest control in Bandra, Mumbai" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [SITE.defaultOgImage] },
};

export default async function Home() {
  const [services, reviewData, clients, generalFaqs] = await Promise.all([
    getServices(),
    getReviews({ limit: 6 }),
    getClients(),
    getHomeFaqs(),
  ]);
  const featuredServices = services.slice(0, 12);
  // Bandra questions first, then the ones managed in the admin.
  const faqs = buildFaqList([BANDRA_FAQS, AREA_CONTENT.bandra.faqs, generalFaqs], 12);

  const homeUrl = `${SITE_URL}/`;
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${homeUrl}#webpage`,
        url: homeUrl,
        name: title,
        description,
        dateModified: PAGE_UPDATED["/"],
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": BUSINESS_ID },
        primaryImageOfPage: { "@type": "ImageObject", url: absoluteUrl("/banner.webp") },
        speakable: { "@type": "SpeakableSpecification", cssSelector: ["h1", "#home-summary"] },
      },
      {
        "@type": "ItemList",
        "@id": `${homeUrl}#services`,
        name: "Pest control services",
        numberOfItems: featuredServices.length,
        itemListElement: featuredServices.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          url: absoluteUrl(`/services/${service.slug}`),
          name: service.title,
        })),
      },
      {
        "@type": "Service",
        "@id": `${homeUrl}#service`,
        name: "Pest control in Bandra",
        serviceType: "Pest control",
        url: homeUrl,
        provider: { "@id": BUSINESS_ID },
        areaServed: {
          "@type": "Place",
          name: "Bandra",
          sameAs: "https://en.wikipedia.org/wiki/Bandra",
          containedInPlace: { "@type": "City", name: "Mumbai", sameAs: "https://en.wikipedia.org/wiki/Mumbai" },
        },
        description,
      },
      faqPageSchema(faqs, homeUrl),
    ],
  };

  return (
    <>
      <JsonLd data={schema} />
      <Hero services={services} stats={reviewData.stats} />
      <BandraSection />
      <HomeServices services={featuredServices} />
      <AboutSection />
      <Clients clients={clients} />
      <ReviewsSection
        id="reviews"
        heading="What our customers say"
        description="Recent, published reviews from residential and commercial customers across our service areas."
        reviews={reviewData.reviews}
        stats={reviewData.stats}
      />
      <FAQ faqs={faqs} />
      <SeoContent services={services} />
    </>
  );
}
