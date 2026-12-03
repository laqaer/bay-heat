# FAQ on three buyer pages

Status: **implemented** in source on pull request [#53](https://github.com/laqaer/bay-heat/pull/53). Not merged. Not deployed. Not released.

Task: MOGUL-AIO-GSC-001. No GitHub issue is linked. The implementation revision is [`d195076cc7c7269173c9e8f3073b579a16269f6e`](https://github.com/laqaer/bay-heat/commit/d195076cc7c7269173c9e8f3073b579a16269f6e). This record is a later commit on the same branch.

## Routes

Each page already had an answer block under the h1. That block was left as it was. Each page now shows four questions. The visible question and answer text is the FAQPage JSON-LD text.

| Route | Why this page |
| --- | --- |
| `/portable-garage-heater` | Live page for `/portable-garage-heaters-15a-circuit`, the only Search Console URL in the brief with a click. |
| `/electric-vs-propane-garage-heater` | Indexed comparison page with `laqaer-20` product links. Its page file is not in open PRs #43, #44, #51, or #52. |
| `/heat-pump-mini-split-for-garage` | Indexed 5-year cost comparison with `laqaer-20` product links. `/cost-to-heat-a-garage` has no product links. |

`/240v-garage-heater`, `/garage-heater-size`, and `/how-to-insulate-a-garage` were not edited. PR #52 already changes those files. `/infrared-garage-heater` was not edited. PRs #43 and #51 already change that file.

The JSON-LD script is built in each page's `faq.ts`. `lib/jsonld.tsx` was not edited, because PR #52 already changes it. `README.md` still says guide JSON-LD is `WebSite` plus `Article`. That file was not edited, because PRs #43 and #52 already change it.

## Verification

`lib/faq-page.test.ts` renders each FAQ and checks that the visible question and answer equal the JSON-LD. `npm test` passed on this branch (166 tests).

Local check, not production. `next dev` on `127.0.0.1:4317`. From `/`, the Heaters menu links `Portable`, `Electric vs propane`, and `Mini-split` returned 200. Each response included `FAQPage`. The served question and answer text matched the JSON-LD, with zero mismatches. Amazon links on those pages still use `laqaer-20`.

## Deployment boundary

The site is a static export. A production build runs `enforceEditorialReview` in `next.config.ts`. `npm run check:editorial` failed on the six page and `faq.ts` files. The gate asks for editorial, electrical, and gas approval. No approval was added to `docs/editorial/approvals.json`.

Merge and deploy wait on that recorded review. This file does not approve the pages and does not claim a production deploy.
