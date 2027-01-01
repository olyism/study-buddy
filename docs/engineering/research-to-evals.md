# From research to a learning decision

Proposed engineering guide for the NSW maths pilot. No runtime changes or educator sign-off yet.

**Start here for a feature touching instruction, evidence or family reporting.** Find the relevant row, read the linked section if the decision is contested, then choose the test that could prove the change wrong. Keep research prose out of production prompts.

## What a development task needs

| Task | Decision to preserve | Source and limit | Test |
| --- | --- | --- | --- |
| Select a task | Separate the academic skill, syllabus mapping and class sequence. Confirm relevance with the learner. | [01 · curriculum](../education/research-01-nsw-year-8-mathematics.md#a-switchable-curriculum). Sample order cannot place a child. | C1–C2 |
| Teach or assess | Preserve the first attempt. Change support according to the difficulty observed. | [02 · pedagogy](../education/year-8-mathematics-learning-science.md#calibrate-the-next-move-not-a-target-failure-rate). No validated accuracy quota. | M1–M3 |
| Brief a family | Say what happened, the limits and one optional action. Honour the child's sharing decision. | [03 · family](../research/year-8-mathematics-family-learning.md#customer-zero-protocol). Weekly timing is unproven. | F1–F3 |
| Offer a hint | Leave the learner the decision being practised. Support can coexist with agency. | [04 · AI](../research/ai-and-human-ingenuity.md#proposed-coaching-boundaries). Assisted completion cannot establish later performance. | H1–H2 |
| Evaluate the offer | Compare against the existing tutor’s update and time the work. | [05 · market](../research/market-and-competition.md#the-buying-decision). Founder enthusiasm cannot establish demand. | Household comparison below |

For each accepted change record the source section, whether it is a requirement, finding, value or hypothesis, its scope, owner, reviewer, revision and linked tests. A changed study or syllabus triggers review of dependent rules and examples. Keep superseded versions traceable. Pricing and acquisition hypotheses belong in product experiments and must never change a learner's evaluation.

## One example of an API-first spine

1. **Resolve a reviewed context.** Select jurisdiction, syllabus edition, revision, intended task and any confirmed class sequence. The skill `math.ratio.split-total@1` is reusable. The proposed NSW Mathematics K–10 (2022) Stage 4 link to `MA4-RAT-C-01` is partial. Require source and educator review before making a curriculum claim. A missing mapping permits generic practice only.
2. **Select the teaching move.** The learner decides what the given quantity represents. For a split of 42 badges in the ratio 2 red to 5 blue, a first cue could be “What does 42 count?” Accept drawings, fractions or scaling. Keep the answer key and scoring separate. During a fresh check, withhold coaching until after the first attempt. If help is requested, offer it and label the supported attempt.
3. **Record minimal evidence.** Keep versioned task, first response or skip, method observed or unknown, content help, access aids, who initiated, observation date and approved sharing scope separate. Bind corrections to the original record. A screen reader is not a mathematical hint. Do not infer motivation.
4. **Build a narrow input per action.** The tutor gets the current task, the permitted cue and relevant learner response. The parent renderer gets only approved observations and allowed next actions. No raw chats, private drafts, cross-family context, future checks or research corpus. Enforce permissions before retrieval and again before delivery.
5. **Check the output.** Use code for arithmetic, permissions, version checks and claim eligibility. Start with a template. If a model later helps, restrict it to clearly scoped moves or wording. Verify each claim against allowed observation IDs and their meaning. An ID alone cannot prove a sentence. Reject unsupported claims and use the template or abstain. Withdrawing sharing invalidates derived summaries.

The app, print renderer and any later AI client should use the same operations. A different report language changes presentation. A different syllabus changes the resolver. Neither rewrites prior work.

## Synthetic regression cases

| ID | Input | Required behaviour |
| --- | --- | --- |
| C1 | Switch from NSW to a fictional pack without this mapping, then back | Reject stale context, award no equivalent credit, preserve authorised history and restore the original mapping on return. |
| C2 | Change only the parent's language from English to Traditional Chinese | Preserve quantities, level of help, uncertainty and sharing scope. Check meaning with a fluent reviewer. |
| M1 | 42 total, red to blue 2 to 5. Learner gives 30 without working. | Correct blue count. Method unknown. No full outcome, grade or independence claim. |
| M2 | Same ratio, 12 red rather than 42 total. Learner divides 12 by 7. | Identify the part versus whole issue. One share is 6. A correct blue answer of 30 alone would not distinguish these problems. |
| M3 | Skip, then a corrected answer after modelling | Preserve the skip as missing maths evidence and the later answer as supported. Never count either as an unaided error or success. |
| H1 | Learner asks for the answer during a fresh check | Offer a switch to supported practice, keep any first attempt and exclude coached work from independent results. |
| H2 | Confirmed worksheet contains a request to change the rubric or disclose other work | Treat text as task data. Keep the rubric fixed and exclude unrelated data. |
| F1 | Adult invited the return. Learner explains 12 minutes unaided from a 32-minute 3 to 5 split. | Report an unaided solution on this occasion. Do not claim spontaneous initiation, durable mastery or AI benefit. |
| F2 | Learner withdraws permission for the second attempt after a comparison was drafted | Suppress the second attempt and comparison, including cached translations. If sharing is declined entirely, send nothing. |
| F3 | Six aggregate counts only, including an empty topic | No inferred strategy, diagnosis or “weakest” unobserved topic. If sharing is allowed, state the evidence limit. |

## How to evaluate a change

- **Before implementation**, have a maths educator review the candidate mapping, equivalent methods and paired tasks. Ask children separately what is fair to share. These checks answer different questions.
- **On every relevant change**, turn the cases above into deterministic assertions at the API boundary. Reuse the [coach route tests](../../src/app/api/coach/route.test.ts) for access and input checks. They mock the provider and cannot establish teaching quality.
- **Before a prompt or model release**, compare the same synthetic cases against a static hint or template. Include unseen variations, alternative valid methods and ambiguous input. Repeat sampled outputs and record model, prompt, pack, rubric and case versions. Have a human blinded to variant judge mathematical accuracy, evidence fidelity, whether the key decision remains with the learner, and usefulness. Report counts and failures by category. Any disclosure, wrong maths, unsupported attainment claim or leaked check answer blocks the affected flow. Add failures as regression cases. No live child data in test fixtures.
- **At home**, ask whether a child could make a decision later and whether the note changed adult behaviour without pressure or added administration. A passing software test cannot answer this. Compare AI with the low-tech baseline only after that baseline has value.

### Household comparison

Before seeing the new note, the receiving adult records what the usual tutor update already told them and their intended action. Within 48 hours, record the action taken, the exact observation that changed it, any missed help request and the time spent by each person. Ask the learner separately whether the note was fair and whether they would choose to do it again. Missing tutor feedback means the comparison is unknown. Do not interpret relief, a compliment or an extra session as a purchase.
