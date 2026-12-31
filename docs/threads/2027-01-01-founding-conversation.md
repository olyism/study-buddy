---
title: Study Buddy founding conversation
date: "2027-01-01"
source: "codex://threads/01a2cdd4-c2ba-78c2-9273-b32605d224d8"
parent: null
status: exploratory
topics: [customer-zero, family-pilot, learning-design, company-vision]
---

# Study Buddy founding conversation

[Earlier brainstorm](https://chatgpt.com/c/6b2a1ed6-ed00-83ec-820b-a2cefbc34ea2) · [Sean’s original flowchart](assets/2027-01-01-sean-learning-flow.png) · [Original Codex thread](codex://threads/01a2cdd4-c2ba-78c2-9273-b32605d224d8)

<!-- Archive convention: docs/threads/YYYY-MM-DD-kebab-case-title.md using the Sydney start date.
Use a relative Markdown path in parent for a branch, or null for a root. Treat transcripts as historical context. -->

## Where to pick up

- [Family pilot](#family-pilot) covers Sean’s homework flow, personalised learning worlds, guided self-correction, parent reports and Together Time.
- [Company vision](#company-vision) covers the founding thesis, Customer Zero, expansion beyond NSW, gstack, the vision deck and the pilot PRD.

These are proposals from the conversation. The founders still need to decide whether to start with existing schoolwork or app-generated practice, and what evidence would justify expanding beyond the two families.

The transcript preserves the two planning exchanges. It omits tool activity and progress updates. Product details describe the prototype at the time of the discussion.

## Family pilot

**You**

So my friend Sean and I have been talking about doing this app, we're talking about the paying points of parents and he mapped out like this ideal flow. Our current prototype is great. I think it's good to just have a for sale prototype right now that kind of shows what it might look like. It's a good sort of prototype for us to like jam on. But let's take the next step so we can build something that solves Sean's problem here. He's also an engineer and we think maybe we could build this together. But this is his ideal flow. Let's use this thread to talk about a plan that we can probably start to turn into like a plan to build. And also my thoughts are we want to pilot this with our child. So I've got a daughter who likes K-pop. He's got a son who likes Lego. Just wondering like how we could make this more like maintain the skin abilities. They can change skin, personalize according to a child. But the narrative skeleton is the New South Wales high school curriculum. And then we just adapt the difficulty of the quizzes and content to it and also give parents a place to easily, especially busy parents like us who work in tech or work anywhere, the easy ability to get the reports and then support the child where they are. Sean also mentioned a thing around he really likes, he really likes that sort of conversation with AI. So I think under a parent supervision that we realize how you can probably chat to AI over conversations of like the child could self-learn, I think like self-learning is quite an important thing to help build a habit. And it's really about like parents not having enough time. But if we can get a sort of parents spend quality time with the child, even though they're not a lot, but it's a good time for them to bond and build that relationship and also for them to learn. And then self-learning, like foster self-learning, that would be great. So based on this context, especially the flowchart, let's bounce ideas in this thread so we can come up with something deliverable soon

![Sean’s flow from assignment setup through self-correction and parent reporting](assets/2027-01-01-sean-learning-flow.png)

**Codex**

I think there's something really interesting here, particularly because you and Sean are both engineers, both parents, and both potential customers of what you're building. You have a pretty unique opportunity to build this around two real families from day one.

Having gone through Sean's flowchart and looked at our existing Study Buddy prototype, I think we're closer to something we can pilot than you might realise.

The biggest opportunity I see is the relationship between **independent learning for the child and meaningful involvement for the parent.**

## 1. What are we actually building?

I'd start with this product vision.

> **Study Buddy helps children become independent learners while helping busy parents make the most of the time they spend learning together.**

There are three problems we're solving simultaneously.

| For the child | For the parent |
|---|---|
| I don't know what to study. | I don't have time to prepare learning material. |
| I don't know why I got it wrong. | I don't have time to mark everything. |
| Studying is boring. | I don't know how to motivate my child. |
| I get stuck when nobody is available. | I can't always be there to help. |
| I forget what I've learnt. | I don't know whether they're improving. |
| I don't want to disappoint my parents. | I don't want every interaction to be about homework. |

That last row is particularly important to me. It could become one of our strongest product principles.

**We want to reduce the administrative burden of parenting while increasing the quality of connection.**

---

## 2. Sean's flow is a really good foundation

I'd preserve almost everything in his diagram. What I particularly like is that he's thought beyond answering questions and receiving marks.

He's introduced self-checking, self-correction, reflection, verification and retention. Those are the foundations of a much bigger learning system.

I'd organise his flow into five experiences.

```mermaid
flowchart TD
    A["⚙️ Parent sets learning goals"] --> B["📚 Personalised learning plan"]
    B --> C["🎯 Child completes an assignment"]
    C --> D["🔍 Self-check"]
    D --> E{"How was it completed?"}
    E --> F["Paper or photo"]
    E --> G["Digital or whiteboard"]
    F --> H["Readability and completeness check"]
    G --> H
    H --> I["Assessment"]
    I --> J{"Needs help?"}
    J -->|Yes| K["💬 Guided AI conversation"]
    K --> L["Child reflects and corrects"]
    L --> M["Fresh independent question"]
    J -->|No| N["Record progress"]
    M --> O{"Understood?"}
    O -->|Yes| N
    O -->|Still struggling| P["❤️ Parent support opportunity"]
    N --> Q["Schedule a future memory check"]
    P --> R["Weekly parent briefing"]
    Q --> R
    R --> S["Parent and child spend time together"]
    S --> B
```

The addition I'd make to Sean's flow is that final step. The weekly report should actively facilitate a conversation between parent and child.

That conversation then informs the next learning cycle.

---

## 3. The personalised experience

I love the idea of maintaining the ability to change skins. I'd actually take it a little further and introduce the concept of **learning worlds**.

The curriculum stays consistent. The experience surrounding it can change completely.

### Your daughter — K-pop

Imagine she opens Study Buddy and she's managing an upcoming world tour.

- Preparing for a concert.
- Designing merchandise.
- Managing ticket sales.
- Planning international travel.
- Unlocking outfits and stage designs.
- Writing an announcement for fans.

### Sean's son — LEGO

He opens Study Buddy and he's constructing his own miniature city.

- Building a skyscraper.
- Ordering bricks.
- Designing a railway.
- Managing construction budgets.
- Unlocking new buildings.
- Writing instructions for another builder.

### Same lesson, different world

| | 🎤 K-pop world | 🧱 Brick-building world |
|---|---|---|
| Percentages | A concert has 800 tickets. 75% have sold. How many are sold? | A castle needs 800 bricks. 75% have arrived. How many have arrived? |
| Ratios | Mixing two colours of light sticks | Combining different coloured bricks |
| Area | Designing a concert stage | Designing a building floor plan |
| Persuasive writing | Convince a promoter to bring a tour to Sydney | Convince the council to approve a new park |
| Reading comprehension | Interview with a performer | Interview with an architect |

Underneath, these are assessing the same skills.

### How I'd architect it

```text
┌──────────────────────────────────────────┐
│           Personalisation                │
│   K-pop · Bricks · Sport · Space · Art   │
├──────────────────────────────────────────┤
│           Learning experience            │
│   Characters · Stories · Rewards · UI    │
├──────────────────────────────────────────┤
│           Adaptive learning              │
│   Difficulty · Hints · Review · Recall   │
├──────────────────────────────────────────┤
│           Curriculum                     │
│   NSW outcomes · Skills · Prerequisites  │
├──────────────────────────────────────────┤
│           Learning history               │
│   Attempts · Mistakes · Understanding    │
└──────────────────────────────────────────┘
```

A child should be able to switch from K-pop to space tomorrow without losing any learning progress.

I'd also let them choose a plain, distraction-free experience. Part of the pilot is discovering whether our kids actually want the themes we think they'll enjoy.

---

## 4. The NSW curriculum as the backbone

I'd use the [NSW Mathematics K–10 syllabus](https://curriculum.nsw.edu.au/learning-areas/mathematics/mathematics-k-10-2022/overview) as our starting point, with individual lessons mapped to verified syllabus outcomes as we author them.

Assuming both children are around the Year 7–8 level of our prototype, I'd start with Stage 4 mathematics.

We could model the curriculum as interconnected skills.

```text
Mathematics
└── Fractions, decimals and percentages
    ├── Understand a percentage
    ├── Convert fractions to percentages
    ├── Find a percentage of a quantity
    ├── Calculate percentage increase
    ├── Calculate percentage decrease
    └── Calculate an original price
```

Each skill would have its own learning history.

| Skill | Example learning status |
|---|---|
| Understanding percentages | 🟢 Remembered independently |
| Percentage of a quantity | 🟢 Demonstrated independently |
| Percentage increase | 🟡 Developing |
| Percentage decrease | 🟡 Correct with guidance |
| Reverse percentages | 🟠 Needs support |

This gives us a way to adapt difficulty without making a child feel like they've failed an entire subject.

### How adaptation could work

- **Gets it right independently** — introduce a slightly harder problem.
- **Gets it right after a hint** — practise another example at the same level.
- **Gets it wrong repeatedly** — revisit the prerequisite skill.
- **Demonstrates understanding** — schedule a check a few days later.
- **Remembers it later** — increase the interval before reviewing it again.

We should distinguish between getting something right with help, getting it right independently and remembering it later.

Those are three different achievements.

---

## 5. The AI conversation could be our most important feature

I understand what Sean means about enjoying the conversational aspect of AI.

I'd design Study Buddy's AI around helping children develop their own thinking process.

Imagine your daughter gets this question.

> A concert hoodie costs $48 after a 20% discount. What was the original price?

She answers $57.60.

### A possible conversation

**Buddy**\
I can see how you got $57.60. Tell me what you did.

**Child**\
I added 20% back.

**Buddy**\
That makes sense as a first idea. Let's check something together. If the original price was 100% and we took away 20%, what percentage is left?

**Child**\
80%.

**Buddy**\
Exactly! So the $48 represents 80%. What would 10% be worth?

**Child**\
$6.

**Buddy**\
And what would 100% be?

**Child**\
Oh, $60!

**Buddy**\
You worked it out! What would you do differently next time?

**Child**\
I'd work out what percentage the sale price represents first.

**Buddy**\
Let's try one more on your own.

---

That last interaction is where Sean's flow becomes particularly powerful.

The child has explained their thinking, identified a mistake, corrected it and articulated a strategy. We can then independently verify it.

### Giving the child control

I'd introduce a few conversational entry points.

- 💡 Give me a hint
- 🤔 Explain it another way
- ✏️ Let me show you my working
- 🗣️ Can I explain my thinking?
- 🙋 I want to ask Mum or Dad
- 🚀 Give me something harder

Eventually, I'd love to explore voice conversations too.

### Parental supervision

For our pilot, I'd propose these boundaries.

- Parents explicitly enable AI conversations.
- Conversations stay focused on the current learning activity.
- Children know what parents can review.
- Parents can review or delete conversations.
- No unnecessary collection of personal information.
- Independent assessment questions have AI assistance disabled.
- Repeated difficulty creates a parent support opportunity.

I'd also keep mathematical marking deterministic wherever possible. AI can help explain, interpret and guide, while our answer keys establish correctness.

Before connecting a live AI service for the children, we'd review its age requirements, data handling and retention settings.

---

## 6. The parent experience is where I think we can differentiate

Imagine it's Friday afternoon. You've had a massive week at work.

You receive a report that takes 30 seconds to read.

### An example weekly briefing

> ## 🌱 This week in Study Buddy
> **3 sessions · 34 minutes · 12 questions**
>
> **Something to celebrate**
>
> She independently solved three percentage problems that she needed help with last week.
>
> **Something she's working through**
>
> Finding the original price after a discount. She initially added the discount back, then worked out a better strategy with Buddy.
>
> **In her own words**
>
> *“I need to work out what percentage is left first.”*
>
> **Something you can do together this weekend**
>
> Next time you're shopping, find something on sale and ask her to show you how to calculate its original price.
>
> **Suggested time together — 5 minutes**
>
> **Next week**
>
> Buddy will revisit this skill independently and introduce percentage increases.

That's the report I'd personally want us to aim for.

The parent doesn't need to read through 20 questions, interpret a complicated graph or prepare a lesson.

They know what happened, what to celebrate and how to participate.

### A feature I'd call *Together Time*

This could be a dedicated part of the product.

| Available time | Suggested activity |
|---|---|
| 2 minutes | Ask your child to explain something they learnt. |
| 5 minutes | Solve a real-world problem together. |
| 10 minutes | Let your child teach you a concept. |
| 20 minutes | Complete a themed challenge together. |

Sometimes the child could even initiate it.

> “I worked something out today. Can I show you?”

I think that would be a beautiful measure of whether this product is working.

---

## 7. What we already have

I looked through our repository, and the current prototype already contains a surprising amount of Sean's proposed experience.

| Capability | Current state |
|---|---|
| Short independent quizzes | ✅ Built |
| Percentage question generation | ✅ Built |
| Worked examples | ✅ Built |
| Fresh verification questions | ✅ Built |
| Adaptive difficulty | ✅ Basic implementation |
| Delayed memory checks | ✅ Built |
| Digital handwriting whiteboard | ✅ Built |
| Saved working | ✅ Built |
| Weekly parent reports | ✅ Built |
| Multilingual parent experience | ✅ Built |
| Personalised learning worlds | To build |
| Assignment configuration | To build |
| Explicit student self-check | To build |
| Conversational AI coaching | To build |
| Student reflection | To build |
| Paper and photo assessment | To build |
| Full curriculum mapping | To build |
| Parent and child accounts | To build |
| Together Time | To build |

The current prototype stores progress locally in the browser, so we also need to consider how parents will access results across devices.

I'd keep the current prototype intact as our demonstration and experimentation environment, and develop the family pilot alongside it.

---

## 8. What I'd build with Sean first

I'd resist trying to implement the entire flowchart in one go.

I'd propose a **two-family, four-week pilot**, with a first usable version targeted within two engineering weekends, subject to your availability.

### Phase 1 — Make it personal

*First weekend*

- Child profile and nickname.
- K-pop and brick-building themes.
- Switchable themes.
- Parent chooses session frequency.
- Existing percentages lesson adapted to both worlds.
- Explicit self-check before submission.
- A short reflection at the end.

**Deliverable:** Both children can complete a personalised learning session.

### Phase 2 — Make it useful

*Second weekend*

- Guided conversational coaching for incorrect answers.
- Independent follow-up question.
- Record whether assistance was required.
- Parent-friendly learning summary.
- Together Time recommendation.
- Parent supervision controls.

**Deliverable:** Both families can experience the complete learning and parent feedback cycle.

I'd use the existing local storage approach initially, with a shared-device parent view, if that's practical for both households.

### Phase 3 — Run the pilot

*Four weeks*

- Three short sessions per week.
- Around 10–15 minutes per session.
- One deliberate parent-child activity each week.
- A weekly discussion between you and Sean.
- Small changes based on what the children actually do.

### Phase 4 — Expand based on evidence

- Paper assignment uploads.
- Handwriting recognition.
- Automatic completeness checks.
- Cross-device family accounts.
- Additional maths topics.
- English and writing.
- Longer-term learning reports.
- Voice conversations.

I'd bring paper uploads forward if Sean's biggest pain point is marking existing schoolwork. That's an important distinction for us to establish.

---

## 9. How you and Sean could divide the engineering

One possible split that would let you both work relatively independently.

| You | Sean |
|---|---|
| Child experience and interface | Assignment engine |
| Personalisation and themes | Curriculum and skill modelling |
| Whiteboard experience | Assessment engine |
| Parent experience | AI coaching and verification |
| Together Time | Learning history and scheduling |

You'd jointly define the data structures connecting the two sides.

I'd keep Next.js and TypeScript, which we're already using, and introduce additional infrastructure only as the pilot requires it.

The important engineering decision is to keep the curriculum, assessment logic, AI coaching and presentation independently replaceable.

---

## 10. How we'll know whether it's working

With two children, we don't need a sophisticated analytics platform. We need honest observations.

I'd track these five things.

| Question | Pilot success signal |
|---|---|
| Are they developing independence? | They start sessions with fewer reminders. |
| Are they learning? | They solve previously difficult problems independently several days later. |
| Are they enjoying it? | They voluntarily return or ask for another challenge. |
| Are we saving parents time? | Parents spend less time preparing and marking work. |
| Are we improving connection? | Parents and children have meaningful learning conversations each week. |

I'd also ask the children directly what they would change. They're effectively our first product designers.

---

## 11. The biggest product decision we should discuss

Looking at Sean's flow and our current prototype, I see two different starting points for the same longer-term product.

| | A. Personalised learning companion | B. Homework companion |
|---|---|---|
| Starting point | Study Buddy creates the assignment | Child brings existing schoolwork |
| Primary problem | Building independent learning habits | Reducing parent marking and supervision |
| Content | Curriculum-driven | School-driven |
| AI role | Coach and tutor | Reader, assessor and coach |
| Engineering complexity | Lower initially | Higher initially |
| Current prototype fit | Very strong | Partial |

My instinct is to **start with A and deliberately design towards B**. Sean's flow gives us a roadmap for bringing real schoolwork into the experience later.

But I'd love to explore three things with you before we lock that in.

1. **What school years are your daughter and Sean's son in?** Are they learning roughly the same material?
2. **What does homework look like in both households today?** Are you setting additional exercises yourselves, working through tutoring books, or helping with school assignments?
3. **What's the most frustrating part of your evening as a parent?** Getting them started, keeping them engaged, explaining something, marking their work, or knowing whether they're actually learning?

I suspect the answers will tell us which part of Sean's flow deserves to be built first.

My favourite version of this product is one where, six months from now, your daughter is independently learning something through her K-pop world, Sean's son is building his brick city, and both of you are spending less time managing homework and more time being curious alongside your kids.

## Company vision

**You**

ok, let's say we're going to build this product together and launch it as a successful business, starting with pilot with us and our children as 'Customer Zero' for the problem-solution fit, then we'll need to figure out a successful product-market fit model to scale, from NSW to every state in Australia, then to different countries just by switching the curriculum skeleton plus sprinkle with our opinions, and we should dream big to make this a billion-dollar global unicorn that also re-shape education in the 21st century and readies humanity for the space ages and even great art & culture significance.

what's the first step? would you recommend installing Garry Tan's gstack? should we start with a PRD? a vision deck as if we're pitching to investors? and then use that context to build?

**Codex**

I think we should start treating this as a company from today.

You and Sean have something quite valuable already. You're potential co-founders with engineering capabilities, firsthand experience of the problem, access to your first two customers, and a working prototype. And you have a mission that could sustain a decade or more of work.

**I'd dream on a 20-year horizon, plan on a 12-month horizon, and build on a two-week horizon.**

But before we write another feature, I'd establish the foundations of the company.

# 1. Start with a founding thesis

Before the PRD, before the investor deck, even before choosing our engineering workflow, I'd write a **Founding Thesis** together.

A living document that captures why this company deserves to exist, what we believe about the future, and what we're willing to bet on.

Here's my first attempt at articulating yours.

---

## Study Buddy — Founding Thesis v0.1

### Our mission

**Empower every child to become an independent, curious, lifelong learner, and every parent to become a meaningful partner in that journey.**

### Our vision

A world where every human being has access to a deeply personalised learning companion that understands how they learn, nurtures their curiosity, develops their potential and grows alongside them throughout their life.

An education that equips humanity to explore distant planets, discover new science, create extraordinary art, preserve and enrich culture, and solve problems we cannot yet imagine.

### What we believe

- Every child has potential that conventional education may struggle to uncover.
- Curiosity is one of humanity's most valuable resources.
- Learning how to learn is a foundational skill for the future.
- Personalised education should be accessible regardless of family income or geography.
- AI should strengthen human relationships and intellectual independence.
- Parents should be able to participate meaningfully in their children's education, even when time is scarce.
- Creativity, critical thinking, emotional intelligence and imagination deserve as much attention as academic achievement.
- Education should ultimately prepare people to create the future.

### Our starting point

Two busy families in NSW who want their children to develop independent learning habits while spending more meaningful time together.

### Our initial hypothesis

> If we can give children engaging, curriculum-aligned, personalised learning experiences, and give parents timely, actionable insights, we can improve learning outcomes, foster independence and strengthen family relationships while reducing parental workload.

### Our long-term ambition

Build a globally accessible, intelligent learning platform that adapts to every learner, curriculum, language and culture.

---

That's the document I'd want us to be able to return to five years from now when we're debating a product decision.

# 2. Think about the company in horizons

We can be very ambitious about the destination while being disciplined about how we get there.

| Horizon | Ambition | What we need to prove |
|---|---|---|
| **H0 — Customer Zero** | Our two families | We solve a real, recurring problem |
| **H1 — Problem-solution fit** | 10–30 NSW families | Other families experience the same pain and value our solution |
| **H2 — Product-market fit** | Hundreds of paying families | Families pay, stay, benefit and recommend us |
| **H3 — Australia** | National learning platform | We can acquire and serve families sustainably across states |
| **H4 — Global** | Multiple countries and languages | Our learning system can adapt to different educational contexts |
| **H5 — Lifelong learning** | A personal learning companion for humanity | We can support people beyond formal schooling |

These are proposed milestones, not forecasts.

**Customer Zero is our laboratory.** Our children can help us discover what works, but we should recognise our own founder bias and validate with unrelated families early.

## The big architectural bet

Your idea about switching curriculum skeletons is exactly where I'd invest some early architectural thinking.

```mermaid
flowchart BT
    A["Universal learning engine<br/>Practice · Feedback · Reflection · Retention"]
    B["Learner model<br/>Knowledge · Interests · Preferences · History"]
    C["Curriculum framework"]
    D["NSW"]
    E["Victoria"]
    F["Queensland"]
    G["United Kingdom"]
    H["Singapore"]
    I["Personalised learning experiences"]
    J["Parent and educator experiences"]

    A --> B
    B --> C
    C --> D & E & F & G & H
    D & E & F & G & H --> I
    B --> J
```

I'd separate five things from the beginning.

| Layer | Responsibility |
|---|---|
| Learning science | How we teach, assess, revisit and verify understanding |
| Learner model | What this individual knows and how they're progressing |
| Curriculum | What a particular education system expects |
| Personalisation | How we present learning to this individual |
| Localisation | Language, cultural context, conventions and regional requirements |

International expansion will involve more than switching a curriculum file. Assessment conventions, culture, privacy, language and parental expectations will also vary.

But we can design for that possibility without building international functionality today.

# 3. Should we install Garry Tan's gstack?

**Yes. I'd recommend trying it as part of our engineering workflow.**

I've checked the current [gstack repository](https://github.com/garrytan/gstack). It supports Codex CLI, is MIT-licensed, and includes workflows for challenging product ideas, reviewing plans and reviewing implementation.

What interests me most is its ability to introduce different perspectives into a two-founder engineering team.

| gstack skill | How we could use it |
|---|---|
| `$office-hours` | Challenge our assumptions and identify our riskiest hypothesis |
| `$plan-ceo-review` | Evaluate whether we're solving the right problem |
| `$plan-eng-review` | Review architecture and implementation plans |
| `$plan-design-review` | Review proposed experiences |
| `$review` | Review implementation before merging |
| `$ship` | Help standardise delivery |

I'd start with `$office-hours`.

Interestingly, gstack's own documentation is quite transparent about mixed evaluation results for some of its workflows. I'd treat it as an experiment in improving our development process and retain the workflows that demonstrate value. [gstack documentation and evaluations](https://github.com/garrytan/gstack)

We already have useful capabilities in this Codex environment for product design, presentations, research, image generation and engineering.

I'd combine those with gstack and our own company-specific context.

**Our proprietary thinking should live in our repository.** We should be able to change AI models, agents and engineering tools without losing the accumulated knowledge of the company.

I haven't installed gstack yet, since we're deciding on the workflow.

# 4. Should we create an investor deck or a PRD first?

I'd create both, in this order.

| Order | Document | Purpose |
|---|---|---|
| 1 | **Founding Thesis** | Why we exist |
| 2 | **Founders' Alignment Memo** | How you and Sean intend to build together |
| 3 | **Vision Deck** | Where this company could go |
| 4 | **Customer Zero Research Brief** | What we need to learn |
| 5 | **Product Principles** | How we make product decisions |
| 6 | **Pilot PRD** | Exactly what we're building first |
| 7 | **Technical Architecture** | How we're building it |
| 8 | **Pilot Scorecard** | How we'll decide whether it works |
| 9 | **Business Model Experiments** | How we'll establish willingness to pay and sustainable growth |

These can all start as short, imperfect documents. We don't need to spend a month writing them.

## The vision deck

I absolutely would create a deck as if we were pitching to investors, even if we have no intention of raising money yet.

The exercise forces us to communicate our ambition and identify gaps in our thinking.

I'd propose a 14-slide deck.

| Slide | Story |
|---|---|
| 01 | **The future of learning is personal.** |
| 02 | The story of two families |
| 03 | The problem with learning at home |
| 04 | Why now? |
| 05 | Our vision for education |
| 06 | Meet Study Buddy |
| 07 | One curriculum, a world of possibilities |
| 08 | How children become independent learners |
| 09 | How parents reclaim meaningful time |
| 10 | The learning engine and our long-term advantage |
| 11 | Market opportunity |
| 12 | Business model and distribution |
| 13 | From two families in NSW to the world |
| 14 | The founders and the mission |

I'd make it emotionally compelling, visually ambitious and intellectually honest. Market estimates would be researched, and future product capabilities would be clearly distinguished from working features.

It should be something you and Sean feel proud to show each other and eventually potential collaborators, employees and investors.

## The PRD

The PRD should be considerably more constrained.

Our first PRD could be titled:

**Study Buddy — Customer Zero Family Pilot v1.0**

Its scope would include:

- Two households.
- Two child profiles.
- One NSW curriculum subject.
- A small set of interconnected skills.
- Two personalised learning worlds.
- Guided self-correction.
- Supervised AI coaching.
- Independent verification and delayed recall.
- Parent insights.
- Together Time.
- Four weeks of observed use.

That's enough for us to learn something consequential.

# 5. Let's establish our product philosophy

You mentioned sprinkling our own opinions into the curriculum skeleton. I think those opinions could eventually become one of our strongest differentiators.

I'd call them **Learning Principles**.

| Principle | Product implication |
|---|---|
| **Curiosity first** | Children can explore questions beyond their assignment. |
| **Think before receiving help** | Encourage an attempt before providing an explanation. |
| **Mistakes are learning opportunities** | Make errors safe to explore. |
| **Understanding over completion** | Verify learning through independently solved problems. |
| **Remembering matters** | Revisit concepts over time. |
| **Teach to learn** | Encourage children to explain concepts in their own words. |
| **Independence is the goal** | Gradually reduce assistance as competence increases. |
| **Human connection matters** | Create opportunities for learning together. |
| **Childhood deserves protection** | Avoid manipulative engagement mechanics and unnecessary surveillance. |
| **Imagination matters** | Make room for invention, art, experimentation and wonder. |

One of my favourite potential product decisions is that we'd deliberately avoid optimising for maximum screen time.

Our success might actually involve a child spending **less time in our app** because they've become more capable of learning independently.

That creates an interesting business challenge, but it's entirely consistent with the company you're describing.

# 6. How could this become a billion-dollar company?

We should explore the economics early, without pretending we've established demand.

My initial hypothesis would be a direct-to-family subscription.

### Illustrative subscription economics

| Paying families | Monthly subscription | Annual recurring revenue |
|---:|---:|---:|
| 100 | A$25 | A$30,000 |
| 1,000 | A$25 | A$300,000 |
| 10,000 | A$25 | A$3 million |
| 100,000 | A$25 | A$30 million |
| 500,000 | A$25 | A$150 million |
| 1 million | A$25 | A$300 million |

These are illustrative calculations before costs, discounts, taxes and churn. They don't establish market size, profitability or valuation.

A$25 per household per month is a pricing hypothesis we'd need to test.

### Potential business models to explore

- Family subscriptions.
- Premium personalised coaching.
- Homeschooling subscriptions.
- Tutor and learning-centre tools.
- School licensing.
- Employer-sponsored family learning benefits.
- Partnerships with educational publishers.

I'd start with family subscriptions because the parent is someone we understand and can reach directly.

### What could become our competitive advantage?

I wouldn't assume access to an AI model is defensible.

I'd investigate whether we can build durable advantages through:

1. **A longitudinal understanding of learning** — understanding how an individual develops over years, with appropriate consent and data controls.
2. **A curriculum-independent learning engine** — reusable teaching, assessment and adaptation capabilities.
3. **Demonstrated educational outcomes** — evidence that children retain knowledge and develop independence.
4. **Parent trust** — a reputation for genuinely protecting and supporting children.
5. **A distinctive creative experience** — learning worlds children genuinely want to return to.
6. **Family learning habits** — becoming a valuable part of how families spend time together.

Those are potential advantages we have to earn.

# 7. How I'd organise our repository

I'd turn our existing repository into a shared knowledge base for the company, so you, Sean and our AI coding agents can work from consistent context.

```text
study-buddy/
│
├── AGENTS.md
├── README.md
│
├── docs/
│   ├── company/
│   │   ├── founding-thesis.md
│   │   ├── founder-alignment.md
│   │   ├── vision.md
│   │   └── business-model.md
│   │
│   ├── research/
│   │   ├── customer-zero.md
│   │   ├── assumptions.md
│   │   ├── customer-interviews.md
│   │   └── competitive-landscape.md
│   │
│   ├── product/
│   │   ├── principles.md
│   │   ├── pilot-prd.md
│   │   ├── learning-loop.md
│   │   └── roadmap.md
│   │
│   ├── education/
│   │   ├── learning-philosophy.md
│   │   ├── curriculum-framework.md
│   │   └── assessment-strategy.md
│   │
│   ├── engineering/
│   │   ├── architecture.md
│   │   ├── data-model.md
│   │   ├── ai-safety.md
│   │   └── decisions/
│   │
│   └── experiments/
│       ├── pilot-scorecard.md
│       └── experiment-log.md
│
├── plans/
├── src/
└── tests/
```

We'd preserve our existing prototype, documentation and Next.js agent instructions.

I'd keep identifiable information about our children, private founder discussions and sensitive business records outside any publicly accessible repository.

The idea is that when either of you starts a new Codex session in six months, the agent can understand the company's mission, decisions, product constraints and active experiments.

# 8. The first conversation you and Sean should have

Before we formalise all of this, I'd schedule a 90-minute founding session.

### Part 1 — The ambition · 20 minutes

- Why do we personally want to build this?
- What would success look like in ten years?
- Would we still want to do this if it took ten years?
- Are we building a profitable independent company, a venture-backed global company, or keeping both pathways open?

### Part 2 — The customer · 25 minutes

Each of you independently describes a recent evening when helping your child learn was difficult.

- What actually happened?
- How much time did it consume?
- What did you and your child feel?
- What have you already tried?
- What would an ideal evening have looked like?

### Part 3 — The partnership · 25 minutes

- How many hours can we each commit?
- Who owns which responsibilities?
- How do we make decisions when we disagree?
- What are our expectations around ownership, financial contributions and future commitments?
- What happens if one of us wants to stop?

### Part 4 — The experiment · 20 minutes

- What is the single most important assumption to test?
- What will we deliver in the next two weeks?
- What evidence would make us change direction?
- When will we review the results?

You should be able to disagree openly about the company before investing significant time building it.

# 9. Our first 30 days

Here's what I'd propose as our immediate roadmap.

| Period | Focus | Deliverable |
|---|---|---|
| Days 1–3 | Founder alignment | Founding thesis, founder discussion, initial assumptions |
| Days 4–5 | Vision | Investor-style vision deck |
| Days 6–7 | Discovery | Baseline family observations and pilot PRD |
| Week 2 | Engineering | Personalised Customer Zero experience |
| Week 3 | Engineering and testing | Coaching, reflection, parent feedback and safeguards |
| Week 4 | Pilot launch | Both families using the product, initial external parent interviews |

Then run the full four-week pilot, with weekly reviews.

I'd begin interviewing other parents while we're building, so that our own experiences don't become the sole basis for the product.

# 10. My recommendation for what we do next

I'd like to establish a **Foundation Sprint** for this company.

In sequence:

- [ ] Write our Founding Thesis v0.1.
- [ ] Prepare a founders' alignment worksheet for you and Sean.
- [ ] Define our educational philosophy and product principles.
- [ ] Research the existing market and competing solutions.
- [ ] Create a compelling investor-style vision deck.
- [ ] Install and evaluate gstack.
- [ ] Run the idea through its office-hours challenge.
- [ ] Write the Customer Zero PRD.
- [ ] Review the architecture against our existing prototype.
- [ ] Establish the pilot scorecard.
- [ ] Start building.

We can accomplish the initial documentation in a few focused sessions. I'd keep every document open to revision as we learn.

---

There's one question I'd like us to explore first, because I think it informs almost everything else.

**What do we ultimately want a child who grows up with Study Buddy to become?**

Imagine your daughter and Sean's son are 25. They've used this product throughout their adolescence. What capabilities, habits, values and relationships would you want them to have developed?

My initial answer would be:

> A person who is confident in their ability to learn anything, curious enough to explore the unknown, discerning enough to question what they're told, creative enough to imagine something new, and compassionate enough to use their knowledge to make the world better.

If that's the destination, then a Year 7 percentages quiz about a K-pop concert or a LEGO castle is a perfectly wonderful place to begin.
