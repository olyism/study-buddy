---
title: Study Buddy · Founder alignment and weekend prototype
date: "2027-01-01"
source: "codex://threads/01a2d023-d9bc-7e50-899d-96c1c2fc3127"
parent: 2027-01-01-founding-thesis.md
status: archived
topics: [founder-alignment, foundation-sprint, customer-zero, weekend-prototype, parent-research]
---

# Founder alignment and weekend prototype

## Where to pick up

**Decided here.** Save the [blank worksheet](../company/founder-alignment.md) for a private discussion with Sean. The six weekend briefs landed in [8c12272](https://github.com/olyism/study-buddy/commit/8c12272). The [prototype thread](codex://threads/01a2d030-5e01-74b1-a0d4-58e9bcaf913c) started from the [PRD](../product/pilot-prd.md) and [architecture](../engineering/architecture.md).

**Proposed.** Use a separate parent-facing landing page at the root to demonstrate the concept and support interviews. Keep the app accessible under a subdirectory.

**Open.** Founder commitments remain undecided. What would parents value beyond their usual tutor feedback? The fictional walkthrough provides no pilot results.

## Transcript

The opening request comes from the parent thread. Progress messages and tool logs are omitted. Heading levels and document links are adjusted for this archive.

**Founder**

I love this. Let's save this thread, commit and push the Founding Thesis v0.1 draft and the thread directly to main, then branch off a new thread for the founders' alignment worksheet.

**Codex**

### Study Buddy — Founders' Alignment

I've created the [Founders' Alignment Worksheet v0.1 (Draft)](../company/founder-alignment.md).

It's designed for you and Sean to complete independently before comparing your answers. The repository contains the blank worksheet only. Personal answers and confidential discussions should remain private.

#### What we'll explore

| Area | Questions |
|---|---|
| Mission and personal conviction | 1–2 |
| Customer Zero and child trust | 3–4 |
| Roles and responsibilities | 5 |
| Time and financial commitments | 6–7 |
| Funding and ownership | 8–9 |
| Decision-making and conflict | 10–11 |
| Exit and friendship | 12 |

I'd like to work through these with you individually, one question at a time, as we did with Office Hours and the Founding Thesis.

I'd also recommend Sean eventually undertakes the same exercise independently, before reading your answers. Discovering differences early is one of the most valuable outcomes of this exercise.

---

#### Q1 — What makes this worth doing?

You have a successful professional career, a family, creative ambitions, a novel you're writing and a finite amount of time.

Building Study Buddy into a meaningful company could consume a substantial portion of the next decade of your life.

Imagine it's 2032. You've spent five years building this company. Thousands of decisions, late evenings, difficult conversations, sacrifices and moments of discovery have brought you here.

**What would need to have changed in a learner's life for you to look back and feel that building Study Buddy was genuinely worth those five years?**

I'd love to understand your personal answer, including anything that goes beyond our published founding mission. What makes this particular problem worthy of such a significant chapter of *your* life?

**Founder**

ok Sean's not here, I think I should do this with him later, set this markdown file with a to do list at the end for topics for us to discuss

then, what's the next step?

**Codex**

Updated the [Founders' Alignment Worksheet](../company/founder-alignment.md) with a 60-minute discussion checklist at the end.

- **20 minutes** — Purpose, mission and Customer Zero.
- **25 minutes** — Responsibilities, time, finances, equity and decision-making.
- **15 minutes** — Risks, disagreements, exit and next steps.

We'll park this until Sean is available. The worksheet remains uncommitted.

### What's next?

Looking at our Foundation Sprint, we've made considerable progress.

| Deliverable | Status |
|---|---|
| Founding conversation | ✅ Complete |
| Office Hours discovery | ✅ Complete |
| Five research streams | ✅ Complete |
| Research synthesis | ✅ Complete |
| Customer Zero decision memo | ✅ Complete |
| Research-to-evals guide | ✅ Drafted |
| Founding Thesis v0.1 | ✅ Drafted |
| Founders' alignment worksheet | 🟡 Awaiting Sean |
| **Educational philosophy** | **Next** |
| **Product principles** | **Next** |
| Investor-style vision deck | Pending |
| Customer Zero experiment execution | Pending |
| Customer Zero PRD | Pending |
| Technical architecture and AI harness | Pending |
| Pilot scorecard | Pending |

#### I'd recommend educational philosophy and product principles next

We've established **why we exist**. We now need to establish **how we intend to teach and how we intend to build**.

I'd create two distinct documents.

##### 1. Educational Philosophy v0.1

`docs/education/learning-philosophy.md`

Our position on:

- Human ingenuity and lifelong learning.
- Learning independence and self-direction.
- Curiosity, creativity and multidisciplinary exploration.
- Discipline, purpose and high expectations.
- Productive struggle and mastery.
- The role of AI in intellectual development.
- The role of parents, teachers and human relationships.
- How we understand and measure learning.

This should draw heavily from Research 01–04 and our founding thesis.

##### 2. Product Principles v0.1

`docs/product/principles.md`

A decision-making framework for designers, engineers and AI agents.

Some emerging candidates:

- **Protect the thinking the learner came to practise.**
- **Give parents insight without making children feel watched.**
- **Personalise the next step. Keep the horizon open.**
- **Earn trust through evidence and intellectual honesty.**
- **Respect the learner's time.**
- **Design for increasing independence.**
- **Make room for discovery and surprise.**
- **Strengthen human relationships.**
- **Measure success beyond the product.**
- **Give learners ownership of their history.**

Each principle should eventually include concrete examples, trade-offs and evaluation criteria.

#### How these fit together

```mermaid
flowchart TD
    A["Founding Thesis<br/>Why we exist"]
    B["Educational Philosophy<br/>How we believe people learn"]
    C["Product Principles<br/>How we make decisions"]
    D["Research & Evidence"]
    E["Product Requirements"]
    F["Architecture & AI Harness"]
    G["Evaluations"]
    H["Customer Zero"]

    A --> B
    A --> C
    D --> B
    B --> C
    C --> E
    E --> F
    F --> G
    G --> H
    H --> D
```

These two documents will become particularly valuable when we start developing with AI agents. They'll provide concise, durable context derived from our research and convictions.

**My recommendation is to branch off a new thread for Educational Philosophy v0.1**, work through it conversationally as we did with our founding thesis, and then translate it into actionable product principles.

**Founder**

I want to prototype something by the end of this weekend to share with Sean, "show, not tell", prototpye on the NextJS app is much easier to explain, so can you succinctly generate what you can from Education philosphy all the way to Pilot scorecard, so we have the context to vibe code the first customer zero app

**Codex**

I've condensed the remaining Foundation Sprint into six draft documents, ready to give us context for vibe coding this weekend.

#### Foundation Sprint v0.1

| Document | Purpose |
|---|---|
| [Educational philosophy](../education/learning-philosophy.md) | How we nurture human ingenuity and independence |
| [Product principles](../product/principles.md) | How our convictions shape design decisions |
| [Vision and demo narrative](../company/vision.md) | A two-minute pitch and walkthrough for Sean |
| [Customer Zero PRD](../product/pilot-prd.md) | What to build this weekend |
| [Technical architecture](../engineering/architecture.md) | Next.js implementation, curriculum interoperability and evaluation |
| [Pilot scorecard](../experiments/pilot-scorecard.md) | How we'll determine whether this actually helps |

I've kept the investor deck as a succinct narrative for now. The existing five research reports underpin these documents.

#### What I'd build this weekend

**One complete experience, from the child's perspective through to the parent's.**

1. **Explore** — A personalised, music-inspired maths experience.
2. **Learn** — Attempt a problem and receive guidance when needed.
3. **Return** — Fast-forward four days to a fresh independent question.
4. **Reflect** — Review and approve what gets shared with parents.
5. **Understand** — Switch to the parent experience and receive a trustworthy, actionable briefing.

The moment I want Sean to experience is when he reads the briefing and thinks, *“Actually, I don't need to check his homework tonight. I know what to do.”*

That is our product hypothesis in action.

#### Next step

I'd branch into a dedicated **Customer Zero — Weekend Prototype** thread using just the PRD and architecture document as initial context. I've included a ready-to-use coding prompt in the PRD.

We'll build alongside the existing prototype at `/pilot`, using fictional data initially, preserving the existing app and its unfinished work.

All six documents are saved locally, with their links verified. No application changes, commits or pushes yet.

**Founder**

let's commit and push these docs directly to main, then branch off a new thread for Customer Zero — Weekend Prototype and kick off the build using the PRD and architecture as context

**Codex**

✅ **Committed and pushed directly to `main`** — [8c12272](https://github.com/olyism/study-buddy/commit/8c12272)

All six Foundation Sprint documents are on GitHub. Your unrelated uncommitted work is preserved.

🚀 **New thread created and build kicked off:** [Customer Zero — Weekend Prototype](codex://threads/01a2d030-5e01-74b1-a0d4-58e9bcaf913c)

The new thread is building `/pilot` using the PRD and architecture brief, with a working demo for Sean as the goal.

**Founder**

let's save this thread too, then commit and push it along with the founders' alignment worksheet directly to main

now, let's spin up a separate thread, I want to look at vibe coding a 'wizard of oz' landing page, imagine this product has launched, how would be design and build a marketing landing page on the root (and the app under a subdirectory for now) so that it speaks to the parents, I can use this marketing landing page to convey to concept to Sean and also do customer research or like Kano research interviews
