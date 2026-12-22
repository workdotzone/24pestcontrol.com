import type { ServiceContent } from "./types";

type Pair = [string, string];
type Input = Omit<ServiceContent, "facts" | "sections" | "process" | "faqs" | "image" | "imageAlt"> & {
  image?: string;
  imageAlt?: string;
  facts: Pair[];
  sections: Pair[];
  process: Pair[];
  faqs: Pair[];
};

/** Lets the service text files list facts, sections, steps and FAQs as short [title, text] pairs. */
export const service = (s: Input): ServiceContent => ({
  image: "/residentialpest.webp",
  imageAlt: `${s.title} in Mumbai`,
  ...s,
  facts: s.facts.map(([label, value]) => ({ label, value })),
  sections: s.sections.map(([heading, body]) => ({ heading, body })),
  process: s.process.map(([name, text]) => ({ name, text })),
  faqs: s.faqs.map(([question, answer]) => ({ question, answer })),
});
