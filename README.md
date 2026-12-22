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
3. Restart and use the original price, divide by 0.8 and enter 60 for the shirt. The final question should now ask about a ticket price increase.
4. Refresh to clear the session. Answers live only in the current page. There are no learner accounts or stored reports.

Keep preview access restricted. Verify unauthenticated access is blocked before inviting families.
