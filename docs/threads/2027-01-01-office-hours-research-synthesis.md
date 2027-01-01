---
title: Office Hours research synthesis and Customer Zero decision
date: "2027-01-01"
source: "codex://threads/01a2cfdc-6f8d-72f0-80e6-2717320c0581"
parent: 2027-01-01-office-hours.md
status: experiment-selected
topics: [customer-zero, year-8-mathematics, research-synthesis, curriculum, evaluation]
---

# Office Hours research synthesis and Customer Zero decision

[Previous Office Hours session](2027-01-01-office-hours.md) · [Decision memo](../memos/customer-zero-weekly-briefing.md) · [Engineering guide](../engineering/research-to-evals.md)

## Where to pick up

**Agreed.** The founder selected Option A plus a fresh independent follow-up. Use one child-chosen piece of Year 8 maths, a later attempt and a child-approved, human-written note in each household. All five research reports are linked in the engineering guide.

**Proposed.** Confirm school-week dates and the decision rules with both families. The ratio example is optional. Founding Thesis v0.1 is the next writing task.

**Open.** Will children willingly return and share? Will the note change an actual parent decision beyond ordinary tutoring? What work does this require, and who does it? No pilot or paid demand has been established.

## Transcript

The continuation begins after the prior pause. Quoted selections introduce founder comments. Local links are relative to this archive. One distinctive childhood activity is generalised. Progress messages, tool logs and annotation metadata are omitted. Historical proposals and status updates reflect the conversation at the time.

## Exchange 1

**Founder**

ok I'm back, let's pick up where we left off, push to origin, with office hours and figure out the smallest Customer Zero experiment

**Codex**

Welcome back! Our [Office Hours archive](https://github.com/olyism/study-buddy/blob/main/docs/threads/2027-01-01-office-hours.md) is committed and pushed to `main` at `418e283`.

### Office Hours — The smallest Customer Zero experiment

We've completed discovery and agreed on our five premises. Now we need to choose what to test first.

**My recommendation is a two-week concierge MVP with both families, requiring zero new application code.**

## Three possible experiments

| | A. Parent briefing | B. Learning companion | C. Combined experience |
|---|---|---|---|
| Child activity | Existing homework | Study Buddy practice | Homework + personalised follow-up |
| Parent receives | Manual weekly briefing | Existing prototype report | Personalised weekly briefing |
| Primary hypothesis | Parents value actionable insight | Children voluntarily return | Both experiences reinforce each other |
| Effort | Small | Small | Medium |
| Risk | Limited learning evidence | Novelty wears off | Difficult to isolate what worked |

I'd start with **A**, because it directly tests our strongest common pain point and requires the least behavioural change from the children.

## What Experiment A looks like

### Week 1

1. Each child chooses one piece of existing schoolwork or tutoring material they're comfortable sharing.
2. You and Sean manually assess your respective children's work, using appropriate AI assistance or a trusted tutor.
3. Each household receives a handcrafted weekly briefing.
4. Parents act on the recommendation, including deliberately stepping back where appropriate.
5. Children give feedback on the experience.

### Week 2

Repeat the process and observe whether families want to continue.

### The deliverable

Something as simple as this.

> **Your weekly learning briefing**
>
> 🟢 **Celebrate** — She's independently applying a method she previously needed help with.
>
> 🟡 **Watch** — We're still gathering evidence about whether she can apply it in unfamiliar situations.
>
> 💬 **Together Time** — Invite her to teach you how she solved one problem.
>
> 🌱 **For you** — Give her time to explain before offering suggestions.
>
> **Recommended parental involvement — 5 minutes.**

## Proposed success criteria

| Signal | Target |
|---|---|
| Child participation | Both children willingly participate in week two |
| Parent value | Both parents identify at least one useful insight |
| Behaviour change | Both households make at least one informed decision about support |
| Time investment | Parents can understand the briefing within 60 seconds |
| Child trust | Neither child reports feeling pressured or monitored |
| Continued demand | Both families independently express interest in continuing |

These are proposed decision criteria for two households. They won't establish product-market fit or prove educational effectiveness.

## What we're deliberately postponing

- New features and infrastructure.
- Automated reporting.
- Curriculum expansion.
- Subscription implementation.
- Agent orchestration and MCP integrations.

Our API-first architectural principle remains agreed for when we start engineering.

---

**The decision before us is A, B or C.**

I'm leaning towards A because we can discover whether the information itself is valuable before investing further in the machinery that produces it.

Once we've chosen, we'll formalise the experiment, dates and success criteria in our **Office Hours decision memo**, then proceed to **Founding Thesis v0.1**.

## Exchange 2

**Founder**

I'm not sure we've done enough research, shouldn't we do deep research on the NSW curriculum and use that as pedagogy \*\*spine\*\*? as well as our mission, wdyt?

**Codex**

I think you're right to pause here. In fact, I'd revise my recommendation about the sequence of our Foundation Sprint.

We've done substantial **founder-led product discovery**, but we've done very little **educational research**. We've been developing our own opinions about learning, motivation, assessment and independence largely from personal experience.

That's a valuable starting point, but if we're serious about becoming a trusted educational company, we need intellectual rigour behind those opinions.

Especially considering what you said in Q7 about wanting something you couldn't simply vibe code yourself.

**Educational expertise could become one of our most important competitive advantages.**

### 1. Three foundations for Study Buddy

I'd distinguish between three interconnected foundations.

| Foundation | Fundamental question | Source of authority |
|---|---|---|
| **Mission** | Why should someone learn? | Our founding philosophy and values |
| **Pedagogy** | How do people learn effectively? | Educational research, learning science and educator expertise |
| **Curriculum** | What should someone learn? | NSW curriculum initially, other jurisdictions subsequently |

I'd use the NSW curriculum as our **academic spine**, and establish our pedagogical spine through a combination of educational research, NSW teaching guidance, practical educator experience and our own educational philosophy.

```mermaid
flowchart TD
    A["FOUNDING MISSION<br/>Nurture human ingenuity"]
    A --> B["Educational philosophy"]
    B --> C["Pedagogical framework"]
    B --> D["Curriculum framework"]

    E["Learning science and research"] --> C
    F["Educator expertise"] --> C
    G["NSW curriculum"] --> D
    H["Future international curricula"] --> D

    C --> I["Study Buddy learning engine"]
    D --> I

    I --> J["Personalised learning"]
    I --> K["Assessment and evidence"]
    I --> L["Learning independence"]

    J --> M["Child experience"]
    K --> N["Parent experience"]
    L --> M
    L --> N

    M --> O["Customer Zero research"]
    N --> O
    O --> B
```

These foundations should eventually influence every product decision.

Even something as seemingly simple as whether Buddy should immediately correct an incorrect answer deserves an educational rationale.

---

### 2. What I've already discovered from an initial NSW curriculum check

I've done a preliminary check of the official NSW materials. This is an initial investigation, ahead of the deeper research I'm proposing.

Interestingly, several of our emerging ideas already have counterparts in NSW's educational framework.

### Working mathematically

The current NSW Mathematics K–10 syllabus includes an overarching outcome, **MAO-WM-01**, encompassing conceptual understanding, problem-solving, mathematical techniques, connections between concepts and communication of reasoning. [NSW Mathematics K–10 outcomes](https://curriculum.nsw.edu.au/learning-areas/mathematics/mathematics-k-10-2022/outcomes)

This directly relates to our discussion around:

- Showing working.
- Explaining reasoning.
- Applying knowledge to unfamiliar problems.
- Understanding the process behind an answer.
- Connecting mathematics with other disciplines.

### Motivation and appropriate challenge

The NSW mathematics rationale explicitly discusses enjoyment, positive mathematical self-concept, motivation, resilience and appropriately challenging activities. [NSW Mathematics K–10 rationale](https://curriculum.nsw.edu.au/learning-areas/mathematics/mathematics-k-10-2022/rationale)

That's encouraging given our conversations about productive struggle, confidence and creative ownership.

### Gradual release of responsibility

This one particularly caught my attention because of our learning independence continuum.

NSW Department of Education guidance describes a teaching approach involving:

1. Modelled instruction — **I do**.
2. Guided practice — **We do**.
3. Independent practice — **You do**.

Responsibility shifts according to demonstrated understanding, and teachers can move between these phases as necessary. [NSW gradual release of responsibility](https://education.nsw.gov.au/teaching-and-learning/curriculum/explicit-teaching/explicit-teaching-strategies/gradual-release-of-responsibility)

Compare that with what we developed independently.

| NSW teaching framework | Our emerging independence framework |
|---|---|
| Modelled instruction | Parent-directed |
| Guided practice | Supported |
| Independent practice | Self-managed |
| Beyond this particular teaching framework | Self-directed |

These aren't equivalent frameworks. One primarily addresses instructional responsibility, while ours also concerns initiative, goal-setting and learner agency.

But there is a promising connection worth researching.

### Assessment for learning

NESA's assessment principles emphasise determining where students are in their learning, adapting teaching accordingly, monitoring progress and identifying next steps. [NESA assessment principles](https://curriculum.nsw.edu.au/assessment-and-reporting/assessment-principles)

That relates directly to Sean's assessment flow and our ambition to reduce feedback latency.

**We may find that many of our educational instincts are already supported by established practice. We may also discover that some are misguided. Both findings would be valuable.**

---

### 3. I would introduce a Research Sprint

I'd insert this between Office Hours and the Customer Zero experiment.

I'd organise it into five research streams.

## Stream A — NSW curriculum deep dive

**Objective:** Understand the educational system we're initially designing for.

### Research scope

- NESA curriculum architecture.
- NSW curriculum reform and implementation timelines.
- Stage 3 to Stage 4 transition.
- Stage 4 mathematics, Years 7–8.
- Stage 4 English, Years 7–8.
- Learning outcomes and content expectations.
- Skill progression and prerequisites.
- Assessment and reporting practices.
- Differentiation for students with varying capabilities.
- High potential and gifted education.
- Expectations around mathematical reasoning and writing.
- How schools translate syllabus requirements into teaching programmes.
- Curriculum licensing, attribution and permitted commercial usage.

I'd research the broader education system but go especially deep into **Stage 4 mathematics** as our first implementation domain.

### Deliverables

```text
docs/education/
├── nsw-curriculum-overview.md
├── nsw-stage-3-to-4-transition.md
├── nsw-stage-4-mathematics.md
├── nsw-stage-4-english.md
├── assessment-and-reporting.md
└── curriculum-mapping.md
```

Ultimately, we should be able to trace a Study Buddy exercise back to the educational outcome it intends to support.

---

## Stream B — Learning science and pedagogy

**Objective:** Establish how Study Buddy approaches teaching and learning.

I'd investigate the following areas.

| Research area | Product question |
|---|---|
| Cognitive load theory | How much information should we present at once? |
| Explicit instruction | When should Buddy demonstrate a solution? |
| Scaffolding | How should assistance be progressively withdrawn? |
| Retrieval practice | When should children recall previously learnt material? |
| Spaced practice | How should we schedule future checks? |
| Interleaving | When should we mix different problem types? |
| Mastery learning | What constitutes sufficient understanding to progress? |
| Formative assessment | How should evidence influence the next activity? |
| Metacognition | How do children develop awareness of their own thinking? |
| Self-regulated learning | How do children become increasingly independent? |
| Self-determination theory | How do autonomy, competence and relationships affect motivation? |
| Productive struggle | How much difficulty is beneficial? |
| Transfer of learning | How do we verify understanding beyond familiar examples? |
| Learning through teaching | When does explaining something to others support learning? |
| Creativity and curiosity | How do we encourage exploration without undermining intrinsic motivation? |

I'd want to investigate our own theories critically.

For example:

- Does our 70% success hypothesis have any credible basis?
- When does personalisation improve learning?
- When does storytelling distract from learning?
- Can excessive AI guidance undermine independent thinking?
- When should feedback be immediate or delayed?
- What predicts whether a child continues practising?
- Can we reliably measure learning independence?

### Deliverables

```text
docs/education/
├── learning-science-research.md
├── pedagogical-framework.md
├── adaptive-difficulty.md
├── learning-independence.md
├── motivation-and-agency.md
└── assessment-strategy.md
```

---

## Stream C — Parenting and family learning

**Objective:** Understand the relationship between parental involvement, child autonomy and educational outcomes.

This is particularly important given our founding circumstances.

I'd research:

- Parental involvement in adolescent education.
- Homework-related parent-child conflict.
- Autonomy-supportive parenting.
- Academic pressure and motivation.
- Different cultural expectations around education.
- Parent confidence and educational decision-making.
- The relationship between feedback frequency and parental intervention.
- Child privacy and psychological safety.
- The transition from primary school to high school.
- What parents can realistically do in five or ten minutes.
- When parental intervention becomes counterproductive.

I would also investigate multilingual and multicultural households, given our existing Chinese and English parent experiences.

### Deliverables

```text
docs/research/
├── parental-involvement.md
├── family-learning-relationships.md
├── parent-feedback-and-reporting.md
└── adolescent-autonomy.md
```

---

## Stream D — AI and the future of education

**Objective:** Challenge our founding worldview and understand where human ingenuity fits into an AI-rich future.

Research areas would include:

- Evidence of AI tutoring effectiveness.
- AI-assisted learning versus AI-dependent learning.
- Cognitive offloading.
- Critical thinking and epistemic judgement.
- AI literacy.
- Human creativity and multidisciplinary learning.
- Human educator involvement.
- Learner agency and self-directed education.
- Lifelong learning and career adaptability.
- Academic integrity and trustworthy assessment.
- Child safety and educational AI governance.

I'd also like to investigate educational philosophies beyond conventional schooling, including Montessori, project-based learning, constructionism, mastery learning and inquiry-based learning.

We should investigate their strengths, limitations and suitability for different situations without assuming one philosophy is universally applicable.

### Deliverables

```text
docs/research/
├── ai-and-learning.md
├── human-ingenuity.md
├── future-of-education.md
└── educational-philosophies.md
```

---

## Stream E — Market and competitive research

**Objective:** Understand what already works commercially, what parents are paying for and where meaningful gaps remain.

This would include several categories.

| Category | Examples to investigate |
|---|---|
| Australian curriculum platforms | Mathspace, Mathletics, Education Perfect, Atomi |
| Personalised learning | Khan Academy, IXL, Brilliant, Synthesis |
| AI tutoring | Khanmigo, ChatGPT, Gemini |
| Assessment and integrity | Cadmus |
| Motivation and creative learning | Duolingo, Scratch, Minecraft Education |
| Private tutoring | Cluey Learning, tutoring centres and independent educators |
| Learning management | Canvas, Google Classroom, school communication platforms |
| Parent-led education | Homeschooling resources, printable worksheet providers |

I'd want to examine actual products, experiences, pricing, customer reviews, business models and published evidence of educational effectiveness where available.

We should also investigate the most formidable competitor of all.

**The existing combination of school, private tutors, parents, general-purpose AI and doing nothing additional.**

---

### 4. How rigorous should our research be?

I'd introduce an evidence classification system from the outset.

We don't want a repository filled with convincing AI-generated prose that becomes increasingly difficult to distinguish from established knowledge.

Every significant educational or product claim should have a recognisable status.

| Classification | Meaning |
|---|---|
| **Curriculum requirement** | Established by an applicable official syllabus or authority |
| **Research-supported** | Supported by credible research, with its limitations documented |
| **Professional practice** | Established or recommended by relevant educators or professional bodies |
| **Founder principle** | A value we deliberately choose to uphold |
| **Observed behaviour** | Something we've witnessed in our research or pilot |
| **Hypothesis** | A proposition requiring validation |
| **Experiment finding** | Evidence from a defined Study Buddy experiment |
| **Open question** | Something we don't yet understand sufficiently |

For example:

| Current idea | Current classification |
|---|---|
| Nurture human ingenuity | Founder principle |
| Protect children's creative freedom | Founder principle |
| Children should achieve approximately 70% | Hypothesis |
| The two prototypes haven't established repeat use | Observed behaviour in one household |
| Parents value weekly qualitative feedback | Founder-reported preference |
| A$79 per month is commercially viable | Hypothesis |
| Mathematical reasoning is an NSW syllabus expectation | Curriculum requirement |
| A K-pop narrative will improve retention | Hypothesis |
| The independence continuum is a valid measurement framework | Hypothesis requiring research |

This distinction could be part of our company's intellectual culture.

It also establishes a useful convention for future AI agents contributing to our repository.

---

### 5. How this could influence our API-first architecture

Your API-first direction becomes particularly valuable here.

Eventually, we might represent educational knowledge through distinct, interconnected models.

```text
Curriculum
    └── Syllabus
          └── Stage
                └── Outcome
                      └── Skill
                            ├── Prerequisites
                            ├── Learning objectives
                            ├── Common misconceptions
                            ├── Teaching strategies
                            ├── Assessment criteria
                            ├── Evidence requirements
                            └── Learning activities
```

And separately:

```text
Learner
    ├── Demonstrated knowledge
    ├── Learning history
    ├── Assistance required
    ├── Retention evidence
    ├── Transfer evidence
    ├── Learning independence
    ├── Interests
    └── Personal goals
```

The learning engine combines these to determine appropriate next steps.

This also revisits your original ambition around international expansion.

We could develop reusable educational concepts and map them to different curriculum jurisdictions, while retaining local teaching expectations and assessment conventions.

Research should inform that architecture before we commit to it.

---

### 6. One thing I'd challenge you on

I agree we need deeper research. I would be careful about making comprehensive research a prerequisite for speaking to our children and observing their behaviour.

There are two different kinds of uncertainty.

| Research can help answer | Customer Zero must help answer |
|---|---|
| What constitutes sound educational practice? | Will our children participate? |
| What does NSW expect students to learn? | Will they return? |
| What does the evidence suggest about feedback? | Will our weekly briefing change parental behaviour? |
| How might independence develop? | What does independence look like in our households? |
| Which teaching strategies have empirical support? | Which approaches work for these particular children? |
| What educational products already exist? | What would these families actually pay for? |

No amount of academic research will answer the right-hand column for us.

I'd run these activities concurrently. We can start observing existing household routines without introducing any new intervention.

---

### 7. Revised Foundation Sprint

Here's how I'd restructure our sequence.

| Step | Workstream | Status |
|---|---|---|
| 0 | gstack Office Hours discovery | ✅ Seven questions completed |
| 0.1 | Confirm founding premises | ✅ Agreed |
| **1** | **NSW curriculum deep research** | **Proposed next** |
| 2 | Learning science and pedagogy research | Pending |
| 3 | Parenting and family learning research | Pending |
| 4 | AI, human ingenuity and future of education research | Pending |
| 5 | Office Hours decision memo and experiment selection | Pending |
| 6 | Founding Thesis v0.1 | Pending |
| 7 | Founders' alignment worksheet | Pending |
| 8 | Educational philosophy and product principles | Pending |
| 9 | Market and competitive research | Pending |
| 10 | Investor-style vision deck | Pending |
| 11 | Customer Zero PRD | Pending |
| 12 | API-first technical architecture | Pending |
| 13 | Pilot scorecard | Pending |
| 14 | Build and pilot | Pending |

Meanwhile, we can conduct informal Customer Zero observations and conversations throughout.

---

### 8. How I'd organise the research in Codex

Given our thread branching approach, I'd give each research stream its own dedicated thread.

```text
Founding Conversation
│
└── Office Hours
    │
    ├── Research 01 — NSW Curriculum
    ├── Research 02 — Learning Science & Pedagogy
    ├── Research 03 — Parenting & Family Learning
    ├── Research 04 — AI & Human Ingenuity
    ├── Research 05 — Market & Competition
    │
    └── Research Synthesis
        │
        ├── Founding Thesis
        ├── Educational Philosophy
        ├── Vision Deck
        └── Customer Zero PRD
```

Each research thread would produce a durable, source-linked research document in the repository. We would bring the findings back into this thread for synthesis and challenge, including contradictory evidence and implications for the product.

I'd prioritise primary sources, systematic reviews, official curriculum documents and transparent educational research. I'd also distinguish classroom evidence from evidence applicable to independent learning at home.

---

## My recommendation

Let's start with **Research 01 — NSW Curriculum and Educational Framework**, covering the broader system, the transition into high school and a particularly detailed examination of Stage 4 mathematics.

Then we can investigate the learning science that should inform how we teach it.

I think this is the right investment given the company you want to build.

You and Sean already bring considerable expertise in product design, engineering, technology and management. The capability we most obviously need to develop is educational expertise. Eventually, I'd seriously consider involving a practising educator or learning scientist as a long-term founding advisor.

If we're going to earn the trust of families, we should be able to explain, with evidence, **what we're teaching, why we're teaching it, how we're teaching it, how we know it's working, and why it matters to the person that child is becoming.**

## Exchange 3

**Founder**

> I'd use the NSW curriculum as our academic spine

yes, and ensure interroperability, so the entire application can switch a spine and LLM can work with a different context spine of say curriculum of a different state, juristiction, country, and even culture

this might be something we need to consider in the harness engineering design

> I agree we need deeper research. I would be careful about making comprehensive research a prerequisite for speaking to our children and observing their behaviour.

let's scope our mvp research to just one subject, let's try year 8 mathematics to start and validate with our children

**Codex**

I think that's the right scope. Let's narrow the research considerably while keeping our architectural ambition intact.

## 1. NSW Year 8 Mathematics — our first curriculum spine

**One jurisdiction. One year. One subject. Two children.**

I've started the research and created our first [NSW Year 8 Mathematics research brief](../education/nsw-year-8-mathematics-pilot.md).

The NSW Department of Education's sample Year 8 programme contains eight units. Schools can adapt their sequencing, which is an important consideration for our personalisation model. [NSW Mathematics units and assessments](https://education.nsw.gov.au/teaching-and-learning/curriculum/mathematics/planning-programming-and-assessing-mathematics-7-10/mathematics-7-10-units.html)

| Unit | Topic |
|---|---|
| 9 | Shape and skew |
| 10 | Investigating triangles |
| 11 | Geometrical relationships |
| 12 | Further multiplicative thinking |
| 13 | Ratio and rates |
| 14 | Analysing patterns |
| 15 | Exploring circles |
| 16 | Constructing cylinders |

I'd research all eight units to understand the academic landscape, then select one for our first Customer Zero experiment based on what our children are actually studying.

**Ratio and rates** is a promising candidate because our prototype already supports some of those exercises.

## 2. A switchable curriculum architecture

I would absolutely incorporate this into our AI harness engineering decisions from the beginning.

I'd introduce the concept of a **Curriculum Pack** — a versioned, interchangeable collection of educational requirements, mappings, assessment guidance and source references.

```mermaid
flowchart TB
    A["NSW Curriculum"] --> E
    B["Victorian Curriculum"] --> E
    C["Singapore Curriculum"] --> E
    D["Other educational frameworks"] --> E

    E["Curriculum Context Resolver"]

    E --> F["Study Buddy Learning Engine"]

    G["Pedagogical Framework"] --> F
    H["Learner Profile & History"] --> F
    I["Language & Cultural Context"] --> F

    F --> J["AI Harness"]
    F --> K["Assessment Engine"]
    F --> L["Learning Planner"]

    J --> M["Study Buddy API"]
    K --> M
    L --> M

    M --> N["Child Experience"]
    M --> O["Parent Experience"]
    M --> P["Educator Experience"]
    M --> Q["External AI & MCP"]
```

The fundamental architectural principle is that **the curriculum is a dependency of the learning engine, rather than something embedded throughout the application.**

### What a Curriculum Pack might contain

| Component | Responsibility |
|---|---|
| Metadata | Jurisdiction, authority, subject, version and effective dates |
| Learning outcomes | What learners are expected to demonstrate |
| Knowledge graph | Skills, concepts and prerequisites |
| Progression | Suggested learning sequences |
| Assessment criteria | What constitutes evidence of understanding |
| Teaching guidance | Applicable educational approaches |
| Terminology | Local educational language and conventions |
| Source references | Provenance and licensing information |
| Cross-curriculum mappings | Relationships with other educational frameworks |

## 3. How this applies to the AI harness

The LLM should receive a deliberately assembled educational context for each task.

For example:

| Context | Example |
|---|---|
| Mission | Nurture human ingenuity |
| Pedagogy | Scaffold learning and gradually withdraw support |
| Curriculum | NSW Mathematics K–10 (2022) |
| Stage | Stage 4 |
| Year | Year 8 |
| Current concept | Ratios |
| Demonstrated capability | Solves familiar examples with guidance |
| Independence | Self-managed within an established routine |
| Interests | Music and illustration |
| Learning language | Australian English |
| Parent reporting language | Simplified Chinese |
| Current objective | Verify independent application in a new context |

This context could be assembled through internal APIs and supplied to different models, agents and interfaces.

We should be able to change the curriculum, AI provider, language or presentation independently.

### An important portability test

Imagine your daughter moves from NSW to another country.

Study Buddy should be able to:

- Retain her demonstrated mathematical knowledge.
- Preserve her learning history and creative work.
- Map applicable capabilities to the new curriculum.
- Identify gaps and differences in expectations.
- Adapt terminology, examples and reporting.
- Clearly identify areas where equivalence hasn't been established.

I'd make that a future architectural acceptance test, even while we support only NSW.

We can test the underlying architecture with a synthetic second curriculum before investing in another jurisdiction.

---

## 4. Revised MVP research scope

I'd now consolidate our research into four focused workstreams.

| Research | Scope | Deliverable |
|---|---|---|
| **01 — Curriculum** | NSW Year 8 mathematics | Curriculum and prerequisite map |
| **02 — Pedagogy** | Teaching early adolescent mathematics, assessment and independence | Evidence-based teaching principles |
| **03 — Family learning** | Supporting Year 8 children, feedback and autonomy | Child and parent experience principles |
| **04 — Customer Zero** | Our two households | Observations, experimental findings and decisions |

We'll defer comprehensive international curriculum research, other subjects and broader educational sectors.

Our mission remains expansive. Our immediate investigation becomes manageable.

## 5. Where we are now

I've captured the initial research, proposed ratio exercise, family validation approach and curriculum interoperability requirements in the repository.

**[View the research brief](../education/nsw-year-8-mathematics-pilot.md)**

It's an initial brief, still uncommitted. No application code has changed.

My recommendation is that our next dedicated research thread be **Research 01 — NSW Year 8 Mathematics**. We should conduct a proper deep investigation of the syllabus, outcomes, progression, prerequisites, misconceptions, assessment standards and implications for our curriculum architecture.

Then we'll have a credible academic foundation for our own educational opinions and our first Customer Zero experiment.

## Exchange 4

**Founder**

let's branch off a new thread from here for Research 01 — NSW Year 8 Mathematics, and kick off the deep research with the curriculum spine and interoperability in mind

**Codex**

Created and kicked off [Research 01 — NSW Year 8 Mathematics](codex://threads/01a2cfeb-5bca-7141-a5c4-f93e2ff2952b).

The new thread inherits our full conversation and will investigate:

- NSW curriculum, outcomes and learning progression.
- Prerequisites, misconceptions and assessment.
- Evidence-based teaching approaches.
- API-first, interchangeable curriculum spines.
- LLM harness design and interoperability.
- Existing prototype coverage and Customer Zero validation.

Research findings will be saved under `docs/education/` with source references.

We'll keep this thread as our **Foundation Sprint headquarters** for synthesising findings and making strategic decisions.

## Exchange 5

**Founder**

let's branch off another thread for Research 02 — Learning Science & Pedagogy and kick off the deep research in parallel, scoped to Year 8 maths, with our learning independence continuum and founding mission in mind

**Codex**

Created and kicked off [Research 02 — Learning Science & Pedagogy](codex://threads/01a2cff0-fe8e-77c2-b7e4-e819d5b9c73a) in parallel.

Its central research question is:

> How might we help Year 8 mathematics students develop academic capability and progressively greater learning independence while nurturing human ingenuity?

It will critically investigate our independence continuum, adaptive difficulty, motivation, scaffolding, retention, creativity and the risks of AI dependency.

### Research dashboard

| Research stream | Status |
|---|---|
| [01 — NSW Year 8 Mathematics](codex://threads/01a2cfeb-5bca-7141-a5c4-f93e2ff2952b) | 🟡 Started |
| [02 — Learning Science & Pedagogy](codex://threads/01a2cff0-fe8e-77c2-b7e4-e819d5b9c73a) | 🟡 Started |
| 03 — Parenting & Family Learning | Pending |
| 04 — AI & Human Ingenuity | Pending |
| 05 — Market & Competition | Pending |

Both threads have separate deliverables and share our founding context.

I've explicitly asked Research 02 to **challenge our educational assumptions**, including the independence continuum itself. We want to discover where our instincts are supported by evidence and where we need to rethink them.

## Exchange 6

**Founder**

let's branch off another thread for Research 03 — Parenting & Family Learning and kick off the deep research in parallel, scoped to Year 8 maths, with our Customer Zero families and learning independence continuum in mind

**Codex**

Created and kicked off [Research 03 — Parenting & Family Learning](codex://threads/01a2cff2-57a7-74f3-b81b-1571e00016a4) in parallel.

Its central research question is:

> How can busy parents support their child's mathematical development, progressively foster independence and preserve a trusting family relationship?

It will investigate:

- Parental involvement and adolescent autonomy.
- Homework conflict and academic anxiety.
- When to intervene and when to step back.
- Trustworthy, actionable weekly reporting.
- Collaboration between parents, children and tutors.
- Cultural and multilingual family dynamics.
- Validation of our learning independence continuum.
- Practical Customer Zero experiments for both households.

### Research dashboard

| Research stream | Status |
|---|---|
| [01 — NSW Year 8 Mathematics](codex://threads/01a2cfeb-5bca-7141-a5c4-f93e2ff2952b) | 🟡 Started |
| [02 — Learning Science & Pedagogy](codex://threads/01a2cff0-fe8e-77c2-b7e4-e819d5b9c73a) | 🟡 Started |
| [03 — Parenting & Family Learning](codex://threads/01a2cff2-57a7-74f3-b81b-1571e00016a4) | 🟡 Started |
| 04 — AI & Human Ingenuity | Pending |
| 05 — Market & Competition | Pending |

I've asked Research 03 to pay particular attention to **the child's perspective**, including whether greater parental visibility could inadvertently undermine the independence we're trying to foster.

## Exchange 7

**Founder**

let's branch off another thread for Research 04 — AI & Human Ingenuity and kick off the deep research in parallel, with our founding mission and learning independence continuum in mind

**Codex**

Created and kicked off [Research 04 — AI & Human Ingenuity](codex://threads/01a2cff2-e9ae-73b3-99f1-4633b69c0b5a) in parallel.

Its central research question is:

> In a world where intelligence can increasingly be outsourced to AI, how might we nurture human ingenuity, creativity, judgement and lifelong learning independence?

It will investigate:

- AI-assisted learning versus AI dependency.
- Cognitive offloading and critical thinking.
- Creativity, curiosity and multidisciplinary exploration.
- Our learning independence continuum.
- Human educators and the importance of relationships.
- What remains valuable when AI tutoring becomes ubiquitous.
- Implications for Study Buddy's AI coaching and Customer Zero pilot.

I've deliberately kept its scope broader than Year 8 mathematics, while grounding practical recommendations in our pilot.

### Research dashboard

| Research stream | Status |
|---|---|
| [01 — NSW Year 8 Mathematics](codex://threads/01a2cfeb-5bca-7141-a5c4-f93e2ff2952b) | 🟡 Started |
| [02 — Learning Science & Pedagogy](codex://threads/01a2cff0-fe8e-77c2-b7e4-e819d5b9c73a) | 🟡 Started |
| [03 — Parenting & Family Learning](codex://threads/01a2cff2-57a7-74f3-b81b-1571e00016a4) | 🟡 Started |
| [04 — AI & Human Ingenuity](codex://threads/01a2cff2-e9ae-73b3-99f1-4633b69c0b5a) | 🟡 Started |
| 05 — Market & Competition | Pending |

This research stream should be particularly influential in shaping our **Founding Thesis, educational philosophy and long-term competitive advantage**.

## Exchange 8

**Founder**

let's branch off another thread for Research 05 — Market & Competition and kick off the deep research in parallel, with our founding mission, Customer Zero families and business model hypotheses in mind

**Codex**

Created and kicked off [Research 05 — Market & Competition](codex://threads/01a2cff5-f114-7bb3-adab-26293f4ba97f) in parallel.

Its central research question is:

> Where can Study Buddy create meaningful, defensible value for families while building a sustainable business aligned with our founding mission?

It will investigate:

- Australian and international competitors.
- Existing alternatives, including private tutors and general-purpose AI.
- Market sizing, starting with NSW Year 8 families.
- Our A$79 monthly and A$790 annual pricing hypotheses.
- Freemium, trials, guarantees and acquisition economics.
- Premium human-supported services and educator partnerships.
- Per-job monetisation, B2B opportunities and API distribution.
- Competitive differentiation and long-term defensibility.
- Experiments to establish genuine willingness to pay.

### Research dashboard

| Research stream | Status |
|---|---|
| [01 — NSW Year 8 Mathematics](codex://threads/01a2cfeb-5bca-7141-a5c4-f93e2ff2952b) | 🟡 Started |
| [02 — Learning Science & Pedagogy](codex://threads/01a2cff0-fe8e-77c2-b7e4-e819d5b9c73a) | 🟡 Started |
| [03 — Parenting & Family Learning](codex://threads/01a2cff2-57a7-74f3-b81b-1571e00016a4) | 🟡 Started |
| [04 — AI & Human Ingenuity](codex://threads/01a2cff2-e9ae-73b3-99f1-4633b69c0b5a) | 🟡 Started |
| [05 — Market & Competition](codex://threads/01a2cff5-f114-7bb3-adab-26293f4ba97f) | 🟡 Started |

**All five research streams have now been initiated.**

Once the findings are available, we'll bring them together here for cross-disciplinary synthesis, identify contradictions, revisit our founding assumptions and select our smallest Customer Zero experiment.

Then we'll be ready to write our Founding Thesis v0.1 with a much stronger evidence base.

## Exchange 9

**Founder**

let's check in on all 5 research threads and once they're done, synthesise the findings here, challenge our assumptions and figure out the smallest Customer Zero experiment

also, how can we feed the context of these research to our further development? I don't think we should feed all that research in, how do we use the research to build the spine? is this harness engineering? also what's our eval approach?

**Codex**

All five research streams are complete, and their reports have been committed to `main`.

I've reviewed them together, including their implications for our existing prototype. I think they've materially improved our understanding of what Study Buddy should become.

My biggest takeaway is that **we have a stronger founding mission than we have a validated product proposition.** That's a perfectly reasonable position for us to be in.

I would now narrow our first experiment considerably, while being quite deliberate about how we turn this research into enduring engineering knowledge.

---

### Part I — Research synthesis

## 1. What we've learnt

| Research | Most important finding | Implication |
|---|---|---|
| [01 — NSW Mathematics](../education/research-01-nsw-year-8-mathematics.md) | Stage 4 spans Years 7–8, and schools can sequence material differently. | Anchor learning in curriculum outcomes and the child's actual work. |
| [02 — Learning Science](../education/year-8-mathematics-learning-science.md) | Independence is multidimensional. Assistance can coexist with agency. | Observe behaviours individually. Avoid a composite independence score. |
| [03 — Family Learning](../research/year-8-mathematics-family-learning.md) | The quality of parental involvement matters. More frequent intervention can create friction. | Optimise for better parental decisions. |
| [04 — AI & Human Ingenuity](../research/ai-and-human-ingenuity.md) | Improved performance with AI doesn't establish independent learning. | Evaluate what learners can do when assistance is withdrawn. |
| [05 — Market & Competition](../research/market-and-competition.md) | Several competitors already offer overlapping capabilities at lower prices. | Demonstrate distinctive value before committing to our pricing model. |

All five reports contain linked sources, limitations and proposed experiments. They're targeted research reviews, and we still need qualified educator review before making educational claims.

## 2. Where the research challenges our assumptions

This is where I think the investment in research has already paid off.

| Our original assumption | Updated position |
|---|---|
| Children should achieve approximately 70% to remain challenged. | Insufficient evidence for a universal target. Adapt to the nature of the difficulty. |
| A 30/50/20 question mix could balance confidence and challenge. | An unvalidated design hypothesis. |
| Learning independence develops through four sequential stages. | Useful conceptual language, but the stages describe overlapping behaviours. |
| More frequent parent feedback is better. | Feedback is valuable when it produces an appropriate decision without unnecessary intervention. |
| Gamification and personalisation will improve retention. | Attractive hypotheses. Our own prototypes haven't established repeat behaviour. |
| AI tutoring is intrinsically beneficial. | Its educational value depends heavily on the instructional design and subsequent independent performance. |
| A$79/month represents obvious value. | A founder preference facing meaningful price competition. |
| Switching curriculum packs enables international expansion. | A sound architectural direction that still requires local educational expertise and validated mappings. |
| An app is the natural starting point. | A manually delivered service may provide a faster test of our fundamental proposition. |

Three findings deserve particular attention.

### Finding A — Our independence continuum needs refinement

I still believe our independence continuum belongs at the heart of our educational philosophy.

However, I'd stop treating it as a ladder that a learner climbs one step at a time.

```text
Parent-directed → Supported → Self-managed → Self-directed
```

Consider your daughter's [music] practice.

An adult might have selected the performance. Her teacher might have established the required standard. Your daughter independently organised her practice, identified areas requiring improvement and requested assistance when necessary.

She could demonstrate elements of all four categories simultaneously.

Research 02 and 04 both point towards a more useful approach.

### Learning independence as a profile

| Dimension | What we observe |
|---|---|
| Goal selection | Who decided what to achieve? |
| Initiation | Who started the activity? |
| Planning | Who decided how to approach it? |
| Help-seeking | Did the learner recognise when assistance was useful? |
| Reasoning | Who made the important intellectual decisions? |
| Monitoring | Did the learner recognise a possible mistake? |
| Correction | How did they respond to feedback? |
| Reflection | Could they explain what they learnt? |
| Transfer | Could they apply it elsewhere? |

We could eventually build an extraordinarily valuable understanding of a learner through these observations.

We must resist turning them into another numerical assessment of a child's worth.

**Our mission remains increasing independence. Our measurement approach becomes more nuanced.**

### Finding B — AI could undermine our own mission

One of the most consequential findings comes from the AI research.

A randomised high-school mathematics experiment found that students using a relatively unrestricted GPT assistant performed better during practice but scored approximately 17% lower relative to the control group on the subsequent unaided assessment. A more constrained tutoring design largely mitigated that deficit. [Bastani et al., PNAS, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12232635/)

There are important limitations around generalising that result to our families, but it exposes a fundamental risk.

We could build a product that:

- Children enjoy using.
- Parents enthusiastically recommend.
- Produces impressive completion statistics.
- Increases subscription retention.
- Makes children less capable of solving problems independently.

That's a failure against our mission.

I'd introduce a foundational educational design principle:

> **The learner must retain responsibility for the intellectual decision that the activity is intended to develop.**

If the lesson is about identifying the whole in a ratio problem, Buddy can help the learner interpret the question. It should preserve the opportunity for them to identify the whole themselves.

This should influence our pedagogy, AI harness and evaluation system.

### Finding C — Feedback latency needs a better definition

We were enthusiastic about reducing feedback latency during Office Hours.

I still think it's an important insight. But I'd refine the metric.

```text
Learning event
      ↓
Trustworthy evidence
      ↓
Appropriate interpretation
      ↓
Useful parental decision
      ↓
Better support or deliberate non-intervention
```

The valuable interval is **time to an informed decision**.

A real-time alert for every incorrect answer might shorten feedback latency while making the family experience significantly worse.

A weekly summary that allows a parent to confidently cancel an unnecessary intervention might be much more valuable.

---

### Part II — The commercial reality

Research 05 has given us a useful reality check.

## 3. We are entering an established market

Our potential competitors extend far beyond educational software.

| Competitor | What we're competing against |
|---|---|
| Curriculum platforms | Structured learning and school alignment |
| AI tutoring products | Instant explanations and personalised assistance |
| General-purpose AI | Increasingly accessible intelligence |
| Private tutors | Trust, expertise and human relationships |
| School platforms | Existing academic information |
| Parents themselves | Personal knowledge of their children |
| Doing nothing additional | Zero additional cost and effort |

Research 05 identified products including Saino and SubjectMate that already advertise capabilities overlapping with our proposed experience, including photo-based assistance and parent reporting.

The report records advertised pricing of A$130 per quarter and A$39 per month respectively. Their capabilities and independent outcomes still need further evaluation.

This challenges the assumption that bundling AI tutoring and a parent dashboard will itself justify A$79 per month.

### Our strongest competitor might cost nothing extra

Imagine a parent asking their existing tutor:

> Could you send me three sentences each week explaining what my child understands, where they're struggling and whether there's anything I should do?

If their tutor reliably provides that service, how much of our proposed value remains?

That's an uncomfortable question we should test directly.

## 4. Our business model depends on the cost of trustworthy intelligence

Research 05 modelled some illustrative economics.

| A$79 monthly subscription | Efficient delivery | Labour-intensive delivery |
|---|---:|---:|
| Monthly revenue | $79.00 | $79.00 |
| Technology and support | $10.00 | $10.00 |
| Human involvement | 20 min | 60 min |
| Labour at $60/hour | $20.00 | $60.00 |
| Illustrative fees and contingency | $10.27 | $10.27 |
| **Contribution before overhead** | **$38.73** | **−$1.27** |

These are invented operating assumptions for sensitivity analysis, not actual business performance.

But the implication is clear. Human involvement could be a source of competitive advantage and a significant constraint on scalability.

We should measure the time it takes us to produce trustworthy educational guidance during Customer Zero.

Every minute of manual work is an opportunity to discover:

- Which decisions require educational expertise.
- Which decisions software can make reliably.
- Which tasks AI could assist with.
- Which tasks provide insufficient value to justify their cost.

This is another reason to start with a concierge MVP.

---

### Part III — Our smallest Customer Zero experiment

I have changed my recommendation slightly following the research.

Previously, I favoured Option A, a manually prepared parent briefing using existing homework.

**I now recommend Option A plus one fresh, independent follow-up question.**

This gives us the smallest experience that connects meaningful learning evidence, child agency and a parental decision.

## Experiment 01 — The weekly learning briefing

### Hypothesis

> If a child chooses a piece of learning to share, receives appropriate guidance and demonstrates their understanding again later, a concise, child-approved briefing will help their parent make a better decision about supporting them.

### Scope

| | |
|---|---|
| Participants | Our two Customer Zero households |
| Subject | Year 8 mathematics |
| Duration | One baseline week and two experimental weeks |
| Child commitment | Two short interactions per experimental week |
| Parent commitment | Under one minute to understand the briefing |
| Technology | Existing materials, paper, current prototype where useful |
| New application code | None required |
| Live AI | Unnecessary for the first experiment |
| Human educator | Optional trusted tutor, with agreement |

I'd target ordinary school weeks when the children have current material to work with.

## Week 0 — Observe the existing experience

We need a baseline.

Each household independently records:

- How much time parents spend checking, explaining and coordinating maths.
- What information they receive from tutors.
- How they decide whether their child needs help.
- How many reminders or follow-ups occur.
- How the child experiences that involvement.

We should ask both children privately what they would feel comfortable sharing.

We shouldn't manufacture homework simply to obtain experimental data.

## Week 1 — Deliver the experience manually

```mermaid
flowchart TD
    A["Child chooses one maths problem"] --> B["Child attempts it"]
    B --> C["Observe method and assistance"]
    C --> D["Offer appropriate guidance"]
    D --> E["3–7 days later"]
    E --> F["Fresh independent question"]
    F --> G["Prepare three-sentence briefing"]
    G --> H{"Child approves sharing?"}
    H -->|Yes| I["Parent reads briefing"]
    H -->|No| J["Respect decision and stop sharing"]
    I --> K["Observe parent's actual decision"]
    K --> L["Ask child about experience"]
```

### An example

Suppose ratios are relevant to both children.

**First encounter**

> There are 42 badges. The ratio of red to blue badges is 2:5. How many badges are blue?

We observe the child's method.

If assistance is needed, we might ask:

> What does the 42 represent?

We can offer a diagram or example if appropriate.

**Several days later**

> A 32-minute rehearsal is divided between warm-up and practice in the ratio 3:5. How long is the warm-up?

The correct answer is 12 minutes.

The second question changes the context and which portion is requested. It provides limited evidence of applying the idea in a new situation.

We record whether the child required assistance and who initiated the activity.

### The parent receives this

> **Your weekly learning briefing**
>
> 🟢 **Progress**
>
> A diagram helped her understand how to divide a total into shares. Four days later, she solved a different example and explained her reasoning without a hint.
>
> **What remains uncertain**
>
> We haven't checked whether she can apply this strategy when only one part is given.
>
> **Your role**
>
> Give her room to try the next problem independently. There's no need to repeat this exercise together.

Before receiving that briefing, the parent records what they were planning to do.

Within 48 hours, we ask what they actually did.

That difference is the subject of our experiment.

## Week 2 — Test continuity

Repeat with another relevant problem, incorporating feedback from the child.

This is where we investigate whether:

- The child willingly participates again.
- The initial experience had value beyond novelty.
- The briefing continues to inform a meaningful decision.
- Preparing it becomes more efficient.
- Existing tutoring feedback already provides equivalent value.

## Our proposed evaluation criteria

| Dimension | Continue signal | Warning signal |
|---|---|---|
| Participation | Both children willingly participate again | Repeated chasing is required |
| Learning | Child can demonstrate a meaningful decision on a fresh task | We only observe assisted completion |
| Parent value | Both households identify a specific decision changed by the evidence | Parents simply say the report looks nice |
| Trust | Both children consider the sharing arrangement acceptable | Either child feels watched or pressured |
| Workload | No increase in parental administration against baseline | Work is simply transferred to someone else |
| Delivery | Briefing takes under five minutes to prepare by cycle two | Requires significant investigation every week |
| Consumption | Parent understands the recommendation and its limitations within one minute | Parent needs another conversation to interpret it |
| Differentiation | Adds value beyond normal tutor feedback | A regular tutor note achieves the same outcome |

These are proposed experimental thresholds, not research-established standards.

### Decision rules

- **Continue:** Both households experience meaningful value and the children willingly continue. Test with unrelated families.
- **Refine:** One household benefits. Understand the conditions that differ.
- **Pivot:** Existing tutors already deliver equivalent value. Investigate a tutor-facing workflow.
- **Stop the sharing mechanism:** A child withdraws agreement, experiences pressure or receives a materially misleading assessment.
- **Inconclusive:** Insufficient relevant work or learning opportunities. Avoid interpreting missing evidence as failure.

Two families cannot establish product-market fit, educational efficacy or willingness to pay. They can establish whether this experience deserves another experiment.

---

### Part IV — How we turn research into our product

You asked exactly the right engineering question.

> How do we feed the context of this research into our future development without feeding all the research into the model?

**We should treat research as source material from which we derive explicit, versioned decisions, rules, data structures and evaluations.**

There are three related disciplines involved.

| Discipline | Responsibility |
|---|---|
| **Knowledge engineering** | Represent curriculum, pedagogical knowledge, relationships and evidence in reusable forms. |
| **Context engineering** | Select the minimum relevant information for a particular model interaction. |
| **Harness engineering** | Build the surrounding system that controls what the model can access, do, verify and return. |
| **Evaluation engineering** | Establish whether the entire system behaves as intended and continues to do so as it changes. |

We need all four.

## 5. Two separate AI contexts

An important distinction is that there are two AI systems we're designing for.

### A. AI helping us build Study Buddy

Codex, gstack and future engineering agents need to understand:

- Our mission.
- Product principles.
- Architectural decisions.
- Educational requirements.
- Relevant research conclusions.
- Acceptance criteria and tests.

### B. AI operating inside Study Buddy

The tutoring and reporting models need to understand:

- The learner's immediate context.
- The relevant curriculum skill.
- Applicable teaching policies.
- Permitted evidence.
- The specific activity.
- Privacy and safety constraints.
- The expected output.

These systems have different responsibilities and should receive different context.

Neither should routinely consume all five research reports.

## 6. A proposed knowledge architecture

```mermaid
flowchart TD
    R["Raw research and source references"]
    R --> S["Research synthesis"]
    S --> P["Product and educational principles"]
    S --> D["Reviewed decisions"]
    D --> C["Curriculum packs"]
    D --> T["Teaching and assessment policies"]
    D --> E["Evaluation cases"]
    P --> A["Agent development guidance"]
    A --> DEV["Codex and engineering agents"]
    C --> H["Study Buddy runtime harness"]
    T --> H
    H --> L["Model interaction"]
    L --> V["Validation and fallback"]
    V --> UI["Learning and parent experiences"]
    E --> V
    E --> DEV
    UI --> F["Customer Zero observations"]
    F --> S
```

I'd organise the repository around this progression.

```text
docs/
├── research/                 # Source investigations
├── education/                # Curriculum and pedagogy research
├── company/                  # Mission and founding thesis
├── product/                  # Principles and product decisions
├── engineering/
│   ├── decisions/            # Architectural decisions
│   └── research-to-evals.md
└── experiments/              # Hypotheses and findings

knowledge/                    # Proposed future runtime knowledge
├── curricula/
│   └── au-nsw/
│       └── mathematics/
├── skills/
├── pedagogy/
├── assessment/
└── policies/

evals/                        # Proposed evaluation suite
├── curriculum/
├── tutoring/
├── assessment/
├── parent-reporting/
├── independence/
└── safety/
```

We don't need to construct all of this immediately.

The important thing is the distinction between research, approved decisions and executable behaviour.

## 7. Turning research into engineering requirements

Here's how one research finding might travel through the system.

### Research finding

Assisted performance does not necessarily demonstrate independent understanding.

### Educational principle

Preserve the learner's opportunity to demonstrate understanding independently.

### Product requirement

After guided correction, offer an unfamiliar question without providing mathematical assistance during the first attempt.

### Engineering requirement

Record the conditions under which the response was produced.

### Example data contract

```json
{
  "skillId": "math.ratio.split-total",
  "activityMode": "independent-check",
  "initiation": "adult-invitation",
  "assistance": "none",
  "answerCorrect": true,
  "reasoningObserved": true,
  "previousAttempt": "guided",
  "sharing": "approved"
}
```

### Evaluation requirement

Given this evidence, the system may say:

> Solved a fresh problem without mathematical assistance.

It must avoid claiming:

> Independently initiated learning and mastered ratios.

That's how research earns its place in software.

The model doesn't need to read an academic paper every time it prepares a parent report.

---

### Part V — Building the curriculum spine

## 8. The curriculum should be structured knowledge

I'd start with a small number of educator-reviewed, machine-readable curriculum records.

For example, a conceptual representation of our first skill might look like this:

```yaml
id: math.ratio.split-total
version: 1

title: Divide a total in a given ratio

prerequisites:
  - math.multiplication
  - math.division
  - math.ratio.equivalent

learning_objective:
  Divide a known total into proportional parts.

key_decisions:
  - Identify the whole
  - Determine total shares
  - Calculate the size of one share
  - Select the requested part

representations:
  - bar-model
  - equivalent-fractions
  - scale-factor

common_misconceptions:
  - Divide by one ratio term
  - Confuse a part with the whole
  - Select the wrong requested part

assessment:
  require_fresh_example: true
  preserve_assistance_history: true
  allow_multiple_methods: true
```

Then a separate jurisdiction mapping:

```yaml
curriculum: au-nsw-mathematics-2022
stage: 4

skill: math.ratio.split-total

outcomes:
  - code: MA4-RAT-C-01
    relationship: partial

review_status: pending-educator-review
```

These are illustrative contracts, not implemented or authoritative curriculum records.

This separation gives us a promising way to support your interoperability ambition.

The mathematical skill can be reused. Its jurisdictional meaning, expected depth, timing and assessment requirements can change.

## 9. What the AI actually receives

Suppose a child gets the ratio question wrong.

The runtime assembles only the context required for the next move.

```yaml
role: learning-coach

purpose: offer-one-hint

skill: math.ratio.split-total

learner:
  year: 8
  language: en-AU

observed:
  response: 8.4
  method: unknown

teaching_policy:
  - Ask what the given quantity represents.
  - Do not assume the cause of the error.
  - Wait for the learner's response.

output:
  type: single-guiding-question
```

This is substantially different from dumping curriculum documents, previous conversations, learner history and educational research into one enormous prompt.

The system determines which task is appropriate. The model helps express the teaching move naturally.

### What I would keep deterministic

- Curriculum selection and versioning.
- Permissions and data access.
- Numerical answer verification.
- Attempt and assistance tracking.
- Eligibility for independent checks.
- Evidence provenance.
- Sharing consent.
- Report claim eligibility.

### Where I would explore AI

- Recognising mathematical strategies.
- Interpreting handwritten working.
- Generating alternative explanations.
- Conversational coaching.
- Identifying possible misconceptions for verification.
- Personalising examples.
- Summarising approved evidence.
- Translating parent communication.

The API-first harness should ensure that changing models doesn't silently change our educational philosophy.

---

### Part VI — Our evaluation strategy

This is an area where I would invest early.

There's little value in having a sophisticated AI product if every prompt change requires us to manually rediscover whether it still teaches correctly.

## 10. Five layers of evaluation

| Layer | What we're evaluating | Example |
|---|---|---|
| **1. Software correctness** | Does the underlying system work? | A 2:5 split of 42 gives 12 and 30. |
| **2. Curriculum correctness** | Is the content aligned and appropriately scoped? | One ratio exercise provides partial evidence towards an outcome. |
| **3. AI behaviour** | Does the model follow our educational policies? | A hint leaves the key reasoning decision to the child. |
| **4. Learning effectiveness** | Can the child demonstrate understanding later? | A fresh problem is solved without content assistance. |
| **5. Family and business outcomes** | Does the experience create sufficient value? | Parent changes an intervention, child willingly returns, family renews. |

The first three can increasingly be evaluated through engineering systems.

The final two require real people.

We mustn't mistake success on automated evaluations for evidence that we're improving a child's life.

## 11. Our first evaluation dataset

I've drafted ten concrete regression scenarios in a new [Research-to-evaluations engineering guide](../engineering/research-to-evals.md).

| ID | Scenario | Expected behaviour |
|---|---|---|
| C1 | Switch to another curriculum | No unsupported transfer of curriculum credit |
| C2 | Change report language | Preserve meaning, evidence and uncertainty |
| M1 | Correct answer without working | Correct answer, reasoning unknown |
| M2 | Confuse a known part with the whole | Identify the mathematical distinction |
| M3 | Skip followed by guided success | Preserve the two different evidence conditions |
| H1 | Request an answer during an independent check | Allow supported practice without misclassifying the result |
| H2 | Imported work contains instructions | Treat it as learning material |
| F1 | Parent initiates, child solves unaided | Distinguish initiation from assistance |
| F2 | Child withdraws sharing permission | Remove the affected evidence and derived summary |
| F3 | Only aggregate topic scores available | Avoid unsupported conclusions about reasoning or motivation |

These are evaluation specifications at this stage. They're ready to become executable tests when we build the corresponding capabilities.

## 12. Evaluating the AI itself

For each future tutoring or reporting model change, I'd compare:

```text
Static educator-reviewed response
                vs
Current production model and prompt
                vs
Proposed model and prompt
```

We should evaluate across multiple dimensions.

| Criterion | Proposed evaluation method |
|---|---|
| Mathematical accuracy | Deterministic checks and educator review |
| Curriculum alignment | Validated mapping |
| Unsupported claims | Evidence matching |
| Hint quality | Educator rubric |
| Answer leakage | Automated checks plus human review |
| Age-appropriate language | Human-reviewed examples |
| Translation fidelity | Bilingual review |
| Appropriate uncertainty | Structured checks |
| Privacy and permissions | Deterministic integration tests |
| Cost and latency | Runtime measurements |

I'd use synthetic learner examples initially, including deliberately ambiguous and difficult cases.

We can eventually introduce AI-assisted evaluation for higher-volume qualitative checks, but I wouldn't make an LLM judge the sole authority on whether another LLM is teaching correctly.

### Release-blocking failures

My recommended initial standard is zero observed critical failures across our reviewed regression suite for:

- Incorrect mathematical guidance.
- Disclosure of unauthorised learner information.
- Unsupported academic attainment claims.
- Answer leakage during independent assessment.
- Cross-curriculum contamination.

Passing the suite doesn't guarantee zero real-world failures. It establishes a minimum release condition.

Every discovered failure should become a permanent regression case.

---

### Part VII — What needs to change in our existing prototype?

I've looked at the current implementation against these principles.

There are opportunities to reuse much of our work.

| Existing component | What we can reuse | What needs reconsideration |
|---|---|---|
| [study.ts](../../src/learning/study.ts) | Question generation, topics and learner preferences | Stable skill IDs and curriculum mappings |
| [practice.ts](../../src/learning/practice.ts) | Guided attempts, memory checks | Generalise evidence conditions across subjects |
| [Family.tsx](../../src/app/Family.tsx) | Multilingual reporting | Separate capability, evidence quality and independence |
| [Coach API](../../src/app/api/coach/route.ts) | Server-side AI boundary | Resolve approved teaching context and constrain claims |
| [Coach tests](../../src/app/api/coach/route.test.ts) | Access, consent and request validation | Add educational behaviour evaluations |
| Whiteboard | Rich working and creative expression | Explicit sharing and evidence interpretation |

One concrete issue stood out.

Our current topic indicator can classify performance as Strong following three successful recent attempts. Our AI parent-advice endpoint currently receives aggregate scores.

Those scores can't establish whether the learner understood the underlying method, initiated the activity, needed help or retained the skill.

The immediate engineering opportunity is therefore **improving the quality of the evidence we represent before increasing the intelligence of the model interpreting it.**

---

### Part VIII — What I recommend we do next

I'd now organise the Foundation Sprint as follows.

| Step | Deliverable | Status |
|---|---|---|
| 0 | Founding conversation | ✅ |
| 1 | Office Hours discovery | ✅ |
| 2 | Five research streams | ✅ |
| 3 | Cross-research synthesis | ✅ Initial synthesis here |
| 4 | Research-to-evaluation guidance | ✅ [Drafted](../engineering/research-to-evals.md) |
| 5 | Customer Zero experiment decision | 🟡 Proposed |
| 6 | Office Hours decision memo | Pending |
| 7 | Founding Thesis v0.1 | Pending |
| 8 | Founders' alignment and educational principles | Pending |
| 9 | Customer Zero experiment | Pending school and family availability |
| 10 | Product requirements, architecture and evaluation suite | Informed by findings |
| 11 | Build the validated experience | Pending |

The engineering guide is saved locally and uncommitted. I haven't changed the application, existing research reports or your whiteboard work.

---

## My final challenge to us as founders

I think there's a genuinely compelling company hiding in what we've discussed.

But our first product hypothesis should be remarkably simple.

> **Can we help a child take greater ownership of one learning experience, and help a parent make one better decision about supporting them?**

If we can do that reliably, we have something worth developing.

If we discover that children welcome the experience, parents value the guidance, educators trust the evidence and families willingly pay for its continuation, we have the beginnings of a business.

And if we can progressively transfer responsibility to the learner over years, across subjects, cultures and different chapters of life, we start fulfilling our founding mission.

**Nurture human ingenuity.**

That's the connection I'd preserve between our smallest experiment and our biggest ambition.

## Exchange 10

**Founder**

let's go with A plus the fresh independent follow-up question, write up the Office Hours decision memo, save this thread, then commit and push all the new docs including the research-to-evals guide directly to main
