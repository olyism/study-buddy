# Study Buddy

A short Year 7–8 percentages lesson. Students try three questions, see a worked example and try one fresh question. The parent view supports Simplified Chinese, Traditional Chinese and Australian English.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000).

## Verification

- Run `npm run lint`, `npm run typecheck` and `npm test`.
- Run `npx playwright install chromium webkit` once for the browser tests.
- Run `npm run build` before `npm run e2e`. Playwright starts a local production build on port 3271.

## Pilot checks

1. On an iPad, enter 14, then choose 80% and enter 72. Choose the sale price, multiply by 1.2 and enter 57.60. Expect a worked example about finding the original price.
2. Enter 72 for the game. Open the parent view, switch languages and verify the report describes the chosen method and successful follow-up.
3. Open Weekly report on the home screen. Switch languages and compare the two weeks. Counts use the submission date in Sydney, Monday through Sunday. Skipped questions count as submissions. A lesson counts as complete when the final check is submitted.
4. Start another lesson and refresh halfway through. Choose Resume lesson. After two Sydney calendar days, a new lesson starts with a memory check on a previously practised skill. A miss revisits a prerequisite and a correct answer increases the challenge.

## Device data

Use one browser profile per learner and return to the same site. Progress stays in local storage and is visible to anyone with access to that profile. Private browsing or clearing site data can lose it. If saving fails, the lesson continues in memory.

Under Weekly report → Your data, download a JSON copy or confirm deletion. Deleting browser progress leaves downloaded files intact. There is no import, cloud sync or account system. Use a fresh browser profile to repeat the introductory questions.
