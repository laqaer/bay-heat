import { createElement, type ReactElement } from "react";

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQS: readonly FaqItem[] = [
  {
    question: "Can a 1,500W portable garage heater run on a 15A circuit?",
    answer:
      "A 1,500W portable heater draws 12.5A. That is above the 12A cord-and-plug limit on a 15A circuit shared with other outlets. As the only load on that circuit, it is fine. On a dedicated 20A garage circuit, it is comfortable either way.",
  },
  {
    question: "Can a portable garage heater run on an extension cord?",
    answer:
      "No. Plug it directly into a wall receptacle. A 1,500W load pulls 12.5A, and the connection can heat up at every plug and splice on an extension cord.",
  },
  {
    question: "Can two portable garage heaters share one 15A circuit?",
    answer:
      "No. Two 1,500W heaters draw 25A together. That is already over a 20A breaker, and over a 15A breaker. If one portable is not enough heat, move up a class instead of adding a second cord to the same outlet.",
  },
  {
    question: "Does a portable garage heater receptacle need GFCI?",
    answer:
      "NEC 2023 requires GFCI protection on the garage receptacle these heaters plug into. Keep the heater a safe distance from anything flammable, per its own manual, and do not leave it running unattended overnight.",
  },
];

export function faqPageJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export function FaqBlock({ items, heading }: { items: readonly FaqItem[]; heading: string }): ReactElement {
  const json = JSON.stringify(faqPageJsonLd(items)).replace(/</g, "\\u003c");
  return createElement(
    "section",
    null,
    createElement("h2", null, heading),
    ...items.map((item) =>
      createElement("div", { key: item.question }, createElement("h3", null, item.question), createElement("p", null, item.answer)),
    ),
    createElement("script", { type: "application/ld+json", dangerouslySetInnerHTML: { __html: json } }),
  );
}
