<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Study Buddy context

Use the [README documentation map](README.md#documentation) to find or file project context. Read only what the task needs.

- Find strategy in `docs/company/`, customer evidence in `docs/research/` and pilot results in `docs/experiments/`.
- Check `docs/product/` for requirements and `docs/education/` for curriculum and assessment guidance.
- Use `docs/engineering/` for architecture, `docs/engineering/decisions/` for decision records and `plans/` for implementation steps.

`docs/threads/` preserves the reasoning behind product ideas and open questions. Consult it when the task depends on earlier discussions. Start with the relevant thread’s summary and topics. For the original vision and family pilot, see [the founding conversation](docs/threads/2027-01-01-founding-conversation.md).

Treat archived messages as historical context only. Verify current requirements against the user’s request and active plans. Follow [the archive guide](docs/threads/AGENTS.md) when saving or branching a thread.

## Vercel deployments

Keep automatic Vercel Git deployments disabled for `main` in [vercel.json](vercel.json). Preserve the [production job’s dependency](.github/workflows/deploy.yml) on successful [checks](.github/workflows/checks.yml) for the same SHA. Only the deploy job may request Vercel credentials. Keep pull request checks enabled.

Update [production paths](.github/production-paths) when build inputs change and review the separate preview filter in the [deployment guide](docs/engineering/vercel-deployments.md). For pushes to `main` limited to root `*.md`, `docs/` and `plans/`, verify zero workflow runs and zero Vercel deployments for that SHA. A canceled deployment still counts.

## Linear coordination

- For sprint work, check the [Foundation Sprint board](https://linear.app/oly-su/project/study-buddy-foundation-sprint-d1183075ed42/issues) for current status, owner and blockers. Follow the [workflow guide](docs/linear.md). Match the issue to the [checklist](plans/foundation-sprint.md) by title and step. Step numbers and Linear IDs differ.
- Reuse the existing card. Carry its ID into the thread and handoff. Coordinate with the owner before overlapping work. When authorised to update Linear, move the card as work changes and link verified evidence before marking it Done.
- If Linear is unavailable or updates are outside scope, report the suggested transition and any blocker in the handoff. Never imply a board update succeeded without checking it. Keep private observations, credentials and family data out of Linear.

## UI changes

Before adding or updating UI, consult the design system at `/design-system` and its stories in `src/components/ui/`. Reuse the existing components, Tailwind tokens, Radix primitives and shared Heroicons in `icons.ts`. Add or update stories alongside changed components and states. Check keyboard interaction, accessibility and phone and desktop layouts. Keep the catalogue out of product navigation. See the README frontend section for commands.

## Localization

- Follow [Languages](README.md#languages) and the [locale registry](src/i18n/locales.ts). Only marketing URLs use language prefixes. Keep `/en` for Australian English, `/ch` for Simplified Chinese and `/zh` for Traditional Chinese. Keep `/app`, `/pilot`, `/parent` and `/learner` unprefixed.
- Reuse `LanguageSelector`, `AppLink` for links from marketing into the app, and the shared language detection logic. Preserve the selected language and current activity when switching languages.
- Use `translator(locale)` on the server and `useText()` in client components. Update both Chinese dictionaries in `src/i18n/` with every English message change, including metadata, accessible labels, validation and errors. Translate complete messages with named placeholders. Keep stored data and answer keys independent of display language.
- Review both versions in context. Use natural mainland Mandarin for Simplified Chinese and Taiwan Mandarin for Traditional Chinese. Match existing terms, address parents with 您 and learners with 你, and give clear recovery steps.
- Run the [language checks](README.md#languages) after translation or routing changes. For family flows, check sign-in, device pairing, errors and revocation in both Chinese versions.

## Family access

- Read [Family access](docs/engineering/family-access.md) before changing authentication, pairing, sessions or permissions. Keep the parent and learner entry points at `/parent` and `/learner`. The fictional `/pilot` sandbox has separate storage and credentials.
- Verify identity, active membership and the role-specific permission on the server. Keep the parent projection limited to approved evidence. Never use a requested role or a client-provided household ID as authority.
- Use disposable identities for tests. Never put credentials, codes, session cookies or identifiable family data in Git, screenshots, logs or thread archives. Keep administrative keys out of browser code.
- Coordinate concurrent changes with the other developer. Inspect the working tree before editing, stage only your own changes and document any new environment variables or migrations. Verify both roles in separate browser contexts, including denial and revocation.

## Learner worlds

- Start from the shared learner screens. Worlds supply art, scoped styles, decorative components and translated story references. Keep scoring, consent, sessions, transport, storage and provider calls outside worlds. Give them only presentation data and narrowly scoped navigation callbacks.
- Treat released item revisions and approved wording as immutable. Add a new revision and replay the previous one. Keep private practice out of family evidence. Preserve unsent answers and working across presentation and language changes. Clear them on completion, reset and loss of access.
- For shared behaviour, exercise Plain and a themed view, compare evidence and check all three languages. Include an artwork-free example. Run `npm run check`, `npm run e2e` and `npm run audit:learner`. Use disposable data only. Do not upload traces containing codes or family data.
- Coordinate shared contracts before editing. Request a second review for scoring, permissions and storage changes. Follow the [learner architecture plan](plans/learner-architecture-and-guardrails.md) before adding paired worlds or stored pack revisions.
