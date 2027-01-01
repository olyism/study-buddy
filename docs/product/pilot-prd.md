# Customer Zero · Weekend prototype brief

Draft v0.2 · Start here · [Demo script](../company/vision.md) · [Principles](principles.md) · [Architecture](../engineering/architecture.md) · [Scorecard](../experiments/pilot-scorecard.md)

**Can a parent confidently skip an unnecessary homework check while remaining available to help?** Give Sean both sides of that decision in two minutes on a phone or iPad.

## Build this path

Use a permanent “Fictional demo” label and a learner reset control. Create paired demo codes at `/pilot`. Give each role its own sign-in route and open layout without an enclosing card. The time jump and adult observations are staged. Use only sample data.

| Scene | What Sean does | What the app shows |
| --- | --- | --- |
| 1 · Choose | As the learner, choose “My badges question” from sample schoolwork or “Pass”. | 42 badges, red to blue 2 ∶ 5. How many are blue? Allow a number, “I’m unsure” or a hint. “What does 42 count?” Answer key is 30. Pass ends quietly. |
| 2 · Return | Tap “Demo · Four days later”. Accept one invitation or finish. | Before any recap, split 32 rehearsal minutes between warm-up and practice in the ratio 3 ∶ 5. How many minutes for warm-up? Answer key is 12. Save the first try. Help is always available. |
| 3 · Review | Preview a trusted adult’s three sentences addressed to one parent. Remove detail, approve the exact version or keep private. Allow withdrawal. | Show only observations supported by this run. Use the sample below if the first answer followed a hint and the fresh answer was correct without help. |
| 4 · Decide | Sign in at `/pilot/parent`. Read the ordinary tutor update “We worked on ratios.” Choose a plan before opening any new note. | Offer “Check together”, “Offer help” or “Leave space”. Show the approved note, then invite a revised choice. With no permission, show only the ordinary update and plan. |

> With a hint, they found 30 blue badges, then answered 12 minutes correctly without a hint four days later after an invitation. We haven’t seen how they worked it out. Let them try the next one first and stay nearby if they ask.

If the second answer required help, say so and suggest offering to draw equal shares together. If the answer was incorrect, describe what remains open without diagnosing why. If skipped, omit that comparison. Never infer a method from a number.

## Ready to show

- Sean can complete the path, then replay it with sharing declined. Withdrawal clears the open parent view. Reset clears both roles.
- One warm, music-inspired learner view and one quiet parent view are enough. Use large touch targets, keyboard controls and text alongside colour. Defer skins, permanent accounts, uploads, AI chat and dashboards.
- The real [family trial](../memos/customer-zero-weekly-briefing.md) uses existing child-chosen work, a real delay and a human author. A demo choice cannot count as a changed action.

## Paste into the coding thread

> Build the fictional /pilot walkthrough in docs/product/pilot-prd.md using docs/engineering/architecture.md. Follow AGENTS.md and read the relevant installed Next.js guides. Keep the current home, percentages lesson, whiteboard and local progress untouched. Build the learner and parent path first, then test supported attempts, refusal, withdrawal and reset. Run the checks in the architecture note and give me the local demo URL and a short walkthrough.
