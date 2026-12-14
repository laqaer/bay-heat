import { createElement, type ReactElement } from "react";

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQS: readonly FaqItem[] = [
  {
    question: "Does a mini-split for a garage beat a resistance heater over 5 years?",
    answer:
      "In a sealed 2-car garage in Chicago, the mini-split's lower running cost usually closes the higher install cost inside 5 years. It also cools, and a plain resistance heater does not. At the cheap end for resistance and the expensive end for the heat pump, resistance wins outright. Get an installer quote before treating either total as settled.",
  },
  {
    question: "Will a mini-split heat a garage that is not sealed?",
    answer:
      "This comparison assumes the garage is sealed first. On the same 24 by 24 garage with R-13 walls, one uninsulated steel door, and average drafts, a 12-24k nameplate covers only part of the design load, before any cold-weather derate. Seal the envelope, then size the heat pump to what is left.",
  },
  {
    question: "Does a mini-split's nameplate BTU hold on a cold night?",
    answer:
      "Rated output is set at a 47°F outdoor temperature, not a Chicago January night. As the outdoor temperature drops, capacity and COP both fall. Check the manufacturer's low-ambient capacity curve against your design temperature before treating the nameplate BTU as the January output.",
  },
  {
    question: "Who installs the refrigerant in a garage mini-split?",
    answer:
      "Refrigerant work needs a licensed HVAC contractor. A 12-24k class unit heats and cools on a dedicated 240V/30A circuit. The heater itself has no combustion and no CO risk from fuel.",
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
