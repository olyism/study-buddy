# Study Buddy

Year 7–8 maths practice with an optional local profile, six-question diagnostic, adaptive five-question sessions and a separate guided percentages lesson. The skill map covers selected NSW Stage 4 foundations in percentages, fractions, decimals, ratios and rates, algebra and geometry. It is a practice sample. A teacher should review coverage and difficulty before broader use.

## Where work stands

**[Open the Foundation Sprint Kanban board](https://linear.app/oly-su/project/study-buddy-foundation-sprint-d1183075ed42/issues)** · [Milestone progress](https://linear.app/oly-su/project/study-buddy-foundation-sprint-d1183075ed42/overview) · [Repo checklist](plans/foundation-sprint.md)

In Linear, choose **Display options → Board** and set **Columns → Status**. Turn on **Show empty columns** to see the whole workflow. Start with **In Review** to see who needs feedback, then **In Progress** to see who’s working on what. Pick up ready work from **Todo**.

| Backlog | Todo | In Progress | In Review | Done |
| --- | --- | --- | --- | --- |
| Waiting for a decision or dependency | Ready to start | Someone is working on it | Feedback needed | Deliverable verified and linked |

Use the [Linear workflow guide](docs/linear.md) to pick up a card, connect a Codex thread and hand work over. Linear tracks live status and ownership. Git tracks deliverables and decisions.

## Vercel deployments

[Check and deploy production](.github/workflows/deploy.yml) runs on pushes to `main` except those limited to root Markdown files, `docs/` and `plans/`. These docs-only pushes normally use no CI minutes or Vercel deployment quota.

Production requires both a change to a [listed build input](.github/production-paths) and successful [checks](.github/workflows/checks.yml) on that commit. Failed or canceled checks leave production unchanged. Pull requests run checks without the production job.

Other branches keep Vercel previews. See the [deployment guide](docs/engineering/vercel-deployments.md) for filters, short-lived credentials, verification and recovery.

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

## Invite-only family accounts

1. Open [Parent sign-in](https://study-buddy-ruddy-sigma.vercel.app/parent) and sign in with your invited email and temporary password. Choose a new password when prompted.
2. Under **Account & family**, select **Create pairing code**. On a different device or browser profile open [Learner sign-in](https://study-buddy-ruddy-sigma.vercel.app/learner). Enter the code within ten minutes. No child email is needed.
3. Try the sample activity and choose what to share. The parent selects a plan before seeing an approved note. Try withdrawing it, then revoke the device from the parent page.

Each founder has an independent household. To test together, one parent must issue the code for the other person's learner device. Keep the activity fictional. The [public demo](https://study-buddy-ruddy-sigma.vercel.app/pilot) uses separate credentials and storage.

See [Family access and provisioning](docs/engineering/family-access.md) for developer setup, account management, permissions and test cases. Review [AGENTS.md](AGENTS.md) when working in parallel. Share credentials through a private channel and keep them out of project files.

## Family practice

Choose a school year, buddy, interest and weekly goal. Take the starting check or choose a topic. Daily practice revisits missed topics and adjusts difficulty based on year and recent answers. Finish a session to count it towards the weekly goal. Use the same browser profile to return.

The weekly report supports Simplified Chinese, Traditional Chinese and Australian English. Select this week or last week to shift the four-week window. Bars show the fraction correct among independent submissions, including skips and delayed checks. The map uses up to five answers per topic, across all dates on the home screen and within the selected week on the parent screen. Strong requires at least three attempts, 80% correct and a correct latest answer. The labels are practice indicators, not formal grades. Download a text report for the selected week or use Your data for a full JSON export.

## Optional AI

The Study Buddy production domain uses the Vercel Function’s OIDC token and a SHA-256 verifier for a randomly generated 192-bit family code. Only the verifier is stored in source. Other deployments default to AI off. To rotate the production code or enable a separate deployment, set a random server-only `STUDY_BUDDY_AI_CODE` of at least 16 characters and supply `AI_GATEWAY_API_KEY` or Vercel deployment OIDC credentials. Use .env.local for local development or the project environment settings on Vercel, then restart or redeploy. To disable AI, explicitly set STUDY_BUDDY_AI_CODE to disabled and redeploy. Removing that variable restores the production pilot code. Give the access code only to participating parents. Gateway use may cost money. Configure spend limits and check the provider’s privacy and retention terms before enabling it for families. The shared code is a pilot access gate and does not verify parental identity.

Each AI request requires parent consent and the code. The site sends a resized JPEG for transcription. The student reviews and corrects the text before marking. Marking sends only that confirmed text, year, interest and selected language to the model. Parent advice sends the selected language and six pairs of recent correct and attempted counts. Requests use OpenAI GPT-4.1 mini via Vercel AI Gateway. The app does not persist uploads, transcripts, AI responses or codes. Providers may retain request data. Use anonymous examples without names or faces and check AI feedback for errors.

The automated tests mock AI responses. For a live smoke test use a synthetic handwritten sum, correct its transcription, confirm it, request marking, then try parent advice in each language.

## Frontend

The Next.js App Router uses React and Tailwind CSS 4 through PostCSS. Shared [UI components](src/components/ui/) use Radix primitives for selection, disclosure, dialogs and destructive confirmations. Use native links, buttons and form fields for standard browser actions. Use Tailwind utilities in JSX or in the component layer with `@apply`. CSS Modules scope route-specific layouts, responsive rules and artwork. Controls with `data-ui` supply their own button styling and inherit the global focus outline.

### Languages

The [locale registry](src/i18n/locales.ts) maps each marketing URL to the language tag used in HTML, alternate links and saved preferences.

| Language | Tag | Home | Pricing |
| --- | --- | --- | --- |
| Australian English | `en-AU` | `/en` | `/en/pricing` |
| Simplified Chinese (简体中文) | `zh-Hans` | `/ch` | `/ch/pricing` |
| Traditional Chinese (繁體中文) | `zh-Hant` | `/zh` | `/zh/pricing` |

**How language selection works**

An explicit marketing URL always wins. For `/` and `/pricing`, the [proxy](src/proxy.ts) redirects using the saved choice, then the browser’s `Accept-Language` preferences, then Australian English. The [language selector](src/components/ui/LanguageSelector.tsx) saves a first-party `study-language` cookie for one year. On marketing pages it switches to the same page in the selected language. Use [AppLink](src/app/_landing/AppLink.tsx) when linking into the app so the current language carries over.

The [app layout](src/app/AppLayout.tsx) uses the same preference order for `/app`, `/pilot`, `/parent` and `/learner`. These URLs stay unprefixed. Switching languages updates the page in place and preserves progress. The preference belongs to the browser, so a parent and learner on separate devices can choose independently.

**Writing and translating copy**

Use `const tr = translator(locale)` on the server or `const tr = useText()` in a client component under `LanguageProvider`. The English message is the key. For example, `tr("Year {year}", { year: 8 })` renders as “8 年级” or “8 年級”. When adding or changing a key, update both [Simplified Chinese](src/i18n/zh-Hans.json) and [Traditional Chinese](src/i18n/zh-Hant.json). Translate whole sentences so each language can reorder named values. Keep stored answers, progress and identifiers language-independent.

Write Simplified Chinese for mainland readers and Traditional Chinese for Taiwan readers. Use familiar local terms such as 登录、账号、设备 and 登入、帳號、裝置. Address parents respectfully with 您 and speak directly to learners with 你. For sign-in, pairing and recovery messages, tell the reader what to do next.

**Extending and checking the setup**

- For a new marketing page, add a static route under `src/app/[lang]`, use the shared `seo()` helper for canonical and alternate URLs and add its bare path to the proxy matcher. Set `SITE_URL` to the public origin at build time when moving off the current Vercel domain.
- For a new language, extend the locale registry, register its dictionary in [messages.ts](src/i18n/messages.ts) and add [report and advisor copy](src/content/report.ts).
- Run `npm test` for dictionary and lesson checks. After `npm run build`, run `npx playwright test tests/languages.spec.ts tests/family-languages.spec.ts` for routing, language switching and family access. The family tests use separate browser contexts and mocked sessions.

### Design system

Open `/design-system` directly for the Storybook catalogue. It is unlinked and marked noindex, but anyone with the URL can view it. Use only fictional examples. Both `npm run dev` and `npm run build` generate this snapshot. For live editing run `npm run storybook` on port 6006. Run `npm run build-storybook` to refresh the snapshot after changes.

Use the shared [Heroicons](src/components/ui/icons.ts) for new UI. Existing learner screens also use Lucide. Keep stories next to their components in [src/components/ui](src/components/ui/) and exercise real interactions, including disabled and keyboard states.

## Local development

Use Node.js 24 and npm. Run `npm ci`, then `npm run dev` and open [localhost:3000](http://localhost:3000).

## Verification

- Run `npm run lint`, `npm run typecheck` and `npm test`.
- Run `npx playwright install chromium webkit` once for the browser tests.
- Run `npm run build` before `npm run e2e`. Playwright starts a local production build on port 3271.

### Accessibility checks

Run `npm run build` followed by `npm run audit:a11y`. This runs the browser suite with axe and horizontal overflow checks at named steps. Screenshots in `test-results/` are replaced on each run. Keep them private because they can include temporary demo codes. See the [accessibility audit](docs/engineering/accessibility.md) for coverage and manual checks.

## Pilot checks

1. On an iPad, choose Start lesson under Percentages in practice. Enter 14, then choose 80% and enter 72. Choose the sale price, multiply by 1.2 and enter 57.60. Expect a worked example about finding the original price.
2. Enter 72 for the game. Open the parent view, switch languages and verify the report describes the chosen method and successful follow-up.
3. Open Weekly report on the home screen. Switch languages and compare the two weeks. Counts use the submission date in Sydney, Monday through Sunday. Skipped questions count as submissions. A lesson counts as complete when the final check is submitted.
4. Start another lesson and refresh halfway through. Choose Resume lesson. After two Sydney calendar days, a new lesson starts with a memory check on a previously practised skill. A miss revisits a prerequisite and a correct answer increases the challenge.

## Device data

Use one browser profile per learner and return to the same site. Progress stays in local storage and is visible to anyone with access to that profile. Private browsing or clearing site data can lose it. If saving fails, the lesson continues in memory.

Under Weekly report → Your data, download a JSON copy or confirm deletion. Deleting browser progress leaves downloaded files intact. There is no import, cloud sync or account system. Use a fresh browser profile to repeat the introductory questions.

## Working out

Open **Working out** on any question. Choose a pencil colour, erase whole strokes or add notes and emoji. Drag items to move them and tap to edit or remove them. Use **Back to answer** to keep working on the question. At the end of a lesson, **Show my working** lets you review each board alongside the question.

Drafts last until a refresh or a new lesson. **Save my working** stores a snapshot in this browser only. Save again to update it. Find saved boards under **Saved working** on the home screen. Anyone using this browser profile can see them. Delete a board there or erase all progress to remove all saved boards. Working is excluded from scoring, weekly reports and JSON downloads.
