import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { FAQS as portableFaqs, FaqBlock as PortableFaq } from "../app/(site)/portable-garage-heater/faq.ts";
import { FAQS as fuelFaqs, FaqBlock as FuelFaq } from "../app/(site)/electric-vs-propane-garage-heater/faq.ts";
import { FAQS as heatPumpFaqs, FaqBlock as HeatPumpFaq } from "../app/(site)/heat-pump-mini-split-for-garage/faq.ts";
import type { FaqItem } from "../app/(site)/portable-garage-heater/faq.ts";
import type { FunctionComponent } from "react";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const pages: {
  dir: string;
  faqs: readonly FaqItem[];
  Block: FunctionComponent<{ items: readonly FaqItem[]; heading: string }>;
}[] = [
  { dir: "portable-garage-heater", faqs: portableFaqs, Block: PortableFaq },
  { dir: "electric-vs-propane-garage-heater", faqs: fuelFaqs, Block: FuelFaq },
  { dir: "heat-pump-mini-split-for-garage", faqs: heatPumpFaqs, Block: HeatPumpFaq },
];

function decode(text: string): string {
  return text
    .replace(/&#x27;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function visiblePairs(html: string): { question: string; answer: string }[] {
  const questions = [...html.matchAll(/<h3>([\s\S]*?)<\/h3>/g)].map((match) => decode(match[1]));
  const answers = [...html.matchAll(/<p>([\s\S]*?)<\/p>/g)].map((match) => decode(match[1]));
  assert.equal(answers.length, questions.length);
  return questions.map((question, index) => ({ question, answer: answers[index] }));
}

test("visible FAQ text matches FAQPage JSON-LD on each money page", () => {
  for (const page of pages) {
    const html = renderToStaticMarkup(createElement(page.Block, { items: page.faqs, heading: "Questions" }));
    const script = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(script, `${page.dir} renders FAQPage JSON-LD`);
    const data = JSON.parse(script[1]) as {
      "@type": string;
      mainEntity: { name: string; acceptedAnswer: { text: string } }[];
    };
    const pairs = visiblePairs(html);
    assert.equal(data["@type"], "FAQPage", page.dir);
    assert.ok(pairs.length >= 3 && pairs.length <= 5, `${page.dir} has ${pairs.length} questions`);
    assert.equal(pairs.length, data.mainEntity.length, page.dir);
    for (let index = 0; index < pairs.length; index++) {
      assert.equal(pairs[index].question, data.mainEntity[index].name, page.dir);
      assert.equal(pairs[index].answer, data.mainEntity[index].acceptedAnswer.text, page.dir);
      assert.equal(pairs[index].question, page.faqs[index].question, page.dir);
      assert.equal(pairs[index].answer, page.faqs[index].answer, page.dir);
    }
    const source = readFileSync(join(root, "app/(site)", page.dir, "page.tsx"), "utf8");
    assert.match(source, /from "\.\/faq"/, page.dir);
    assert.match(source, /<FaqBlock items=\{FAQS\}/, page.dir);
  }
});
