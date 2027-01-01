# Study Buddy · Foundation Sprint

[Linear board](https://linear.app/oly-su/project/study-buddy-foundation-sprint-d1183075ed42/issues) · [Milestones](https://linear.app/oly-su/project/study-buddy-foundation-sprint-d1183075ed42/overview) · [Decision memo](../docs/memos/customer-zero-weekly-briefing.md)

**Can a learner-approved note change a parent’s decision beyond what their tutor already tells them?**

**Next family discussion — [11 · Pilot readiness](https://linear.app/oly-su/issue/OLY-12).** Start with the blank worksheet and the fictional demo. Agree privately on whether to proceed. The deck and tooling review can progress independently.

Use Linear for live status and ownership. Tick a box here when its specific output exists. A completed draft still needs discussion. A fictional demo provides no family evidence.

## 1 · Define the bet

- [x] 00 · Challenge the assumptions in Office Hours and [select a test](../docs/threads/2027-01-01-office-hours-research-synthesis.md). [OLY-2](https://linear.app/oly-su/issue/OLY-2)
- [x] 01 · Draft [Founding Thesis v0.1](../docs/company/founding-thesis.md). [OLY-3](https://linear.app/oly-su/issue/OLY-3)
- [x] 02 · Prepare the [founder alignment worksheet](../docs/company/founder-alignment.md). Keep individual answers private. [OLY-4](https://linear.app/oly-su/issue/OLY-4)
- [x] 03 · Define the [learning philosophy](../docs/education/learning-philosophy.md) and [product principles](../docs/product/principles.md). [OLY-5](https://linear.app/oly-su/issue/OLY-5)
- [x] 04 · [Research alternatives](../docs/research/market-and-competition.md), including a short update from an existing tutor. [OLY-6](https://linear.app/oly-su/issue/OLY-6)

## 2 · Prepare the pilot

- [ ] [05 · Create the investor vision deck](https://linear.app/oly-su/issue/OLY-10). Expand the [two-minute walkthrough](../docs/company/vision.md) and label untested claims about demand and pricing.
- [ ] [06 · Evaluate gstack](https://linear.app/oly-su/issue/OLY-11). [Installation](../scripts/setup-gstack.sh) and [Office Hours](../docs/threads/2027-01-01-office-hours.md) are complete. Record which workflows to keep and why.
- [x] 07 · Write the [Customer Zero prototype PRD](../docs/product/pilot-prd.md) covering both roles and the choice to decline sharing. [OLY-7](https://linear.app/oly-su/issue/OLY-7)
- [x] 08 · [Review the architecture](../docs/engineering/architecture.md) against the existing app and separate the fictional demo from family data. [OLY-8](https://linear.app/oly-su/issue/OLY-8)
- [x] 09 · Draft the [pilot scorecard](../docs/experiments/pilot-scorecard.md) with workload measures and stop conditions. [OLY-9](https://linear.app/oly-su/issue/OLY-9)

## 3 · Test with families

- [x] 10 · Build the [fictional two-role demo](../src/app/pilot/page.tsx). See the [prototype handoff](../docs/threads/2027-01-01-founder-alignment-and-weekend-prototype.md). [OLY-13](https://linear.app/oly-su/issue/OLY-13)
- [ ] [11 · Confirm readiness](https://linear.app/oly-su/issue/OLY-12). Discuss founder commitments privately. Confirm educator fit, voluntary participation, sharing boundaries, dates and decision rules with both households.
- [ ] [12 · Run two manual cycles](https://linear.app/oly-su/issue/OLY-14) only after 11. Compare ordinary tutor feedback with a child-approved, human-written note after a fresh independent attempt. Respect a pass and follow the scorecard’s stop rules.
- [ ] [13 · Decide whether to continue, revise or stop](https://linear.app/oly-su/issue/OLY-15). Review each household privately. Share only the non-identifying decision, strongest contrary evidence, next action and owner.

Steps 00–10 preserve the revised sequence from the [founding conversation](../docs/threads/2027-01-01-founding-conversation.md). Steps 11–13 extend it through the Customer Zero decision.

## Hand off a step to a new thread

See the [Linear workflow guide](../docs/linear.md) for board settings, ownership and a sample handoff.

1. Use the milestone as the epic and one numbered issue as the story. Name the thread `Foundation 05 · Vision deck · OLY-10`, for example. Move the issue to In Progress when work starts.
2. Read the linked evidence. Add a sub-issue only when a task needs its own owner or can finish independently. Use In Review when another person needs to check the output.
3. Link the deliverable or a non-sensitive decision in the issue. Tick the matching box, move the issue to Done and note which step comes next. If archiving a discussion, follow the [thread guide](../docs/threads/AGENTS.md) and link the archive here.

Keep identifiable family information, private founder answers and raw observations out of Git, Linear and agent threads. Updates between this checklist and Linear are manual.
