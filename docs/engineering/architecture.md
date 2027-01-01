# Customer Zero · Weekend architecture

Draft v0.1 · [Prototype brief](../product/pilot-prd.md) · [Research and evals](research-to-evals.md)

## Fit with the existing app

Add an isolated Next.js App Router route at `src/app/pilot/page.tsx` with an interactive client component and scoped styles. Reuse the existing typography and visual language. Leave the home flow, whiteboard and percentages lesson alone. The topic counts in `src/learning/study.ts` lack evidence about help and method. Keep them and `/api/coach` outside this flow.

## Build in this order

1. **Model the maths.** In `src/learning/pilot.ts` expose typed, UI-independent operations for starting a sample, requesting help, submitting an attempt and returning. Use fixed tasks and deterministic keys. Store attempts in order with task version, response or skip, content help, access aids, initiation and method if observed. Preserve the original when correcting. If help comes before a response, there is no unaided result.
2. **Model sharing.** Derive a private candidate note from allowed observations. Let the learner remove observations and regenerate the text. Any edit cancels approval. Bind approval to a recipient and exact revision. The parent view receives only the ordinary update plus the approved projection after a plan is selected. Recompute on every change. Withdrawal invalidates all derived text.
3. **Connect the views.** Keep fictional state in memory. Refresh or reset starts over. No storage, uploads, analytics or model calls for pilot data. Role switching demonstrates the experience only. Real family access would require authenticated server-side authorisation and separate household records.
4. **Keep the curriculum replaceable.** Use one fixture for `math.ratio.split-total@1`. Keep the provisional NSW Stage 4 mapping to `MA4-RAT-C-01` separate from task wording, theme and arithmetic. It covers part of the outcome and needs educator review. Missing mapping permits generic practice only. Defer additional packs, HTTP endpoints and MCP.

## Check before showing Sean

Use Vitest for correct number with unknown method, wrong answer, skip, help before answering, correction and revoked approval. Use Playwright for the [brief](../product/pilot-prd.md) at phone and tablet widths, including back navigation and reset. Prioritise M1, M3, H1, F1 and F2 in the [case library](research-to-evals.md#synthetic-regression-cases).

Run `npm run lint`, `npm run typecheck`, `npm test`, `npm run build` and `npm run e2e`. Use gstack review or QA if it helps catch a specific issue. Record what it caught and time spent before adopting it as a routine. A successful walkthrough leaves the family hypothesis open.
