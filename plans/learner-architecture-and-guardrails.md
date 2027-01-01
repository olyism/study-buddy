# One learner flow, two worlds

Engineering plan · Baseline `7f7f16f` plus the uncommitted Cloud Club work · Fictional robotics preview first, paired access later

**Decision.** Keep one Next.js application. Extract the parts of Cloud Club that the next world would otherwise copy. Prove the boundary with the same ratio lesson in Plain and Cloud Club before building robotics. A learner should be able to change the presentation without changing a question, losing working or granting access to anyone.

This sequences the [learner worlds plan](learner-worlds.md) alongside the [weekend architecture](../docs/engineering/architecture.md). The [pilot brief](../docs/product/pilot-prd.md) and [foundation sprint](foundation-sprint.md) still govern what we are trying to learn. A useful outcome is a learner who can choose what to share and a parent who can decide when to help. A collection, a correct number and a simulated return cannot establish independence.

## Implementation status

Phases 1–3 share [the learner flow](../src/components/learner/Session.tsx) across Classic and Cloud Club. The [world contract](../src/components/learner/world.ts) and [dependency tests](../src/architecture.test.ts) separate presentation from marking and transport. The [catalogue](../src/content/ratios/index.ts) pins the original pair. Preserve the v1 snapshots when introducing future items. The [workflow](../.github/workflows/checks.yml) runs the checks below on pull requests and pushes to main. Making the check mandatory for merges is a repository setting.

Use the [Cloud Club guide](../docs/product/cloud-club/README.md) for local verification. The diagrams and risk table below describe the original review and intended boundaries. The fictional robotics preview, paired migration and live device and database checks remain separate work.

## Original baseline before phases 1–3

```mermaid
flowchart TD
  A["/app · StudyApp"] --> B["lesson, practice, study"]
  A --> C["Browser history and separate saved boards"]
  A --> D["Assistant → /api/coach"]
  E["/learner/cloud-club"] --> F["Preview · in-memory reducer"]
  F --> G["CloudClub · navigation, evidence UI and world"]
  G --> H["Exercise + Working"]
  G --> I["Encore · private, separate scoring"]
  I --> H
  J["/learner and /parent"] --> K["Pilot · classic screens, account and polling"]
  K -->|"paired learner opt-in"| G
  K --> L["/api/family → private Postgres"]
  M["/pilot role pages"] --> K
  K --> N["/pilot/session → demo Postgres or local SQLite"]
  L --> O["Role checks and projections"]
  N --> O
  F --> P["learning/pilot · shared transitions"]
  O --> P
  G --> P
```

The two HTTP paths are alternatives chosen by the host. The standalone preview has no family transport. The paired and demo routes share code while keeping identities, cookies and records separate. Preserve those distinctions.

| Priority and deadline | Evidence and consequence | Control |
| --- | --- | --- |
| High · before reusing content | [pilot.ts](../src/learning/pilot.ts) writes attempt versions but `describe` and `draft` read today's keys and units. In an isolated synthetic replay an unknown version still produced an approved note. Substituting a different key in memory changed the old draft and hid the note. | Freeze v1, resolve by revision, test replay. Never edit released items in place. |
| High · before a second UI | [Pilot](../src/app/pilot/Pilot.tsx) and [CloudClub](../src/app/learner/cloud-club/CloudClub.tsx) each calculate correctness and render review decisions. Classic accepts decimal notation and offers an initial pass. Cloud accepts digits and only sends pass at the later invitation. The themed error message gives a shares cue without recording a hint. | One result selector, explicit assistance policy, equivalent learner choices and tests across presentations. |
| High · before paired expansion | [Family route](../src/app/api/family/route.ts) reads JSONB directly as state. [Access](../src/app/pilot/session/access.ts) removes two parent fields from the learner object. New fields would flow through by default. Approvals check English text while translations are reconstructed. | Explicit projections, old-record fixtures and exact approved content binding before new stored fields. |
| Medium · before robotics | [Exercise](../src/components/learner/Exercise.tsx) already serves both main and bonus tasks, but imports its world CSS. [Encore](../src/components/learner/Encore.tsx) computes its own results. Labels, diagrams and nouns depend on badge and rehearsal branches. | Extract a shared shell and typed lesson. Separate private practice from recorded attempts. |
| Medium · before robotics | Exercise strings use the locale service, while home, review and collection force English. The appearance toggle unmounts components that own drafts. | Localise the shared shell and keep working above presentation changes. |
| Medium · before regular releases | [ESLint](../eslint.config.mjs) has Next and TypeScript presets. No tracked GitHub Actions workflow was present. The current [family browser test](../tests/cloud-club.spec.ts) mocks the API. | Require repeatable checks on a fresh checkout. Record the separate live-service gate. |

## Target dependency direction

```mermaid
flowchart TD
  Entry["Existing routes and account controls"] --> Host["Learner host · chooses adapter and presentation"]
  Host --> UI["Shared learner flow · invitation, exercise, result, review"]
  Host --> World["Plain, Cloud Club, later Rooftop Rescue"]
  World --> Slots["Tokens, art, avatar and decorative slots"]
  UI --> Slots
  UI --> Controls["Shared UI, scratchpad and translations"]
  Host --> Local["Preview adapter · memory only"]
  Host --> Remote["Paired or demo adapter · separate endpoints"]
  Remote --> Authority["Server · session, membership, permissions, concurrency"]
  Authority --> Core["Pure transitions and evidence"]
  Local --> Core
  Core --> Lessons["Immutable lesson definitions and arithmetic"]
  Lessons --> Skills["Skill and provisional syllabus mapping"]
  Authority --> Parent["Approved parent projection"]
```

The host supplies a display model and permitted actions to shared screens. A world gets decorative inputs such as a charm, avatar pose and reduced-motion flag. It never receives a household ID, session, raw attempt, answer key or parent note. An exercise owns its hint button and embeds the world's avatar. A theme can change colour at any time. A different problem story is a new content variant selected before starting.

## Before robotics · three small pull requests

### 1. Establish a reproducible baseline

- Inventory tracked **and untracked** changes with both developers. Include the Cloud Club sources, GLB, PNG, WebP, both dictionaries, stories, tests and matching lockfile in the same reviewable baseline. Keep Blender source and its build recipe under [the art folder](../docs/product/cloud-club/README.md). Exclude unrelated plan drafts, patch files, local credentials and generated Storybook output. Verify a fresh checkout builds without Blender.
- Add fixtures in [pilot.test.ts](../src/learning/pilot.test.ts) and [access.test.ts](../src/app/pilot/session/access.test.ts) for start, partial work, retries, skipped work, reviewed, approved, withdrawn and reset states. Freeze the two v1 items and sample note outputs in all three languages. Use synthetic data only.
- Add the CI checks below now. Record behavioural differences explicitly, then resolve them in the next two changes. Do not make a failing test the permanent baseline.

### 2. Give the ratio lesson one definition

- Add `src/learning/ratio.ts` for pure split arithmetic and `src/content/ratios/` for immutable definitions. Keep [pilot.ts](../src/learning/pilot.ts) as the compatibility entry point. Retain `badges@1`, `rehearsal@1`, their existing event names, displayed wording and keys. Keep the existing two-task state machine. No database change for the preview.
- Define a lesson by ID and revision, skill ID, ordered item IDs and practice policy. Define each item by revision, total, ordered parts, target index, unit key, prompt, hint and worked-example message keys. Derive bars and numerical answers from one definition. Use named values in localised templates. Validate uniqueness, positive integer parts, target range, divisible totals for whole units, unit consistency and translation parity. Independently assert **30, 12, 20, 32, 15** for the current five items. Test a first-part target and the three-way bonus.
- Keep `math.ratio.split-total@1` distinct from the partial NSW link to `MA4-RAT-C-01`. Preserve [the research limits](../docs/engineering/research-to-evals.md). A missing mapping permits generic practice. A missing item revision cannot be marked by guessing. No year placement or mastery claims.
- Route result display, draft evidence and bonus feedback through the same pure selectors. Preserve every first answer, skip, retry and hint flag. A hidden hint is still used. Keep neutral mismatch feedback separate from optional coaching. Offer the existing shares cue through the recorded hint action. A new independent check starts without help. Bonus answers never enter family progress.
- Accept existing numeric forms including zero and decimal equivalents in the common input. Preserve digit-only keyboard convenience for whole units. Test empty, malformed, negative, non-finite and over-limit values against the existing server contract. No silent coercion or rounding.

**Exit test.** Load a saved v1 attempt alongside a synthetic v2 with a different key and nouns. It must still render the original question, result, units and approved note. Unknown revisions preserve the stored record, suppress unverified evidence and offer recovery. A missing legacy session revision maps only to the original known pair. Never silently reset or reinterpret edited data.

### 3. Extract the shared learner experience

- Move [Exercise](../src/components/learner/Exercise.tsx), [Working](../src/components/learner/Working.tsx) and their layout styles into `src/components/learner/`. Extract shared invitation, result, retry, pass, later check and review controls from Cloud Club and Classic. Introduce a small typed `World` contract and default Plain presentation. Keep `Pilot` responsible for account actions, transport, polling and role routing. Adopt the shared views one scene at a time. Preserve the classic demo's permanent fictional label, reset, staged time jump and parent decision sequence.
- Keep the full-width exercise, answer controls and circular help target common. World-specific home art, crew pass, setlist and collectibles stay in `src/worlds/cloud-club/`. Reuse [UI primitives](../src/components/ui/), tokens, Radix and shared icons. Use scoped CSS variables for theme overrides. A world can omit every illustration and still work.
- Session state owns scene, item and evidence. The host owns presentation and navigation. Key ephemeral drawing, typed work and unsent input by run and item, outside the skin subtree. Preserve them across hint, locale, presentation and temporary navigation changes. Clear them on completion, explicit reset, session loss or revocation. Keep the local [saved whiteboard](../src/app/working/useWorking.ts) separate. Extract stroke helpers only if both editors need the same behaviour.
- Replace hardcoded shell strings, validation, metadata, feedback, note labels and alt text with complete English, Simplified Chinese and Traditional Chinese messages. Use `useText()`, server `translator(locale)` and `LanguageSelector`. Keep role URLs unprefixed. Add stories for Plain, Mint, missing assets, reduced motion, long translations, keyboard focus, hint shown and withdrawn sharing.
- Keep [Mint](../src/worlds/cloud-club/Mint.tsx) lazy. Load Three.js and the selected model on the relevant stage only. Verify slow load followed by navigation, failed import, absent WebGL, missing node, context loss and repeated remounts. Stop frames and release resources. PNG then text/icon fallback must leave hint and exercise usable. Keep models and preview artwork public and fictional.

**Go/no-go for robotics.** Run the same synthetic lesson in Plain and Cloud Club and compare events, attempts, hints, results and parent projections. Exercise a third throwaway theme with no artwork and a synthetic item whose nouns and target differ. It must require no new scoring, permission, session or exercise code. Until this passes, keep robotics work to concept art.

## With robotics · one fictional preview

Register one world and one reviewed variant under the existing learner preview pattern. Keep the current Cloud Club URL. Use sensors and rooftop watering with the same mathematical targets, plus the robot and greenhouse art. Verify the selected variant controls every prompt, hint, unit, solution and accessible description. No badge or rehearsal text may leak into the robot story.

Use an in-memory adapter. No pairing, account lookup, family API, saved boards, analytics or AI calls. A refresh clears the run. Permit Plain fallback within the same item. Compare network requests on both previews and verify that introducing robotics does not fetch robot assets on Cloud Club, sign-in, marketing or parent screens. Disable the registry entry to roll back.

## Before paired robotics or saved weekly packs

1. **Prepare readers first.** Add a runtime decoder for the family `progress` JSONB and demo state at their respective route boundaries. Accept existing null starts, legacy v1 states and supported versioned states regardless of JSON key order. Reject partial or unknown formats without overwriting them. Keep prior definitions and translations available. Never infer family identity from a pack. Keep [local progress](../src/app/useProgress.ts) and `study-buddy.working.v1` untouched, including existing export, invalid-data and storage-failure paths.
2. **Pin a run.** After [family checks](../docs/engineering/family-access.md), the server resolves a manual assignment and pins a run ID, pack, item order, variant and revisions at start. Apply changes only to future runs. Keep existing households on v1 until explicitly assigned. The current [schema](../supabase/migrations/202701010001_family.sql) holds one progress object. Decide retention, access and deletion before introducing a history table. Never repurpose reset as a weekly rollover.
3. **Keep authority on the server.** Extract shared server-only access helpers out of the pilot route tree when both routes next change. Retain separate authentication, storage, cookie paths and expiry. Preserve origin checks, role-bound session, active membership, household joins, expiry, revocation and action validation. Explicitly allowlist fields for both roles. No private work, drafts, hidden attempts or selected interests in parent payloads, errors or version signals.
4. **Bind approval to what was previewed.** Generate the candidate on the server. Tie it to the recipient, run, included evidence, revision and reviewed rendering bundle. Verify that exact preview on approval. Keep immutable equivalent translations, and require fresh approval for a meaning change. Preserve legacy wording and its validation path. No note before a parent plan. Edits, reversal of edits and withdrawal invalidate it. After an unknown write outcome, refetch before showing success. Never assume a local click revoked remote access.
5. **Release in two stages.** Deploy compatible readers everywhere before enabling new writes. Keep transaction locks and compare the role-visible version under lock. A repeated view after reset can have the same hash. Bind pending learner actions to a run generation as well, without signalling private changes to the parent. On a conflict return the latest allowed view, retain only still-relevant local work and request review. Never auto-replay approval. Rollback disables new assignments first and retains compatible readers. Do not deploy an old writer over newer records.

| Required verification | Expected behaviour |
| --- | --- |
| Two tabs, double submit, stale poll, reset then same scene, lost response after commit | One accepted attempt. No stale answer or approval enters another run. Refresh reconciles state. |
| New pack during rehearsal, locale switch, unknown ID, interrupted rollout | Existing item, key and reviewed text stay pinned. A bad new pack leaves v1 usable. No silent fallback to a different question. |
| Pass before starting, skip either task, retry after help, all skipped, private encore | No invented success, method, elapsed time or consent. Display demo timing only as staged. Real elapsed time needs recorded dates. |
| Parent plan before and after approval, remove one detail, undo, withdraw from another tab | Parent sees only the approved subset after choosing a plan. The next read removes all withdrawn notes and translations. Visible pages reconcile on polling and returning to the tab. |
| Denial, role mismatch, another family, replayed pairing, revoked device, demo cookie on family route | Use disposable identities and separate browser contexts against a dedicated test database. Verify denied operations do not change state. Repeat pairing, errors and revocation in both Chinese locales. Keep secrets out of traces. |

Before a real family trial, complete the existing readiness decision. A mock, a staged four-day jump and a passing build are insufficient evidence for using real child work.

## Guardrails for the two developers

**Proposed addition to [AGENTS.md](../AGENTS.md), to land with the first refactor.**

> Start with the existing learner screen and lesson definition. A world supplies artwork, tokens, optional decorative components and localised story references. It cannot mark answers, decide who sees evidence, persist work or call a provider. Keep released question revisions immutable. Change the version and test the previous one. Keep private practice out of reports. When changing shared behaviour, add a Plain and themed regression case, include all three languages and describe what happens to an unfinished session. Coordinate shared contract changes before editing and stage only your own files.

**Make the rules executable.** Add a repository-owned pull request workflow in `.github/workflows/checks.yml` and expose the same commands via [package.json](../package.json). Start with a clean Node 24 checkout and `npm ci`. Run without production credentials.

| Gate | Implementation and failure example |
| --- | --- |
| Dependencies | Extend [ESLint](../eslint.config.mjs) with scoped restricted imports. Worlds can use UI, icons, translation types, approved slots and their own assets. Deny route, database, provider, other-world and scoring imports. Core cannot import React, Next, browser storage or worlds. Resolve aliases, relative paths, re-exports and dynamic imports in a small TypeScript dependency test where lint cannot follow them. Include deliberately invalid fixtures. |
| Data flow | Block direct transport and persistent storage in worlds. Verify preview request allowlists and unchanged storage in browser tests. Keep essential server checks independent of lint. A learner response must never trigger an AI request. |
| Content and evidence | Run `npm test` for contract fixtures, released-item snapshots, independent keys, language placeholders, revoked notes and role projections. Fail an edited v1 even if its new arithmetic is correct. |
| UI | Run `npm run lint`, `npm run typecheck`, `npm run build` including Storybook, then `npm run e2e` with Playwright Chromium and WebKit installed. Run targeted `AUDIT=1` checks for changed scenes. Cover keyboard, screen-reader labels, reduced motion, phone, tablet and desktop, no horizontal overflow and the full-width working area. Use synthetic fixtures for captures. |
| Release | Require green checks on the merged revision. Run separate disposable Postgres integration tests for access, schema or projection changes. Keep privileged jobs off untrusted pull requests. Manually verify touch drawing, animation and fallback on a physical iPad before the family trial. |

Keep work parallel by agreeing on the lesson and display types in one small change. One developer can then own the adapter and replay fixtures while the other moves UI and stories against those fixtures. Review each other's changes to consent, storage or scoring. Assign one editor per shared file per change. Use `/review` before merge and `/plan-eng-review` for a new persistence or trust boundary. Track health trends separately from merge criteria.

## Later work and exclusions

- **Conversational help.** Keep the existing static avatar hint. [Local Assistant](../src/app/Assistant.tsx) and [the coach endpoint](../src/app/api/coach/route.ts) support a separate consent and code flow for images, marking and advice. Do not reuse that as paired authority. Before chat, decide consent, retention, cost limits and withdrawal. Start with a server-authorised single cue for the current task, record support before delivery and fall back to a reviewed hint. Exclude raw boards, voice, other family data, parent plans and future checks by default.
- **Automation.** Keep authoring manual. Later a model can propose pack drafts subject to independent arithmetic, translation and educator review. No direct publication or scoring authority.
- **Commercial scale.** Defer a service split, universal curriculum engine, cross-device whiteboard sync, theme marketplace, new jurisdiction and large animation framework. Revisit with evidence from two working worlds. The percentages lesson and six-topic local study paths keep their existing rules and history.

## Original verification baseline

At the working-tree baseline, lint, TypeScript and all 36 unit tests passed. The synthetic revision replay above used a disposable in-memory copy. No family account, production data or external AI service was used. This plan does not certify deployed access controls or device performance.
