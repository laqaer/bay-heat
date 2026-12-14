import { createElement, type ReactElement } from "react";

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQS: readonly FaqItem[] = [
  {
    question: "Is an electric or a propane garage heater cheaper to run?",
    answer:
      "Your electricity and fuel prices decide the order, not a national rule. Electric resistance is the highest rate per million BTU in most states, and it needs no fuel line and no vent. Vented propane needs a cylinder or a bulk tank. The Illinois order on this page does not hold in every state.",
  },
  {
    question: "Why can electric resistance cost more per million BTU when it is fully efficient?",
    answer:
      "Electric resistance turns every watt into heat in the room, so it runs at 100% efficiency. A vented propane or natural gas unit heater runs at 80% because some heat leaves with the flue gas. Fuel price still decides which one costs less per million BTU delivered.",
  },
  {
    question: "Is natural gas cheaper than propane for a garage heater?",
    answer:
      "Natural gas is cheapest per million BTU almost everywhere a gas line already reaches the garage. Most detached garages do not have that line. Propane uses a cylinder or a bulk tank instead of that piping.",
  },
  {
    question: "Can a propane torpedo heater replace a vented propane garage heater?",
    answer:
      "No. A forced-air torpedo heater burns cylinder propane unvented. It is a construction and outdoor tool, and running one indoors is not part of this comparison. A gas unit heater has to send its exhaust out of the building.",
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
