# Study Buddy

Year 7–8 maths practice with an optional local profile, six-question diagnostic, adaptive five-question sessions and a separate guided percentages lesson. The skill map covers selected NSW Stage 4 foundations in percentages, fractions, decimals, ratios and rates, algebra and geometry. It is a practice sample. A teacher should review coverage and difficulty before broader use.

## Documentation

New to Study Buddy? Start with the [founding conversation](docs/threads/2027-01-01-founding-conversation.md) for the two-family pilot and longer-term vision. It records early proposals. Check current product requirements and implementation plans before building.

| Folder | What belongs here |
| --- | --- |
| [Company](docs/company/) | Founding thesis, vision, founder alignment and business model |
| [Research](docs/research/) | Customer Zero observations, anonymised interviews, assumptions and competitor comparisons |
| [Product](docs/product/) | Product principles, requirements (PRDs), learning flows and roadmap |
| [Education](docs/education/) | Learning philosophy, curriculum mappings and assessment strategies |
| [Engineering](docs/engineering/) | System architecture, data models and AI safeguards. Record technical choices and trade-offs in [decisions](docs/engineering/decisions/). |
| [Experiments](docs/experiments/) | Pilot hypotheses, success criteria, scorecards, results and next steps |
| [Threads](docs/threads/) | Historical discussions and open questions. Follow the [archive guide](docs/threads/AGENTS.md) when adding one. |
| [Plans](plans/) | Implementation steps, milestones and verification checklists for specific changes |

Use descriptive kebab-case filenames and link related documents. For example, link a pilot PRD to its research, implementation plan and scorecard. Remove a folder’s `.gitkeep` when adding its first document. Keep identifiable family data and confidential founder records out of Git.

## Family practice

Choose a school year, buddy, interest and weekly goal. Take the starting check or choose a topic. Daily practice revisits missed topics and adjusts difficulty based on year and recent answers. Finish a session to count it towards the weekly goal. Use the same browser profile to return.

The weekly report supports Simplified Chinese, Traditional Chinese and Australian English. Select this week or last week to shift the four-week window. Bars show the fraction correct among independent submissions, including skips and delayed checks. The map uses up to five answers per topic, across all dates on the home screen and within the selected week on the parent screen. Strong requires at least three attempts, 80% correct and a correct latest answer. The labels are practice indicators, not formal grades. Download a text report for the selected week or use Your data for a full JSON export.

## Optional AI

The Study Buddy production domain uses the Vercel Function’s OIDC token and a SHA-256 verifier for a randomly generated 192-bit family code. Only the verifier is stored in source. Other deployments default to AI off. To rotate the production code or enable a separate deployment, set a random server-only `STUDY_BUDDY_AI_CODE` of at least 16 characters and supply `AI_GATEWAY_API_KEY` or Vercel deployment OIDC credentials. Use .env.local for local development or the project environment settings on Vercel, then restart or redeploy. To disable AI, explicitly set STUDY_BUDDY_AI_CODE to disabled and redeploy. Removing that variable restores the production pilot code. Give the access code only to participating parents. Gateway use may cost money. Configure spend limits and check the provider’s privacy and retention terms before enabling it for families. The shared code is a pilot access gate and does not verify parental identity.

Each AI request requires parent consent and the code. The site sends a resized JPEG for transcription. The student reviews and corrects the text before marking. Marking sends only that confirmed text, year and interest to the model. Parent advice sends the selected language and six pairs of recent correct and attempted counts. Requests use OpenAI GPT-4.1 mini via Vercel AI Gateway. The app does not persist uploads, transcripts, AI responses or codes. Providers may retain request data. Use anonymous examples without names or faces and check AI feedback for errors.

The automated tests mock AI responses. For a live smoke test use a synthetic handwritten sum, correct its transcription, confirm it, request marking, then try parent advice in each language.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000).

## Verification

- Run `npm run lint`, `npm run typecheck` and `npm test`.
- Run `npx playwright install chromium webkit` once for the browser tests.
- Run `npm run build` before `npm run e2e`. Playwright starts a local production build on port 3271.

## Pilot checks

1. On an iPad, choose Start lesson under Percentages in practice. Enter 14, then choose 80% and enter 72. Choose the sale price, multiply by 1.2 and enter 57.60. Expect a worked example about finding the original price.
2. Enter 72 for the game. Open the parent view, switch languages and verify the report describes the chosen method and successful follow-up.
3. Open Weekly report on the home screen. Switch languages and compare the two weeks. Counts use the submission date in Sydney, Monday through Sunday. Skipped questions count as submissions. A lesson counts as complete when the final check is submitted.
4. Start another lesson and refresh halfway through. Choose Resume lesson. After two Sydney calendar days, a new lesson starts with a memory check on a previously practised skill. A miss revisits a prerequisite and a correct answer increases the challenge.

## Device data

Use one browser profile per learner and return to the same site. Progress stays in local storage and is visible to anyone with access to that profile. Private browsing or clearing site data can lose it. If saving fails, the lesson continues in memory.

Under Weekly report → Your data, download a JSON copy or confirm deletion. Deleting browser progress leaves downloaded files intact. There is no import, cloud sync or account system. Use a fresh browser profile to repeat the introductory questions.
