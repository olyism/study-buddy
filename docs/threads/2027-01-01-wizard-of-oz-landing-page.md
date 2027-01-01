---
title: Study Buddy · Wizard of Oz landing page, pricing and design system
date: "2027-01-01"
source: "codex://threads/01a2d034-2729-7031-956c-0ddd705ca116"
parent: 2027-01-01-founder-alignment-and-weekend-prototype.md
status: archived
topics: [landing-page, self-directed-learning, parent-interviews, freemium, pricing, heroicons, storybook]
---

# Wizard of Oz landing page, pricing and design system

## Where to pick up

**Agreed here.** The homepage leads with “Raise a child who knows how to learn.” The brand mission is “Nurture the ingenuity in every child.” Keep the [learning app](../../src/app/app/page.tsx) at `/app`, the family demo at `/pilot` and [Storybook](../../src/app/design-system/page.tsx) at the unlinked `/design-system` route. Consult and update the shared stories when changing UI.

**Proposed for testing.** The [pricing preview](../../src/app/pricing/page.tsx) offers Free, Together at A$79 a month and Teacher Premium at A$399 a month for one learner. The weekly free activity, paid personalisation and teacher involvement are hypotheses. Earlier options below show how the proposal evolved. Sign-up remains disabled.

**Open questions.** When is the free experience enough? What would a family replace to pay for continuity? What contact would they expect with a teacher? Use the [interview guide](../research/parent-concept-interviews.md) before deciding on a waitlist or changing the offer.

## Transcript

The opening request comes from the parent thread. Progress updates, tool logs and browser snapshots are omitted. Heading levels and repository links are adjusted for the archive. Local preview URLs reflect the session. No child-identifying details are included.

**Founder**

let's save this thread too, then commit and push it along with the founders' alignment worksheet directly to main

now, let's spin up a separate thread, I want to look at vibe coding a 'wizard of oz' landing page, imagine this product has launched, how would be design and build a marketing landing page on the root (and the app under a subdirectory for now) so that it speaks to the parents, I can use this marketing landing page to convey to concept to Sean and also do customer research or like Kano research interviews

**Codex**

**[Open the Study Buddy landing page](http://127.0.0.1:3188/)**

The first working concept is ready, centred on the promise **“Know when to step in. And when to step back.”**

- A parent-facing homepage with original artwork.
- An interactive weekly briefing with three different learning outcomes.
- Child-controlled sharing and parent FAQs.
- A separate [Kano interview guide](../research/parent-concept-interviews.md).

| Route | Experience |
|---|---|
| [Homepage](http://127.0.0.1:3188/) | Marketing concept |
| [App](http://127.0.0.1:3188/app) | Existing learning app |
| [Pilot](http://127.0.0.1:3188/pilot) | Customer Zero prototype |

Lint, TypeScript and eight targeted browser tests passed, including saved progress and whiteboard behaviour.

Everything remains local and uncommitted. The landing page uses fictional examples and collects no customer information.

**Founder**

I just added frontend stack in [Build an accessible Tailwind UI](codex://threads/01a2d037-b0b1-7d21-9d5b-aa477630777c) can you check it works? if not make sure it works.

**Codex**

**It's working now.** I found and fixed a stale Webpack development cache that was causing HTTP 500 errors and missing Tailwind styles.

| Check | Result |
|---|---|
| Tailwind CSS 4 styling | ✅ |
| Radix UI keyboard interactions | ✅ |
| Production build, TypeScript and lint | ✅ |
| Unit tests | ✅ 29 passed |
| Browser and accessibility tests | ✅ 34 passed |

All three experiences are running locally.

- [Marketing landing page](http://127.0.0.1:3188/)
- [Learning app](http://127.0.0.1:3188/app)
- [Customer Zero prototype](http://127.0.0.1:3188/pilot)

No source code changes were necessary. Refresh your browser to see the updated frontend.

**Founder**

let's open the landing page in the browser and walk through it together, I'd like to give you some feedback on the design and messaging

**Codex**

Let's walk through it section by section, starting with the **hero**.

> Know when to step in. And when to *step back.*

> See what your child can do on their own, where they need a hand and what to try next. All in one short weekly note.

I'd love your unfiltered first impression before offering my own critique.

**How does this feel to you, both as a parent and as a designer?**

**Founder**

I like the warmth of the illustration, but I feel like we're anchoring too much on the weekly note again. How might we bring more of our original vision of raising independent, self-directed learners into the hero?

also fix the illustration girl's finger, she needs five fingers

**Codex**

Updated the hero in your browser.

### Help your child
### *take the lead.*

> Learning to learn starts with small choices. Your child picks a maths problem, tries their own approach and decides when to ask for help. You get a clearer sense of when to step in and when to step back.

The child’s independence is now the central promise. The weekly briefing becomes a supporting feature further down the page.

I've also corrected the illustration to show five fingers and made **Try the demo** the primary action.

Does this feel closer to our founding vision, or should we be even more ambitious with the headline?

**Founder**

I like this direction, let's be a bit more ambitious though. Can you give me a few hero messaging options that bring in our founding vision of nurturing human ingenuity and lifelong self-directed learning?

also make text more succinct

also lets bring in the pricing page, it's not real yet, so we can have the call-to-action buttons say coming soon (and later join waitlist when I have this feature ready later, maybe plug into Mailchimp or something)

**Codex**

I've updated the [landing page](http://127.0.0.1:3188/) with a more ambitious direction and shortened the supporting copy throughout.

#### Hero messaging options

##### A · Lifelong capability — currently live

**Raise a lifelong problem solver.**

Start with maths. Help your child ask their own questions, test their ideas and decide what to try next.

##### B · Independence

**Raise a child who knows how to learn.**

Give them the confidence to take the lead, wherever curiosity takes them.

##### C · Human ingenuity

**Nurture the ingenuity in every child.**

Help them think independently, explore boldly and turn their ideas into possibilities.

##### D · The future

**Prepare them for a world we can’t predict.**

Give your child the curiosity, confidence and independence to keep learning for life.

##### E · Emotional and aspirational

**Give them the courage to begin again.**

From their first maths challenge to their next great ambition, help them learn on their own terms.

**My favourite is B for the parent-facing proposition, with C as our enduring brand mission.** E feels particularly distinctive as a future brand campaign.

#### Pricing

I've also built the [pricing page](http://127.0.0.1:3188/pricing) using our earlier hypotheses.

| Monthly | Annual |
|---|---|
| A$79 | A$790 |
| Coming soon | Coming soon |

Both buttons are disabled, ready for a future waitlist integration. No payments or email collection.

Desktop and mobile checks passed. Everything remains uncommitted.

**Which hero direction resonates most with you?** We can also combine elements from several.

**Founder**

I like B for the hero and C as our brand mission, let's go with that. Then let's open the pricing page and walk through it together

for the pricing, let's put up our other pricing package hypothesis, like the one with teacher premium package so we can interview and user test these

**Codex**

Updated the homepage with both choices.

- **Hero** — Raise a child who knows how to learn.
- **Brand mission** — Nurture the ingenuity in every child.

#### Pricing walkthrough

I've opened the [pricing page](http://127.0.0.1:3188/pricing) in your browser with our four original pricing hypotheses.

| Package | Monthly | Proposition |
|---|---:|---|
| Learner | A$29 | Personalised learning and AI guidance |
| Parent | A$49 | Learning insights and recommendations |
| Together | A$79 | Both experiences, connected |
| Teacher Premium | A$399 | Dedicated human teacher and personalised guidance |

All four have disabled **Coming soon** buttons. I've deliberately avoided highlighting a recommended plan to reduce bias during interviews.

I've also updated our [customer interview guide](../research/parent-concept-interviews.md).

##### Let's start with the package structure

One thing worth challenging is whether Learner and Parent should be separate products. Our founding philosophy places considerable importance on the relationship between them.

**Would you genuinely want to sell the parent experience independently, or do you see the A$79 Together package as our entry-level paid product, with a free tier underneath and premium human support above?**

**Founder**

I think the latter, let's go with a freemium model, Together at $79 and Teacher Premium at $399. What would you recommend we include in the free tier without cannibalising the paid experience?

let's keep the pricing packages simple, free, paid, premium, that's it, otherwise the user would have decision paralysis

for icons, lets bring in the heroicons as part of our design system, let's create a /design-system page to show our design system, dont link it in the UI, I know the link and can reference it here, make it storybook, remember to use it whenever new UI is introduced or updated

**Codex**

Updated the [pricing page](http://127.0.0.1:3188/pricing) to three simple packages.

| | Free | Together | Teacher Premium |
|---|---|---|---|
| **Monthly** | **A$0** | **A$79** | **A$399** |
| Weekly maths challenge | ✓ | ✓ | ✓ |
| Hints and worked examples | ✓ | ✓ | ✓ |
| Child-approved sharing | ✓ | ✓ | ✓ |
| Personalised learning | | ✓ | ✓ |
| Progress over time | | ✓ | ✓ |
| Dedicated human teacher | | | ✓ |

My recommendation is to **give away the experience and charge for continuity and personalisation.** Free families should experience a genuinely useful learning moment every week. The incentive to upgrade comes from having a companion that understands their child's individual journey.

We'll need to validate that distinction through interviews.

#### Design system

[Open Study Buddy Storybook](http://127.0.0.1:3188/design-system)

I've installed Storybook and Heroicons, with 11 working examples covering:

- Brand colours and typography
- Heroicons
- Interactive controls and dialogs
- Weekly briefing
- Pricing cards

I've also updated `AGENTS.md` so future coding agents consult and maintain the design system whenever UI changes.

The catalogue is unlinked and excluded from search indexing, although accessible to anyone with its URL.

**Verified:** 29 unit tests, 40 browser tests, accessibility checks and production build passed.

Everything remains local and uncommitted.

**Founder**

let's save this thread, then commit and push the landing page, pricing and design system changes directly to main, leave the other threads' work untouched
