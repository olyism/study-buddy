---
title: Study Buddy · Synthetic personas and parent review
date: "2027-01-01"
source: "codex://threads/01a2d0bd-e95f-7cc2-8f7e-58fdaeca3fb3"
parent: null
status: archived
topics: [synthetic-personas, landing-page, weekly-brief, pricing, sign-up]
---

# Synthetic personas and parent review

## Where to pick up

**Agreed decisions.** Keep [Jo, the parent and customer](../../.agents/parent/persona.md) and [Alex, the learner](../../.agents/child/persona.md) in separate profile folders under `.agents/`. No sub-skills yet. Only Jo reviewed the marketing pages.

**Proposals.** Explain the weekly routine on the first screen, move the sample brief higher and consider a waiting list. No changes to the marketing pages were agreed.

**Open questions.** Would real parents choose the free plan? What would justify A$79 per month alongside tutoring? Does the brief change what they do that evening? Compare with the [parent interview guide](../research/parent-concept-interviews.md) and [earlier landing page discussion](2027-01-01-wizard-of-oz-landing-page.md).

The review is a simulation. The family details, reactions and scores are fictional. The transcript omits tool activity and progress updates, uses relative links and adjusts heading levels. No personal details required redaction.

## Creating the profiles

**You**

let's create synthetic personas so I can use them to do some validation again designs and builds

let's have a synthetic persona for parents (the user and customer) and one for child (the user)

let's save them under the .agents folder, and a folder for each person (like .agents/parent) and then they may have sub skills later, not now, i like this structure because they are kinda like speciliazed agent profiles, later I might develop other agents here

does this make sense?

**Codex**

Yes. I like the structure. Each persona has a persistent identity, with room to add specialised skills later.

```text
.agents/
├── parent/
│   └── persona.md
├── child/
│   └── persona.md
└── skills/           # existing
```

I've created both profiles as members of the same fictional family.

| Persona | Perspective | Primary concern |
|---|---|---|
| [Jo — Parent](../../.agents/parent/persona.md) | User and paying customer | Is this worth paying for? Does it help me support my child? |
| [Alex — Child](../../.agents/child/persona.md) | Year 8 learner | Does this actually help me learn? Do I feel comfortable using it? |

Each includes motivations, behaviours, frustrations, decision criteria and practical review scenarios grounded in our existing research.

**You can now use them with prompts like:**

- “Review this homepage as our parent persona.”
- “Walk through the latest build as our child persona.”
- “Evaluate this feature from both personas and identify where their needs conflict.”

They're deliberately designed to challenge assumptions and surface friction. Their feedback should generate hypotheses for real-world validation.

No skills added yet. Both files are ready to use.

## Parent review of the marketing page

**You**

let's have a try, [parent](../../.agents/parent/) read the marketing page, tell me what you think, would you sign up?

**Codex**

### 👩 Jo — Parent, 42, Sydney
*Year 8 child, already paying for a maths tutor. Reading on my phone.*

**Would I sign up? Yes, for the free version. Would I pay $79 a month? Not yet.**

#### My first impression

Oh, this is lovely. It feels warm and thoughtful. I really like the illustration of the dad and daughter. That's the kind of relationship I'd like to have with Alex around homework.

> Raise a child who knows how to learn.

Absolutely. That's exactly what I want.

But what actually is this? Is it an AI tutor? A homework app? Something that teaches me how to be a better parent?

I'd tap **See how it works** before trying the demo.

#### As I scroll down

**“One small question at a time.”**

Okay, I like this. Starting with Alex's existing schoolwork is a relief. We've tried learning apps before, and they become another thing I have to remind Alex to do.

Trying something again a few days later makes sense. I've often wondered whether Alex actually understood something or just followed the tutor's instructions.

**“What would you do tonight?”**

Now you've got my attention.

This is the first time I feel like you understand my actual problem.

The example where Sam needed a hint on Monday but answered independently on Friday is genuinely useful. I'd probably leave Alex alone that evening.

I also tried the *Needed a hint* example. I like that it gives me something specific to do. Sometimes I want to help but have absolutely no idea how to explain the maths.

**This is the part I'd show my husband.**

#### What worries me

- **Will Alex actually use it?** We've subscribed to things before that lasted two weeks.
- **How much work is involved?** Does Alex photograph homework? Type out questions? Do I have to organise everything?
- **Can I trust the AI?** What happens if it teaches Alex something incorrectly?
- **What am I paying for if Alex chooses not to share anything?** I respect their privacy, but I still need to understand the value of the subscription.
- **Will this improve Alex's maths?** Independence is important, but I'm also concerned about school results.

#### Then I looked at pricing

| Plan | My reaction |
|---|---|
| Free | I'd absolutely give this a go. |
| Together — $79/month | That's $948 a year on top of tutoring. I need to see it working first. |
| Teacher Premium — $399/month | Now I'm comparing you directly with our existing tutor. Why would I switch? |

I'd probably ask Alex to try the free version for a couple of weeks. If Alex started using it without me asking, and I noticed we were having fewer arguments about homework, I'd seriously consider upgrading.

#### My biggest frustration

I've decided I'm interested. I've scrolled through everything. I've checked the pricing.

And now you're telling me sign-up is coming soon.

**Where do I leave my email?**

I'd happily join a waiting list. But if I close this page now, there's a good chance I'll forget about you.

---

### Reviewer assessment

Stepping out of character, here's how I'd score the current page from Jo's perspective.

| Dimension | Score |
|---|---:|
| Visual appeal | 9/10 |
| Emotional connection | 9/10 |
| Understanding the product | 6/10 |
| Relevance to my family | 8/10 |
| Trust and credibility | 6/10 |
| Justification for paid pricing | 4/10 |
| Motivation to try | 8/10 |
| Motivation to pay | 4/10 |

#### Three changes I'd prioritise

1. **Make the product tangible above the fold.** Keep the aspirational headline. Give the supporting copy a more concrete explanation of what happens each week.
2. **Bring the weekly brief closer to the top.** It's the strongest demonstration of why this product deserves to exist.
3. **Capture early interest.** Give interested parents a way to join a waiting list.

#### The most interesting finding

Jo is attracted by the promise of raising an independent learner, but her immediate purchasing motivation is much more practical.

> *I want to know that my child is genuinely learning, without having to constantly check up on them.*

That's the proposition I'd test with real parents next.

---

*This was a synthetic review of the actual local homepage and pricing page at mobile width, including the interactive weekly brief. The scores and purchasing intentions are simulated judgements, not customer research. The product demo itself wasn't evaluated.*

**You**

let's save this thread, push pls
