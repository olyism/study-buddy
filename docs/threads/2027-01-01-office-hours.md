---
title: Study Buddy Office Hours
date: "2027-01-01"
source: "codex://threads/01a2cdfd-6d3b-7602-b9f7-f77d2bb8ebc5"
parent: 2027-01-01-founding-conversation.md
status: paused
topics: [office-hours, customer-zero, learning-independence, parent-feedback, api-first]
---

# Study Buddy Office Hours

[Founding conversation](2027-01-01-founding-conversation.md) · [Homework flowchart](assets/2027-01-01-sean-learning-flow.png)

## Where to pick up

**Resume at the experiment choice.** All seven discovery questions have been explored. Compare a manual weekly briefing using existing homework, guided practice in the prototype, and a combination. Choose one together, set a date and observable continue or stop criteria, then write the Office Hours decision memo. Founding Thesis v0.1 comes next.

**Agreed direction**

- Start with timely, trustworthy parent guidance that helps busy parents know when to help and when to step back. Protect the child’s trust and independence. The long-term mission is to nurture human ingenuity.
- Treat child participation as the biggest uncertainty. Involve both children as design partners and show them how their feedback shaped changes.
- Design API-first from the outset. Internal features should work headlessly through documented interfaces that the first-party UI also uses. Preserve portability across interfaces, including AI systems. Defer external connectors and public APIs.

**Proposals** include a visual, qualitative weekly briefing with supporting evidence on demand, optional child contributions, educator involvement and a family subscription. Pricing, trials, freemium, per-job services, multilingual localisation and organisational partnerships remain hypotheses.

**Open questions** include what children will return to, whether a briefing changes parental behaviour and whether unrelated families will pay. The second household’s experience is reported indirectly. The prototype attracted interest without demonstrated repeat use. No pilot outcome or purchase has been established.

## Archive notes

This branch starts with Office Hours. The opening brief is summarised. Blockquotes in founder replies identify passages the founder commented on. Names and distinctive school, location and activity details have been generalised for family privacy. Tool output and progress updates are omitted.

## 1. Opening question

**Founder**

[Session brief, summarised] Run gstack Office Hours in Startup mode before writing the thesis. Challenge assumptions with evidence from both families, one question at a time. Leave the application and uncommitted work untouched.

**Codex**

# Study Buddy — Foundation Sprint
## Step 0 · gstack Office Hours

We're going to challenge our assumptions before writing the Founding Thesis.

I've inherited the founding conversation, [co-founder]'s flowchart, the existing prototype and our long-term ambition. We'll work through this interactively, one question at a time. Everything else in the Foundation Sprint stays pending.

### My initial assessment

We have two engineers, a working prototype, two prospective Customer Zero families and a compelling vision.

We also have two competing product hypotheses.

- **Your hypothesis:** Children need personalised experiences that foster independent learning and meaningful parental involvement.
- **[co-founder]'s hypothesis:** Parents need help managing, assessing and following up on their children's existing schoolwork.

These might eventually converge. We haven't established which problem is sufficiently painful to build a business around.

My biggest concern is that we're both capable of building a sophisticated solution before establishing whether families will consistently use it.

Let's investigate that.

---

### Q1 — The reality check

**Has Study Buddy produced one real outcome yet?**

Has anyone paid for it, or has anyone — including your daughter or [co-founder]'s son — voluntarily opened and used the prototype in the past week without being asked?

Tell me exactly what happened, even if the answer is nobody yet.

---

## 2. Demand and the two households

**Founder**

> We have two engineers

more context for you, [co-founder] is a very senior engineer plus a senior eng manager at a top tech unicorn, I am a principal level product designer with engineering background, design engineer, and had 6 months PM experience

> Parents need help managing

im thinking busy parent, kinda like us, we are time poor but with a burning desire to support our children, their futures are our life's top priority, and the support we provide is time limited, but it needs to be quiality, and we steer at the right time, we need to know where they are at so we can do the right steering, also we need to maintain good relationship with them, parents who are too close to our children can be difficult to work with them, we're not colleagues where we can maintain professional etiquette and contracts, families/parent-to-children don't work this way

> Tell me exactly what happened, even if the answer is nobody yet.

[co-founder] tried using front AI apps like ChatGPT and Gemini, my wife tried Codex to vibe code a tutoring app, they do work with them, so we're trying to build on top of that

my daughter liked the kpop aesthetics of it, [co-founder] likes conversation model/capabilities like Gemini

I haven't spoken to [co-founder]'s son directly

**Codex**

This changes my understanding of the founding team and, more importantly, the problem.

## 1. Founder–market fit

| | You | [co-founder] |
|---|---|---|
| Background | Principal product designer, design engineer, engineering background, some PM experience | Senior engineer and senior engineering manager at a leading tech unicorn |
| Potential contribution | Product discovery, experience design, prototyping, product strategy | Engineering, architecture, technical strategy, execution |
| Shared advantage | Experienced technology builders and deeply invested parents | Experienced technology builders and deeply invested parents |

That's a complementary founding team.

My concern is that you might both be **exceptionally capable solution builders who are unusually unrepresentative of your eventual customers.**

Most parents aren't going to build a tutoring app with Codex. That's an advantage in discovering solutions, but a potential source of bias when assessing demand.

We need to account for that throughout our discovery.

---

## 2. I think we're getting closer to the underlying problem

What you've just described is much more emotionally significant than homework management.

I'd capture the parent experience in your voice like this.

> My child's future is one of the most important things in my life. I want to be actively involved in their development, but I have limited time.
>
> I don't always know where they are, what they're struggling with, when to intervene or how to help.
>
> And when I do intervene, our emotional relationship can make it difficult. What begins as an attempt to help can become a source of frustration for both of us.
>
> I want the time we spend together to count. I want to guide them without damaging our relationship, and gradually help them become independent of me.

There are four distinct problems hiding inside that.

| Problem | Parent's underlying need |
|---|---|
| **Time scarcity** | Help me make the most of the time I have. |
| **Information gap** | Help me understand where my child actually is. |
| **Intervention uncertainty** | Help me know when and how to step in. |
| **Relationship friction** | Help me support my child without becoming a constant source of pressure. |

The fourth one deserves particular attention.

A parent can simultaneously be their child's biggest supporter and the person their child is least receptive to receiving feedback from.

That creates a potentially valuable role for Study Buddy.

### A third participant in the learning relationship

```text
                 Child
                /     \
               /       \
    Emotional /         \ Learning
   connection             support
             /             \
         Parent ——————— Study Buddy
                Insights
               & guidance
```

Imagine Study Buddy taking on some of the emotionally difficult, repetitive interactions.

- Reminding the child what needs doing.
- Checking whether work is complete.
- Identifying mistakes without frustration.
- Patiently explaining something for the fifth time.
- Encouraging the child to reflect.

Meanwhile, the parent has more opportunities to celebrate, encourage, listen and provide guidance.

**Our emerging hypothesis is that AI could improve the quality of human relationships by taking on some of the work that creates friction within them.**

That's a hypothesis worth investigating carefully. There's a counter-risk that monitoring and reporting could make children feel even more scrutinised. We'll need to hear their perspective too.

---

## 3. Let's separate the evidence from the assumptions

Your answer gives us some useful early signals.

| Observation | What it suggests | Evidence strength |
|---|---|---|
| [co-founder] has tried ChatGPT and Gemini | He's actively exploring solutions | Moderate |
| Your wife attempted to build a tutoring app using Codex | Someone in your household has invested effort in solving the problem | Strong signal of motivation |
| Your daughter likes the K-pop aesthetics | Personalisation may help initial engagement | Early signal |
| [co-founder] enjoys Gemini's conversational capabilities | Conversational learning appeals to him | Early signal |
| [co-founder]'s son hasn't been interviewed by you | We lack his perspective | Unknown |
| Children independently returning to Study Buddy | No evidence established yet | Unknown |
| Families willing to pay | No evidence established yet | Unknown |
| Improved learning or family relationships | No evidence established yet | Unknown |

The most interesting thing you've told me so far is actually **your wife attempting to build her own tutoring app**.

That's behaviour. She encountered something worth investing effort in solving.

I want to understand what drove her to do that.

There's also a significant competitive question emerging. You already have access to capable AI products. We need to discover what remains sufficiently frustrating after using them that a dedicated product deserves to exist.

We'll come back to that.

---

## 4. Our current discovery status

| Foundation Sprint | Status |
|---|---|
| Step 0 — Office Hours | 🟡 In progress |
| Founding Thesis v0.1 | Pending |
| Founders' alignment | Pending |
| Educational philosophy | Pending |
| Market research | Pending |
| Vision deck | Pending |
| Customer Zero PRD | Pending |
| Architecture and pilot scorecard | Pending |

## Q2 — The existing workaround

Let's zoom in on your household, specifically your wife's experience.

**Can you walk me through the actual situation that led your wife to open Codex and try building a tutoring app?**

Take me back to that day. What was happening with your daughter, what was your wife trying to accomplish, and what made her decide it was worth building something herself?

I'm particularly interested in the moment immediately before she decided to build it.

---

## 3. Existing workarounds

**Founder**

From a YC example is the emotional part, right? She doesn't want her daughter to be left behind, you know. So she wants the best. For her, I think for our scenario is, you know, daughter's transition period. She just switched school and then she landed in [a new school]. And, you know, she's also in tech, she's an engineer. That's what propelled her to build [prototype]. With my daughter, I think she's just like really just in her world, unaware of all these strife within the parents. Like basically for her, just like her with the world, she just formed the default. It just like iPad, draw on the iPad or watch some TV or just lie around doing not much. And I think that is the thing that triggers my wife a lot, which she doesn't feel like she's doing something productive. Whereas for me, I think for kids they need time, time and space to just be kids. But I agree. We can fill it with something more productive because the environment, what is the default? Isn't amazing? So that's why even though I'm thinking an app may be a thing to help, but we do need in the future just bouncing ideas. Like in the future, we would need like physical printer or even physical like cardboard things that are sustainable in the environment so that the kids could like just have these things around that would kind of take their time away from the default. The default environment is amazing, the world is peppered with like junk food and then like apps are built for monetizing, keep people, you know, kids are addicted with the gacha mechanics in these games and that kind of thing. Friends and conversation, they're all in the same environment. So we, I feel like as parents, we were fighting against a lot. And then, and therefore we want to really cut through the noise and really make something that is amazing. I think it's also like all the apps, want to build herself and me too, because all the apps out there, they're so clinical. Everything's like either vibe coded or use some sort of like really boring framework. It's not exciting. Or if they try to be exciting in the design, they look like a game. Like I feel like it's kind of disrespectful to the kids. They're more than that. Like I've seen kids who could have tutor that they actually want to learn once they go to like 14, 15, especially 15, 16, 18. They actually do want to learn. And they don't want, actually want to play games all the time. Like they were actually actually find that helpful, actually want to, you know, the school's apps are boring, so clinical, they look like Microsoft Office. Like that's not kids. So that's why I had this idea of having a bit more personalized, even give them a way to personalize it. Maybe let them, if they want to learn coding, they can like muck around with the CSS or whatever. Let kids be kids and let adults be adults and let us come together as, you know, parents and children. And then with this product to help us know where they are. And then like for the parents facing experience, I mean, yeah, it should look professional. For the kids' experience, it should look sort of similar that it's appealing to kids. It feels like it's theirs. They can shape their own world. But for parents, it's like, yes, we trust it

**Codex**

I think you've just articulated something that deserves to survive even if we completely change the product.

**You're concerned about the environment in which children grow up, and who gets to shape that environment.**

That's a much bigger idea than an AI tutoring app. But wearing my Office Hours hat, I'm going to deliberately separate the things you've told me into evidence, beliefs and opportunities.

## 1. What triggered the search for a solution

Your daughter's transition to a new, academically competitive school created uncertainty for your wife.

There's an important distinction between these two situations.

- My daughter is falling behind.
- I'm worried my daughter might be falling behind, and I don't have enough visibility to know.

We haven't established which situation you're experiencing.

That distinction could fundamentally change what we build. The first suggests an intervention product. The second suggests a product that provides visibility, confidence and guidance.

And there's a third possibility. Your daughter may be doing perfectly well academically, but your household needs a healthier rhythm around learning and leisure.

I'd keep all three hypotheses alive.

## 2. Both parents want the same outcome

There's a fascinating tension between your perspective and your wife's.

| Your wife's perspective, as described | Your perspective |
|---|---|
| I don't want her to fall behind. | I want her to have space to be a child. |
| Free time could be used more productively. | Unstructured time has intrinsic value. |
| She needs more learning opportunities. | She needs a better environment to discover them. |
| I want to give her the best possible future. | I want to give her the best possible future. |

You're aligned on the destination. You're negotiating how to get there.

A successful product might help families navigate that tension.

For example, imagine receiving a weekly report that says:

> She's independently demonstrated understanding of everything we practised this week. There's nothing that needs your intervention right now.
>
> Let her enjoy her weekend.

Would we be willing to build a commercial learning product that occasionally tells parents their child has done enough?

I think we should.

That could become a meaningful expression of our values and a reason for parents to trust us.

## 3. The default environment

This is the most distinctive part of what you've said.

Children live in an environment where many activities are immediately available and require almost no effort to begin.

| Activity | Effort to start | Immediate appeal |
|---|---|---|
| Watch television | Very low | High |
| Play a favourite game | Very low | High |
| Draw on an iPad | Very low | High |
| Complete a worksheet | Moderate | Variable |
| Learn something independently | Often high | Variable |
| Plan what to study | High | Often low |

I'd challenge one part of your framing, though.

**Drawing on an iPad might already be an extraordinary learning activity.**

Your daughter could be developing visual communication, creative confidence, observation, motor skills, composition and storytelling.

Given your own ambition to create something of artistic and cultural significance, we should be careful about equating productivity with measurable academic progress.

Perhaps an opportunity is to connect what she's naturally drawn to with what she could discover next.

Imagine she draws a K-pop character.

Study Buddy could offer her opportunities to explore:

- **Mathematics** — proportions, symmetry and perspective.
- **Science** — light, colour and human perception.
- **English** — character development and storytelling.
- **Technology** — turning her illustration into an interactive webpage.
- **Art** — visual composition, illustration techniques and art history.
- **Entrepreneurship** — designing merchandise and calculating production costs.

She could also simply enjoy drawing without being assessed.

That freedom matters.

## 4. Designing for agency

Your comment about letting children modify CSS is revealing.

You're describing a product in which children can progressively become creators of their own experiences.

There's a meaningful progression here.

| Level | Experience |
|---|---|
| 1. Personalise | Choose colours, themes and characters. |
| 2. Curate | Choose interests, activities and learning paths. |
| 3. Create | Design a character, challenge or learning environment. |
| 4. Modify | Change layouts, behaviours and eventually code. |
| 5. Teach | Create something that helps someone else learn. |

This could become one of our educational principles.

> A child should leave our product with more agency than they had when they entered it.

It also creates a different design challenge from conventional gamification.

### An emerging design philosophy

| We want to encourage | We want to avoid |
|---|---|
| Intrinsic motivation | Compulsive engagement |
| Self-expression | Prescribed identities |
| Curiosity | Artificial urgency |
| Mastery | Endless point accumulation |
| Creative ownership | Passive consumption |
| Beautiful, age-appropriate experiences | Infantilising interfaces |
| Healthy stopping points | Fear of losing progress |
| Pride in accomplishment | Anxiety about performance |

I would take your observation about respecting children's intelligence seriously when we get to our product principles.

## 5. Two audiences, two design responsibilities

I also agree with your instinct about the visual experience.

### The child's experience

*This is my world.*

- Expressive
- Personal
- Beautiful
- Adaptable
- Playful where appropriate
- Increasingly mature as they grow
- A sense of ownership

### The parent's experience

*I understand what's happening, and I know how to help.*

- Calm
- Trustworthy
- Professional
- Concise
- Evidence-based
- Actionable
- Respectful of the child's privacy and autonomy

These should feel like two expressions of the same brand.

## 6. The physical world is worth keeping in our vision

Your printer and cardboard idea is particularly relevant to your argument about defaults.

Imagine a child waking up on Saturday morning to find something interesting waiting on the kitchen table.

- A beautifully designed illustrated mystery.
- A mathematical construction challenge.
- A paper engineering project.
- A creative writing prompt.
- A family science experiment.
- A personalised activity booklet.
- A project that continues something they started digitally.

The product could eventually extend across several surfaces.

```text
               Personal learning companion
                          │
          ┌───────────────┼───────────────┐
          │               │               │
       Digital         Physical         Social
          │               │               │
       Tablet          Printables       Parents
       Web app         Activity kits    Siblings
       AI tutor        Construction     Friends
       Creative tools  Experiments      Teachers
```

I'd preserve this in the long-term vision. We could even test the underlying idea with an ordinary home printer during Customer Zero, without developing hardware.

## 7. Now, the uncomfortable part

I'm going to challenge us here.

We have just uncovered at least six potential businesses.

| Opportunity | Customer problem |
|---|---|
| AI tutoring | My child needs help understanding something. |
| Parent intelligence | I don't know how my child is progressing. |
| Homework assistance | I don't have time to manage their work. |
| Learning habits | My child doesn't initiate learning independently. |
| Creative learning platform | Existing learning experiences don't respect my child's individuality. |
| Enriched home environment | I want better alternatives to passive consumption. |

They fit beautifully under one long-term vision.

They are also six different reasons someone might purchase a product.

We haven't yet established which one creates enough pain for a parent to change their behaviour, or enough value for a child to voluntarily participate.

And there's a potentially uncomfortable founder assumption here.

**We have heard extensively from the people who want the children to learn. We have heard very little from the children themselves.**

Your daughter's enjoyment of the K-pop aesthetics is our first signal. We need to distinguish enjoying how something looks from wanting to use it to learn.

---

## Q3 — What actually happened next?

Your wife was sufficiently motivated by the situation to start building a tutoring app herself. That's our strongest behavioural evidence so far.

**Once your wife had built something, what actually happened when your daughter encountered it?**

Walk me through that experience. What did the app do, how did your daughter respond, and what happened over the following days?

I'm particularly interested in whether the learning activity continued once the novelty wore off and the adults stopped initiating it.

---

## 4. Continuity

**Founder**

> I'm worried my daughter might be falling behind, and I don't have enough visibility to know.

another context to add here is that the school system is just a system, it take a long time to find out where your child is at—NAPLAN, teacher meeting, these are months or sometimes years apart. [co-founder] wants a short succinct weekly summary. I think so too, a more frequent pulse check, and then the AI makes recommendation and personalizes the material to the child based on their ability, and we should always make the exercises one step ahead to challenge them, children should always try their 100% and get 70%, parts of the exercises build their confidence and taste victory and celebrates it, parts make them struggle but want to keep going

> Drawing on an iPad might already be an extraordinary learning activity.

Actually, I agree with this part.

> You're describing a product in which children can progressively become creators of their own experiences.

Yes, I love this. I love the part where like the children are like playing the app like for themselves, they power that building process as well. And the feedback for the build can come back to us, the founders, as like this sort of streaking this together with us as well. And I'd be delighted to find out, oh hey, X feature has been introduced because I put that. Or maybe there is like sandbox area where you can collaborate features for themselves as well

> 5. Teach

Yes, I love this framing. I think they still learn and they can, like the product teaches them, but then they can teach someone else as well. I think teaching is one of the best way to learn. I think also for parents as well. It's like every weekly report. And sometimes in the financial point we should pepper education of pedagogy to the parent as well. And that pedagogy may be shaped by our opinion, which I think I have one, [co-founder] has one, but something will gradually shape together ongoing

> We have heard extensively from the people who want the children to learn. We have heard very little from the children themselves.

Nice pickup. I agree with the all kind of different vision if what's finding out what to build first. Yes, from the children perspective as well, we need definitely to make a note to get more from children's voice

> Once your wife had built something, what actually happened when your daughter encountered it?

Yeah, so she used it. She liked the aesthetic of it. And I think that's pretty much it. And that's also like pretty much like what I have built, well so far. And this next.js app. And there's no continuity. So, so what next? Use it once and that's it. And then everyone just go back to their daily activities. One thing I note myself is if I want to put this design in is the hook. Like I'm writing a novel, as you know. And then the way I've designed the narrative of the content is that there's always a hook at the end that makes someone keep going. That's what games do. Like they work, there's progress. You know, they might be farming, might be trying to like gain experience grinding whatnot. Life is sometimes kind of like that. Something that makes you want to keep going. And for more mature students, it's around like, hey, I've got like I have a dream. I want to become something, someone. I think for younger children it's about exploration. So they broaden their horizons. And once they do find it, they just drive it. Some children might just find it early. Some will find multiple. Some might still be finding their time for it. That's my assumption. I don't have any pedagogy academic studies to back it up. But from my experience with different pedagogy, traditional, my own philosophy, standard education, the things is only that observe is like every human being has a soul searching time, right? But coming back to your question, like yeah she enjoyed it. She played for a bit. And just go back to her everyday. We just need to get that continuity going. That might be the user flow and the golden path that we need to eval

**Codex**

I think we've just found the most important piece of evidence in our Office Hours session so far.

**Your household has independently built two tutoring experiences. Your daughter enjoyed them, and neither became part of her life.**

That's an unusually useful early discovery.

You've demonstrated that you can create an appealing first experience. You haven't demonstrated that you can create a continuing relationship with learning.

And I'd challenge us to resist immediately concluding that the missing ingredient is a better hook. That's a plausible hypothesis, but there are several competing explanations.

| Hypothesis | What might actually be happening |
|---|---|
| Lack of continuity | There's nothing meaningful waiting for her tomorrow. |
| Lack of ownership | She's participating in something her parents created for her. |
| Lack of purpose | She doesn't understand why this activity matters to her. |
| Lack of habit | There's no established time or environmental cue to return. |
| Lack of challenge | The experience isn't intellectually stimulating enough. |
| Lack of demand | She simply doesn't want additional academic work. |
| Lack of agency | She would rather decide what to explore herself. |

Each of these leads to a different product.

We need to discover which one we're dealing with.

---

# 1. The golden path might span multiple days

Your analogy with writing a novel is particularly useful.

A good chapter delivers something satisfying today while creating a reason to return tomorrow.

Our existing prototype largely has this structure:

```text
Start → Answer → Feedback → Results → End
```

What you're describing is closer to this:

```text
                 Discover something
                         ↓
                 Choose a direction
                         ↓
                  Attempt a challenge
                         ↓
                 Experience progress
                         ↓
                Reflect and celebrate
                         ↓
                Discover what's next
                         ↓
                 Leave with curiosity
                         ↓
                  Return voluntarily
                         │
                         └─────────────── ↻
```

The most interesting design challenge might be the space between sessions.

What happens in the 23 hours and 45 minutes when the child isn't using Study Buddy?

### Consider three different endings

Imagine your daughter has just finished a percentages lesson.

**Ending A — Conventional education**

> Well done! You scored 7/10.
>
> Next lesson: Percentage increases.

**Ending B — Extrinsic motivation**

> You earned 150 XP!
>
> Come back tomorrow to maintain your streak and unlock a reward.

**Ending C — Narrative curiosity**

> Your concert sold 80% of its tickets. The promoter has just offered you a bigger venue.
>
> It'll cost more, but you could reach twice as many fans.
>
> Tomorrow, you'll decide whether it's worth the risk.

**Ending D — Creative ownership**

> You've designed your first concert. What would you like to work on next?
>
> 🎨 Design the stage
> 🎤 Plan another performance
> 💰 Work out how much the tour could earn
> ✨ Create something of your own

My hypothesis is that C and D fit our philosophy especially well.

But we should test that. It's entirely possible that a child simply wants to finish their maths, feel competent and go outside.

We should consider that a successful outcome too.

---

# 2. The parent experience has its own continuity problem

Your additional context about the school feedback cycle is important.

The problem is partly the **latency of feedback**.

By the time parents receive a formal indication that their child is struggling, the child may already have spent considerable time developing habits or misunderstandings.

You're proposing a much shorter feedback cycle.

| Frequency | Child experience | Parent experience |
|---|---|---|
| Every question | Understand and correct mistakes | No involvement required |
| Every session | Recognise progress and choose what's next | Usually no involvement required |
| Weekly | Reflect on learning | Receive a concise briefing |
| Monthly | Recognise longer-term growth | Understand patterns and adjust support |
| Each school term | Revisit goals | Compare with school feedback |

I would be careful about the promise we make here. Ten minutes of voluntary maths practice cannot reliably establish how a child is performing across their entire school curriculum.

We can provide trustworthy visibility into what we've actually observed, explain the limits of that evidence and gradually improve coverage.

### An example of the weekly pulse

> **This week · 3 sessions · 32 minutes**
>
> 🟢 **Celebrate**
>
> She independently solved a problem she needed help with last week.
>
> 🟡 **Keep an eye on**
>
> She understands percentage discounts but occasionally confuses the original and discounted prices.
>
> 💬 **Try together**
>
> Ask her to teach you how to calculate the original price of something on sale.
>
> 🌱 **For you as a parent**
>
> When your child explains a solution, try allowing a few seconds of silence before offering help. Give them room to find their own words.
>
> **Next week**
>
> We'll revisit this independently before increasing the difficulty.
>
> **No additional exercises needed from you.**

That's potentially an entire product proposition in itself.

**Know when to help, how to help, and when to leave them to it.**

---

# 3. Your 70% philosophy

I want to capture what you're saying about effort and difficulty, with one qualification.

> Give children challenges that require their full engagement, offer enough success to build confidence, and leave enough difficulty to stimulate growth.

I strongly support exploring that principle.

I'd treat 70% as an experimental starting hypothesis rather than a universal educational rule.

Different learning activities have different purposes.

| Learning activity | Proposed difficulty philosophy |
|---|---|
| Introducing something unfamiliar | Generous guidance and accessible examples |
| Building fluency | Frequent success |
| Practising developing skills | A mixture of confidence and productive struggle |
| Exploring the next level | More uncertainty and experimentation |
| Verifying mastery | Independent success with minimal assistance |
| Creative exploration | No predetermined correct score |

For an early experiment, we could try a session containing:

- **30% confidence-building questions** — things the child has demonstrated they can do.
- **50% developing questions** — the skills they're currently acquiring.
- **20% stretch questions** — something just beyond their demonstrated ability.

These proportions are our proposed design experiment, not academically validated targets.

One thing I'd particularly want to avoid is an adaptive system that keeps making questions harder whenever a child succeeds, so they never get to experience becoming genuinely competent.

Children deserve to notice that something which was once difficult has become easy.

---

# 4. Protecting childhood and creativity

I'm glad we're aligned on drawing.

I'd preserve this as a candidate founding principle.

> **We respect a child's right to play, rest, create and explore without requiring every moment to produce a measurable educational outcome.**

This principle will have real consequences for our business.

It might influence whether we introduce streaks, notifications, engagement targets, competitive leaderboards and even how we evaluate product success.

Imagine these two metrics competing with each other:

- Average minutes spent in Study Buddy.
- Increasing ability to learn independently without Study Buddy.

Which would we optimise for?

I'd propose the second as our long-term direction.

---

# 5. Children as co-creators

This might be one of the ideas we can actually practise from day one.

You're a principal product designer. [co-founder] is an engineering leader. Your children have an unusual opportunity to experience how real software gets created.

What if our first two children were also our first two **child design partners**?

Imagine your daughter says:

> I wish I could draw my own Buddy.

A week later, she opens the app.

> **You helped make this!**
>
> Remember when you told us you wanted to draw your own Buddy? You can now try it.

She experiences something quite profound. She discovers that the digital world around her is constructed by people and that she can influence how it works.

### A potential progression

```text
Use the product
       ↓
Personalise the product
       ↓
Suggest improvements
       ↓
See contributions come to life
       ↓
Create within a sandbox
       ↓
Build new experiences
       ↓
Help others learn
```

In the future, we might have something like Study Buddy Studio, where children can create quizzes, visual themes, interactive experiments, learning adventures and eventually small programs.

I'd keep the early version private and family-controlled. Any community sharing would introduce additional considerations around child safety, moderation, consent and attribution.

For Customer Zero, all we need is a way to listen, implement something and close the feedback loop.

---

# 6. Parents are learners too

This is a significant expansion of our educational philosophy.

We have been discussing parents as recipients of information. You're suggesting that parents themselves should gradually develop their ability to support learning.

That gives us three learning journeys.

| Learner | What they're learning |
|---|---|
| Child | Subject knowledge, curiosity, independence and metacognition |
| Parent | How to support, listen, encourage and recognise when to intervene |
| Study Buddy team | How children learn, how families interact and which interventions actually help |

And teaching could connect all three.

### The teach-back experience

Imagine an occasional weekly activity.

> **You're the teacher today.**
>
> This week, you learnt how to calculate a discount.
>
> Can you teach someone at home how to do it?

The parent receives a corresponding suggestion.

> **Let them lead.**
>
> Ask them to show you an example. If they get stuck, ask what they already know before offering an explanation.
>
> It's okay if their explanation isn't perfect.

This could be a wonderful way to create meaningful time together while giving the child a sense of competence and authority.

I'd also like us to gradually develop our own documented educational philosophy, distinguishing between:

- Principles supported by educational research.
- Our values as founders and parents.
- Hypotheses we're actively testing.
- Things we've observed in real families.

We should be transparent about which is which.

---

# 7. The missing voice

I'm recording this as a core discovery requirement for Customer Zero.

**Both children need a voice in deciding what we're building.**

I'd suggest we eventually conduct three types of discovery with each family.

| Method | What we're trying to understand |
|---|---|
| Parent interview | What creates stress, uncertainty and workload? |
| Child conversation | What matters to them, what frustrates them and what they want to explore |
| Unassisted observation | What they actually do when nobody is directing them |

I'd also like us to give the children permission to disagree with the premise of the product.

They should be able to say that they don't want it, that something feels like disguised homework, or that they'd prefer to spend their time differently.

That might be the most valuable feedback we receive.

---

# 8. Where our Office Hours diagnosis currently stands

I see two connected assumptions emerging.

### Child hypothesis

> If we give children a beautiful, personally meaningful learning experience with appropriate challenge, creative ownership and continuity, they will increasingly choose to learn independently.

### Parent hypothesis

> If we give busy, highly invested parents a trustworthy weekly understanding of their child's progress and actionable guidance, they will spend less time managing learning and more time connecting with their child.

### The business depends on both

```text
Child voluntarily participates
             ↓
Meaningful learning evidence accumulates
             ↓
Parent receives useful insights
             ↓
Parent provides better support
             ↓
Child experiences greater confidence
             ↓
Child continues learning
             ↺
```

There is a very obvious failure point.

**If the child doesn't return, the parent has nothing meaningful to receive.**

That's why, at this stage, I consider voluntary continuity our riskiest product assumption.

However, [co-founder]'s homework-first approach may have a structural advantage here. Existing homework already gives children a reason to return. We wouldn't have to manufacture that reason ourselves.

That's something we need to investigate before committing to the narrative learning approach.

---

# Q4 — The behaviour we want to understand

I'd like to temporarily forget about Study Buddy, education apps, and even schoolwork.

You mentioned that your daughter draws on her iPad. You've also mentioned K-pop.

**What is something your daughter has voluntarily returned to, repeatedly, over several weeks or months, that has involved real effort, frustration, practice and improvement, without you or your wife having to push her?**

It could be drawing, learning a dance, mastering a game, creating something, collecting information about an artist, or something completely different.

Take me through a specific example you've witnessed.

I want to understand what already motivates her to learn before we try to design motivation into her life.

---

## 5. Discovery checkpoint

**Founder**

> My hypothesis is that C and D fit our philosophy especially well.

Yes, agree, combination C and D.

> The problem is partly the latency of feedback.

Yes, this latency of feedback. We've got it, nailed it. That's the right language for us engineering folks

> I would be careful about the promise we make here. Ten minutes of voluntary maths practice cannot reliably establish how a child is performing across their entire school curriculum.

I agree. So I think it does take time to collect data to gradually form that confidence. So we just collect more and more signals, more signals and that can give like my parents like, I think maybe like a qualitative feedback kind of like a tutor. A parent we're having a talk with about a tutor without the child involved and what that conversation would be like, what would be a trustworthy proficient tutor oral feedback about that? And then we can provide quantitative like as progressive disclosure for parents who are more methodical and analytical. They can dig into that. Make available for download if they want to as well. Make it they have control over the data. They can ask for that to be deleted as well. Maybe they can keep a copy like store it on hard drive or their own provision like cloud instance, whatever. But I think like qualitative first. TLDR, qualitative analysis and then quantitative

> I'd treat 70% as an experimental starting hypothesis rather than a universal educational rule.

Yep, sounds good.

> For an early experiment, we could try a session containing:
>
> 30% confidence-building questions — things the child has demonstrated they can do.
> 50% developing questions — the skills they're currently acquiring.
> 20% stretch questions — something just beyond their demonstrated ability.

Agree, that's dubious.

> I'd propose the second as our long-term direction.

Yep, I agree. I guess selfishly, and you know what's whenever study buddy, I guess for more long-term stuff, maybe we kind of stem into different creativity zones. So like parents still find value in it. I would just keep that as a side note to explore later. I do want to protect child's creativity. I think excellence is not just a pure academics, but academics is unfortunate for the way our world system is set up, is a metric of success in many regards. We can't forget about that fun functional requirement. But my opinion is that for the future, people can strive in all fields. And that is creativity, especially in this time in the world with AI being able to take on, be able to outsource our intelligence. It's important to think about like how we can foster and find a place for human ingenuity. But that's for later to sort of flesh out good discussions with more product discovery

> This might be one of the ideas we can actually practise from day one.

Yes, agreed, let's, let's do this.

> For Customer Zero, all we need is a way to listen, implement something and close the feedback loop.

Nice, that's awesome. So I think this is where it's more like very manual, like a concierge MVP. So without control, we just like get the ideas, ask what they like, and then build that, shape that with them. So that's a very manual done by us, writing PRs and stuff. In the future, yeah, any children can shape that with the parents, maybe as well

> Both children need a voice in deciding what we're building.

Hundred percent agree with this, so need to, we need to investigate this. Agree

Here's some of feedback. Hey, just a quick pause here before we proceed from Q4. How many questions do you think we need answered before we can start the foundation sprint?

**Codex**

I'd suggest **four more questions, including Q4**, before we start writing the Founding Thesis. We're already well into our discovery.

## Office Hours progress

| Question | Focus | Status |
|---|---|---|
| Q1 | Evidence of demand | ✅ |
| Q2 | Existing workarounds and parental motivation | ✅ |
| Q3 | Actual behaviour and retention | ✅ |
| Q4 | What intrinsically motivates your daughter? | 🟡 Next |
| Q5 | [co-founder]'s experience and the differences between our households | Pending |
| Q6 | The smallest solution worth paying for | Pending |
| Q7 | Our long-term conviction and what remains valuable as AI advances | Pending |

Then I'll synthesise our findings into an **Office Hours decision memo** covering:

- What we know.
- What we believe.
- What we still need to discover.
- Our riskiest assumptions.
- The smallest experiments to validate them.
- What would cause us to reconsider our direction.

We can then begin the Foundation Sprint with evidence and clearly identified unknowns. We don't need to resolve every uncertainty upfront.

## Feedback captured so far

I'm carrying these forward into our synthesis.

| Emerging principle | Direction |
|---|---|
|  Continuity | Combine narrative curiosity with creative ownership. |
|  Feedback latency | Shorten the time between learning, understanding progress and appropriate intervention. |
|  Parent reporting | Qualitative, tutor-like feedback first. Progressive disclosure of quantitative evidence, with family-controlled export and deletion. |
|  Adaptive difficulty | Treat 70% success as an experimental hypothesis. |
|  Question composition | Leave the exact proportions open for research and experimentation. |
|  Human ingenuity | Support academic achievement while protecting creativity, independent thinking and exploration in the age of AI. Explore creative experiences later. |
|  Child design partners | Involve both children from day one. |
|  Concierge MVP | Manually collect ideas, implement changes ourselves and show the children how they influenced the product. |
|  Child discovery | Treat children's perspectives as essential primary research. |

## One distinction I'd make

We have enough context to develop a **Founding Thesis v0.1** soon. We don't yet have enough evidence to confidently determine our product-market fit strategy.

That's completely reasonable at this stage.

I'd also like to give [co-founder] the opportunity to independently answer a similar set of questions later, so we don't accidentally anchor his thinking to yours.

**Four more questions, then synthesis, then the Founding Thesis.**

Let's pause here as requested. We can resume at Q4 whenever you're ready.

---

## 6. Motivation

**Founder**

ok, let's pick up where we left off with Q4

But she does go back to iPad for drawing, even though like frustration is like she keeps thinking that drawing is not good enough. I think it's like the artist eye kind of problem. I can, you know, reason that. You can see all the mistakes in your own stuff. But other people say, think, wow, that looks amazing.  is another one. When she practiced [instrument], I remember there's one period where she keep going back and practice. We had a really good tutor. And then she was, you know, she's kind and very nice lady. She's very stern when it comes to pushing our daughter's [instrument] practice. And there was a performance coming. So that deadline became that motivation. We didn't have to push her at all. I'm not sure about .  I think I'll ask later to see what it is that he does that doesn't lead to parents pushing them to do it themselves

**Codex**

These are two remarkably different examples of sustained motivation. I want to examine both because they challenge one of our earlier assumptions.

## Q4 — What already motivates her?

### 🎨 Drawing — Self-directed mastery

Your daughter:

- Chooses to draw without prompting.
- Recognises imperfections in her own work.
- Experiences frustration.
- Returns despite that frustration.
- Has her own internal standard of excellence.

There's something important about the frustration here. She's willing to tolerate it because **she cares about the outcome**.

She has a vision of what she wants to create, and there's a gap between that vision and her current ability. That gap may be part of what motivates her to improve.

She doesn't necessarily need someone to manufacture a challenge for her.

### 🪕 [instrument] — Purpose, guidance and commitment

Here we have a different combination.

- A trusted and caring tutor.
- High expectations.
- A clear standard of excellence.
- An upcoming performance.
- A meaningful deadline.
- An opportunity to demonstrate mastery.

And crucially, you didn't have to push her.

Someone else provided structure, and she took responsibility for preparing.

## Two different paths to independence

| | Drawing | [instrument] |
|---|---|---|
| Motivation | Self-directed | Purpose and commitment |
| Goal | Create something she's proud of | Prepare for a performance |
| Standard | Internally determined | Shared with a tutor |
| Feedback | Self-evaluation | Expert guidance |
| Deadline | Open-ended | Concrete |
| Parental involvement | Minimal | Minimal prompting |
| Ownership | High | Potentially high |
| Willingness to struggle | Observed | Observed |

We don't yet know exactly what motivated her during the [instrument] period. The performance, relationship with her tutor, enjoyment of music and desire to succeed may all have contributed.

But we have something much more useful than a hypothetical engagement strategy.

We have two real examples of behaviour we want to understand.

---

## 1. I'm revising an earlier assumption

Previously, I suggested that voluntary continuity might be our riskiest assumption.

I still think continuity matters, but I'd refine what we mean by independence.

**Independent learning doesn't necessarily mean learning without external structure.**

Your daughter's [instrument] experience suggests that a child can be supported by a structured environment, a demanding teacher and an external commitment while taking ownership of the actual work.

We might distinguish between four stages.

| Stage | Behaviour |
|---|---|
| Parent-directed | A parent repeatedly initiates and supervises practice. |
| Supported | The child participates with guidance and encouragement. |
| Self-managed | The child takes responsibility within an established structure. |
| Self-directed | The child independently chooses what to pursue and how to pursue it. |

These are working definitions for our discovery, rather than a formal developmental framework.

A child might be self-directed in art, self-managed in music and parent-directed in mathematics.

Perhaps our product should help them progressively develop independence in each domain.

---

## 2. The tutor is particularly interesting

You described her as:

> Kind and very nice, but very stern when it comes to pushing our daughter's [instrument] practice.

I'd preserve this description for when we design Study Buddy's personality.

### Warmth with high expectations

Imagine a learning companion capable of being:

- Patient without being passive.
- Encouraging without offering empty praise.
- Demanding without being intimidating.
- Honest without being discouraging.
- Supportive without taking over.

For example, when a child submits an incorrect answer for the third time:

**An overly agreeable AI**

> Amazing effort! You're doing so well! Let's try another one!

**A transactional education app**

> Incorrect. The correct answer is 60.

**Our potential teaching philosophy**

> You've worked out the percentage correctly. Let's slow down on the last step. What does the $48 represent? I think you can work this out.

The relationship with a real tutor also involves human qualities that AI may never fully reproduce. We should investigate which aspects can genuinely be supported through software.

---

## 3. What is the equivalent of a performance in mathematics?

This might be worth exploring later.

A [instrument] performance gives practice a destination. Many academic exercises feel disconnected from any meaningful destination beyond the next assessment.

Perhaps we can create opportunities for children to demonstrate what they've learnt.

| Learning area | Possible culmination |
|---|---|
| Mathematics | Plan and present a concert budget. |
| English | Publish a short illustrated story. |
| Science | Demonstrate an experiment to the family. |
| Geography | Design and explain a travel itinerary. |
| Coding | Build a small interactive experience. |
| Visual arts | Curate a personal digital exhibition. |
| Financial literacy | Plan a family outing within a budget. |

This connects several ideas we've discussed.

```text
Choose something meaningful
            ↓
Discover what you need to learn
            ↓
Practise with guidance
            ↓
Struggle and improve
            ↓
Create something
            ↓
Demonstrate or share it
            ↓
Reflect and choose what's next
```

It also provides a natural opportunity for parents to participate.

Imagine being invited by your daughter to see something she's accomplished, instead of having to ask whether she's finished her homework.

That's a very different family interaction.

## 4. A question to save for your daughter

When you get an opportunity, I'd love us to ask her something like:

> Remember when you were practising [instrument] for that performance and you kept going back to practise by yourself? What made you want to do that?

I'd avoid suggesting possible answers beforehand. Her explanation might surprise us.

And let's preserve the equivalent question for [co-founder]'s son.

---

## Office Hours progress

| Question | Status |
|---|---|
| Q1 — Evidence of demand | ✅ Explored |
| Q2 — Existing workarounds | ✅ Explored |
| Q3 — Actual behaviour and retention | ✅ Explored |
| Q4 — Existing motivation | ✅ Explored in your household |
| Q5 — [co-founder]'s household | 🟡 Next |
| Q6 — Smallest valuable solution | Pending |
| Q7 — Long-term conviction | Pending |

We have three questions remaining before synthesis.

# Q5 — [co-founder]'s household

Let's return to [co-founder]'s original flowchart.

Looking at it again, he's put considerable thought into a very particular sequence.

Paper assignments, handwriting recognition, incomplete work, digital resubmission, AI assessment, guided correction, verification and weekly reporting.

That's a remarkably detailed workflow for someone describing an abstract idea. I suspect there's a repeated personal experience behind it.

**What does [co-founder] currently have to do, week after week, to support his son's learning that he wishes he didn't have to do himself?**

I'm interested in his actual routine today, including whatever he's already doing with ChatGPT or Gemini.

If you don't know some of the details yet, that's fine. We'll explicitly capture those as research questions for [co-founder] rather than filling in the gaps ourselves.

---

## 7. Household differences

**Founder**

> Stage	Behaviour
> Parent-directed	A parent repeatedly initiates and supervises practice.
> Supported	The child participates with guidance and encouragement.
> Self-managed	The child takes responsibility within an established structure.
> Self-directed	The child independently chooses what to pursue and how to pursue it.

Love this, love this progression. I think this is probably the, the secret sauce, like when they become self-directed and self-directed towards a positive, means that's sort of like the behavior you see not just in children but in adults as well, successful adults

> The relationship with a real tutor also involves human qualities that AI may never fully reproduce. We should investigate which aspects can genuinely be supported through software.

I love the way that content design is going. One thing we probably look at is a bit of a huge idea. It's actually still a human involvement here. Maybe like a job board for different curated tutors, human tutors. I don't know. We just need to have the human element here somehow. Something to think about later because everything is so digital right now, so right now, like I don't want to be talking to an AI all the time, right? So that also a community feel, future ideas

Also another hypothesis is that a lot of people think that sort of a subscription model. Through just starting, maybe there's like a very high-price model where it's very curated. It's human one-on-one. We kind of outsource it to—not outsource it—partner with, like, credible tutors that we align with. Maybe this is small, but the price is very high. So it has a sort of fat tail effect, and later on, like expanding into, like, more sort of long tail, more standard teachers purchase the cheaper, lightweight plan that anyone can, like, afford, like the price of a family meal, like a month, and then get all that covered. But then there needs to be, like, a directory of real humans, like the tutors that my daughter has been working with. These are amazing humans with a brain and center.

> What does [co-founder] currently have to do, week after week, to support his son's learning that he wishes he didn't have to do himself?

Like, he has to check on his work. Like he finalizes sometimes his, his like kind of cheats in a way where, which I think is quite smart. Like say different writing exercises. He will like template based on this one and then get good marks on that. So that's quite interesting. Like, like he's a little hacker intent, a little play there. And that annoys [co-founder] a bit though. The other thing is that he needs to spend a lot of time, I think like teaching. He wants to get him to teach to a point where he can self-direct. That's what [co-founder]'s hypothesis and sort of his motivation is, is get to a point where he can direct himself. So then he can be a bit more hands-off. I think that's his reasoning and maybe it shows in his flowchart as well. I think like also [co-founder]'s quite different to me where he would like just tell sort of command his son what to do. For me, I think I'm way too relaxed and like I just like, eh, like my daughter's there, she's fine. I just throw money at the problem, send her to a private tutors and then so I think I'm a bit too sloppy there. So yeah, we're kind of two, we want the same thing. Well, our starting point is quite different. We also have the same pain points. I think he just wishes he can have like a me too succinct report weekly at 10 minutes and I can get to know what level is that and where do I need to steer more? Where to put my efforts in? And I think for me it's like confidence that that's sort of the right position based on signal the product has collected. And then otherwise we have to collect that signal right now. For me, my pain point is like my daughter doesn't want to share. She feels, you know, like nervous, like unsafe when I ask to look at her work. She'll say, oh, I'll get the tutor to assess it, that kind of thing. I think [co-founder] would have like just spend a lot of time effort to get microscopic data on his son's work

**Codex**

I think Q5 has given us our strongest convergence between the two households so far.

You and [co-founder] have different parenting styles, different relationships with your children around learning, and different ways of spending your resources.

Yet you're both asking for remarkably similar outcomes.

Let's unpack this carefully.

---

## 1. Our two Customer Zero families

Based on your account, here's how I'd currently characterise the two households. We'll need [co-founder] to independently validate his side.

| | Your household | [co-founder]'s household |
|---|---|---|
| Parenting approach | More autonomy-oriented | More directive and structured |
| Current solution | Engage private tutors | Personally supervise and teach |
| Resource invested | Money | Time and attention |
| Primary friction | Difficulty accessing learning information | Effort required to collect and interpret learning information |
| Child's response | Reluctance to share work with parents | Finding efficient ways to satisfy assessment criteria |
| Parent's uncertainty | Am I supporting her appropriately? | Does he actually understand what he's doing? |
| Desired involvement | Know when to step in | Gradually step back |
| Desired outcome | Independent learner | Independent learner |
| Desired feedback | Trustworthy weekly summary | Succinct weekly summary |

I wouldn't characterise your approach as sloppy. Nor would I automatically characterise [co-founder]'s as overly controlling. We don't yet have evidence that either approach produces better outcomes.

What interests me is that you're approaching the same problem from opposite directions.

```text
        YOUR HOUSEHOLD                SECOND HOUSEHOLD

        Limited visibility            Intensive supervision
                │                              │
        Outsource teaching            Personally teach
                │                              │
        Difficulty accessing          High cost of collecting
        learning signals              learning signals
                │                              │
                └──────────────┬───────────────┘
                               │
                   Trustworthy understanding
                   of the child's learning
                               │
                    Appropriate intervention
                               │
                      Greater independence
                               │
                  Better family relationships
```

**One family wants to become more appropriately involved. The other wants to become less operationally involved.**

Both want to know where their involvement would make the greatest difference.

That's a promising common problem to investigate.

---

## 2. Your daughter has revealed a critical product constraint

You said something that I don't want us to lose in this conversation.

> She feels nervous, like unsafe when I ask to look at her work. She'll say, oh, I'll get the tutor to assess it.

This might be one of the most important pieces of customer research we've collected so far.

Your daughter appears more comfortable having a third party assess her work. We don't yet know exactly why. It could be embarrassment, fear of disappointing you, a desire for independence, a preference for expert feedback, or something else entirely.

We should ask her.

But it exposes a fundamental tension within our product.

### The parent wants visibility. The child may want privacy.

If we design primarily for parental visibility, we could accidentally recreate the very problem we're trying to solve.

Imagine these two experiences.

**Experience A**

> Your daughter made seven mistakes this week. Here are all her answers, working notes, abandoned attempts and conversations with her AI tutor.

**Experience B**

> She's developing confidence with percentages. She can independently calculate discounts and is still practising how to work backwards from a sale price.
>
> She corrected two mistakes independently this week.
>
> There's no need to intervene right now. If you'd like to participate, ask whether she'd like to show you something she's learnt.

I would favour exploring Experience B as our default.

### A candidate product principle

> **Give parents insight without making children feel watched.**

That has implications for how we design almost everything.

| Information | Proposed default to explore |
|---|---|
| Learning progress | Shared with parents |
| Demonstrated strengths | Shared and celebrated |
| Persistent difficulties | Shared with context |
| Recommended parental support | Shared |
| Every incorrect attempt | Summarised |
| Individual working drafts | Child-controlled sharing where appropriate |
| Creative experiments | Child-controlled sharing where appropriate |
| AI tutoring conversations | Transparent, age-appropriate supervision arrangements |
| Safety concerns | Clear, appropriate safeguarding pathways |

Children should understand what information their parents receive. We should work through age-appropriate supervision, safeguarding and privacy requirements before finalising those boundaries.

There could even be a moment at the end of each week when the child contributes to the parent report.

> **Anything you'd like your parents to know this week?**
>
> - Something I'm proud of.
> - Something I'd like help with.
> - Something I'd like to show them.
> - Something I'd like to try next.

That gives the child a voice in the family learning relationship.

---

## 3. [co-founder]'s little hacker is telling us something too

I love the observation about his son finding a writing template that reliably earns good marks.

I'd be careful about calling it cheating without understanding the assignment. Recognising patterns, developing reusable structures and finding efficient strategies can be valuable intellectual capabilities.

But it exposes an assessment problem.

**A successful submission doesn't necessarily demonstrate transferable understanding.**

Consider a child who has memorised a highly effective persuasive writing structure.

| Assessment | What we might discover |
|---|---|
| Write another persuasive essay using the same format | Can reproduce a familiar structure. |
| Explain why the structure works | Understands the reasoning behind it. |
| Persuade a different audience | Can adapt the structure. |
| Critique a poorly structured argument | Can recognise its principles elsewhere. |
| Create an alternative structure | Can apply understanding creatively. |
| Teach another child how to persuade | Can articulate knowledge for someone else. |

This connects directly with [co-founder]'s original flowchart.

He included guided correction, reflection, a similar verification question and a delayed check.

I'd extend that thinking to include **transfer**.

```text
Can complete the task
         ↓
Can explain the reasoning
         ↓
Can repeat it independently
         ↓
Can remember it later
         ↓
Can apply it in an unfamiliar context
         ↓
Can create or teach using it
```

We shouldn't punish a child for being resourceful. We should be curious about what they've actually mastered.

A future parent briefing might say:

> He's developed an effective structure for persuasive writing and uses it consistently.
>
> We haven't yet established how confidently he can adapt it to different audiences. Next week, we'll invite him to write for a younger reader.

That gives [co-founder] useful information without making a moral judgement about his son.

---

## 4. Independence might be our defining educational ambition

I want to elevate our earlier progression from an interesting observation to a **candidate core educational framework**.

### The learning independence continuum

| | Parent-directed | Supported | Self-managed | Self-directed |
|---|---|---|---|---|
| **Who initiates?** | Parent | Parent or companion | Child within a routine | Child |
| **Who sets the goal?** | Parent | Shared | Shared or established | Child |
| **Who plans the work?** | Parent | Guided together | Child with available structure | Child |
| **Who identifies difficulties?** | Parent or tutor | Guided discovery | Child increasingly recognises them | Child |
| **Who seeks help?** | Parent arranges it | Child accepts guidance | Child requests assistance | Child identifies resources |
| **Who evaluates progress?** | Parent or tutor | Shared reflection | Child with feedback | Child with external calibration |

This could eventually become one of the more distinctive aspects of Study Buddy.

Most of our discussion so far has focused on modelling subject knowledge. We could also investigate modelling the development of learning independence.

### Two dimensions of progress

```text
                       Learning independence
                                ↑
                                │
        Curious beginner        │       Independent expert
                                │
        Explores freely         │       Sets goals
        Needs subject support   │       Evaluates progress
                                │       Seeks challenges
                                │
    ────────────────────────────┼──────────────────────────→
                                │                  Subject mastery
        Supported beginner      │       Capable but dependent
                                │
        Needs structure         │       Performs well when
        Needs instruction       │       directed by someone
                                │
```

A child might be highly capable academically while remaining dependent on adults to organise every aspect of learning.

Another might be academically inexperienced but extraordinarily curious and self-directed.

Both deserve different kinds of support.

We should avoid turning independence into another reductive score. We'd need observable behaviours, context, and respect for differences in age, circumstances and support needs.

And importantly, seeking help can be evidence of independence.

### Our potential long-term success measure

> Over time, does the learner become increasingly capable of identifying what they want to achieve, determining what they need to learn, finding appropriate support and evaluating their own progress?

I agree with your observation that this extends well into adulthood.

It's one of the strongest connections we've established between our immediate family problem and our much larger ambition for humanity.

---

## 5. The human tutor opportunity deserves serious consideration

I originally assumed our likely starting business model would be a low-cost family subscription.

Your suggestion has made me reconsider whether that should be our first commercial experiment.

There are at least three plausible models worth comparing.

### Model A — Self-service software

Families subscribe to Study Buddy and receive personalised exercises, AI coaching, learning insights and weekly reports.

### Model B — A curated human learning service

Families have a relationship with a trusted human educator who uses Study Buddy to understand the child, prescribe activities, review progress and guide the family.

### Model C — A platform connecting families and educators

Families can discover vetted tutors, engage specialists, and maintain learning continuity across independent practice and human instruction.

| | Self-service | Curated service | Tutor platform |
|---|---|---|---|
| Illustrative monthly price | A$25–49 | A$300–800+ | Subscription and/or transaction fees |
| Human involvement | Primarily family | Dedicated educator | Selected educators |
| Operational complexity | Lower | Higher | Very high |
| Potential for early customer learning | Moderate | High | Moderate |
| Initial trust mechanism | Product and reputation | Human relationship | Vetting and reputation |
| Scalability challenge | Acquisition and retention | Educator capacity and margins | Marketplace supply and demand |

These prices are hypotheses for discussion, without market validation.

What attracts me to the curated model is the opportunity to discover what excellent educational support actually involves.

For example, imagine a human tutor who:

- Gets to know the child.
- Establishes meaningful learning goals.
- Selects appropriate exercises.
- Uses AI to help prepare and review material.
- Meets the child periodically.
- Reviews difficult or ambiguous assessments.
- Provides a thoughtful weekly parent briefing.
- Gradually helps the child become more independent.

We could observe which parts require human judgement, which parts benefit from automation and which parts families genuinely value.

### A possible expansion strategy

```text
          High-touch, curated family service
                         │
             Learn from excellent tutors
                         │
          Identify repeatable teaching practices
                         │
            Build supporting software and AI
                         │
             ┌───────────┴───────────┐
             │                       │
       Premium human-led       Accessible family
           experience             subscription
             │                       │
             └───────────┬───────────┘
                         │
             Broader educator ecosystem
```

There's a real risk here, too. Families might pay for an excellent human tutor and place little value on the software itself. Premium service demand wouldn't automatically establish demand for a self-service product.

We'd need to test those propositions independently.

I would keep the tutor directory and broader community as longer-term opportunities. A marketplace introduces considerable complexity, including educator quality, safeguarding, trust and the challenge of attracting both families and tutors.

For Customer Zero, we could learn a great deal simply by involving one trusted tutor, with everyone's agreement.

---

# 6. Our emerging company hypothesis

Let me update our working description based on everything we've learnt through Q5.

### The customer

Time-poor, highly invested parents who consider their children's development a top priority and are already committing meaningful money, time or emotional energy to supporting it.

### The problem

Parents face a long delay between their children's learning experiences and receiving trustworthy, actionable information about their progress.

Collecting that information themselves can be time-consuming, emotionally difficult and damaging to the quality of their interactions.

Children, meanwhile, need appropriate challenge, meaningful motivation and increasing ownership of their learning.

### The desired outcome

Parents know when to help, how to help and when to step back.

Children progressively develop the knowledge, confidence, curiosity and independence to direct their own learning.

### The opportunity

A trusted learning companion that combines educational expertise, personalised technology and human relationships to support the entire family.

This is still a working hypothesis. We haven't committed to the product form.

---

# 7. Office Hours checkpoint

| Question | Status | Key finding |
|---|---|---|
| Q1 — Demand | ✅ Explored | Founders are motivated. External demand remains unproven. |
| Q2 — Workarounds | ✅ Explored | Parents are investing engineering effort, money and time. |
| Q3 — Retention | ✅ Explored | Attractive experiences haven't established continuity. |
| Q4 — Motivation | ✅ Explored | Creative ownership and meaningful commitments are promising mechanisms. |
| Q5 — Household differences | ✅ Explored | Different parenting approaches converge on visibility and independence. |
| Q6 — Smallest valuable solution | 🟡 Next | |
| Q7 — Long-term conviction | Pending | |

We have two questions remaining before synthesis.

# Q6 — What would you actually pay for?

I'm going to make this deliberately uncomfortable.

Imagine neither you nor [co-founder] is building Study Buddy. Somebody else has built it, and you're evaluating it purely as a parent spending your own money.

They offer you four products today.

| | Product | Monthly price |
|---|---|---:|
| **A** | A beautiful, personalised learning app that adapts to your daughter's interests and academic ability, with guided AI tutoring. | A$29 |
| **B** | A trusted learning monitoring service that reviews existing schoolwork and tutoring material, giving you a succinct weekly briefing and recommendations for where to intervene. | A$49 |
| **C** | A combined learning companion with personalised activities, independent practice, AI guidance and weekly parent insights. | A$79 |
| **D** | A dedicated, carefully selected human learning coach supported by AI, who understands your daughter, guides her learning and personally briefs you each week. | A$399 |

You can also choose **E — None of these.** You continue with your existing tutors, ChatGPT and current household arrangements.

Assume each product delivers its stated promise competently. You're paying the advertised amount every month for a year, without a founder discount.

**Which one would you purchase for your daughter today, and what would you stop paying for or doing yourself to justify that purchase?**

I'm interested in the trade-off much more than the letter you choose.

---

## 8. Pricing and trust

**Founder**

> Personally supervise and teach

note, [co-founder] also has private tutors, online tutors, but our daughter dont like web conference tutors, so in-person only

> Gradually step back

btw I would love this too

> Trustworthy weekly summary	Succinct weekly summary

both [co-founder] and I would love these, succinct, trustworthiness should be a functional requirement, built in

> The other wants to become less operationally involved

actually I want this too, as both my wife and I are working parents, we can't actually afford the time to be fully operationally involved, so there's an emotional guilt of not being their for our child enough, and constantly question if we have dedicated disproportionally more time into our careers v.s. our daughter

there's also the sense of wrongly investing in time in our daughter, where if I take the wrong tactic which might discourage her from studying, then I'm taking two steps back

> a desire for independence

yes this

> fear of disappointing you

and subconsciously this

> preference for expert feedback

not this

> something else entirely

she inheritly has a trust for teachers, so she gets very godsmacked when teachers dont have high integrity, but good teachers like her [instrument] teacher she really respects

> I would favour exploring Experience B as our default.

Agree B

> Give parents insight without making children feel watched.

yes, agree

> There could even be a moment at the end of each week when the child contributes to the parent report.

love this idea, and this could be implicit or explciit, as in the child willing to share their feedback of the week or feelings, and the data we collect from their inputs during the week is like 'implicit' report for parents

> A successful submission doesn't necessarily demonstrate transferable understanding.

yup, this reminds me of my childhood where maths were assessed on the process of working it out, just getting the final answer right doesn't get you the full point for the question, which was very different to Asian countries' exams.

also reminds me of Cadmus (the Melbourne ed tech product) where I think their app becomes a controlled environment that ensures the students do their learning and exercises in so the educators can trust where their work came from

> 4. Independence might be our defining educational ambition

Yes +1 to independence

> This could eventually become one of the more distinctive aspects of Study Buddy.

Wow! this is such as great insight!

> I would keep the tutor directory and broader community as longer-term opportunities. A marketplace introduces considerable complexity, including educator quality, safeguarding, trust and the challenge of attracting both families and tutors.
>
> For Customer Zero, we could learn a great deal simply by involving one trusted tutor, with everyone's agreement.

agree sounds good to me

> C

C, also for 20 bucks a week, this is great value

**Codex**

Your answer to Q6 is quite revealing. You chose **C — the combined learning companion at A$79 per month**, and your immediate reaction was to translate that into a weekly household expense.

> For 20 bucks a week, this is great value.

I want to come back to that, because there's an important distinction between perceived value and demonstrated willingness to pay.

First, let's incorporate your observations. Some of them materially change our understanding of the customer.

# 1. Both families are already investing in education

I need to correct my earlier characterisation of your households.

Both families invest in private tutoring. Both want to reduce operational involvement. The difference is how you currently manage that involvement.

| | Your household | [co-founder]'s household |
|---|---|---|
| Professional tutoring | In-person | Online and private tutoring |
| Parental supervision | Limited, more autonomy-oriented | More direct and detailed |
| Access to learning information | Difficult to obtain | Labour-intensive to obtain |
| Desired outcome | Confidently step back | Confidently step back |
| Underlying aspiration | Independent learner | Independent learner |

This gives us a more specific initial customer segment to investigate.

**Time-poor, education-conscious working parents who are already investing in their children's education but remain uncertain about whether they're providing the right support.**

That's considerably more actionable than targeting all parents.

There are three potential advantages to investigating this segment first.

- They've already demonstrated a willingness to spend money on education.
- They're familiar with the limitations of existing solutions.
- We understand their circumstances firsthand and may have access to similar families through our networks.

We still need to establish how common these problems are outside our own households.

## The emotional cost of uncertainty

What you described about parental guilt is particularly important.

I see two different fears.

| Fear | Internal dialogue |
|---|---|
| **Underinvestment** | Am I spending too much of my life building my career and too little supporting my daughter? |
| **Misguided intervention** | What if the little time I do spend helping her actually discourages her and damages our relationship? |

The second is especially interesting.

Time is already scarce. And there's a possibility that spending more of it on the wrong intervention produces a worse outcome.

That makes **confidence in how to act** valuable.

I'd capture our emerging parent job-to-be-done like this:

> When I have limited time to support my child's education, help me understand how they're progressing, where my involvement would make a meaningful difference, and when I can confidently step back, so I can support their independence while preserving our relationship.

I would also establish an ethical boundary early.

**We should never build a business that depends on amplifying parental guilt or anxiety.**

If a child is doing well and a parent can comfortably step back, our product should communicate that honestly. We shouldn't manufacture problems to justify a subscription.

---

# 2. Trustworthiness is a functional requirement

You're right to elevate this into a functional requirement. We can eventually translate it into acceptance criteria for the PRD.

A report should be able to demonstrate why it deserves the parent's trust.

### Proposed reporting requirements

| Requirement | How we could verify it |
|---|---|
| Succinct | A parent can understand the key message in under a minute. |
| Evidence-based | Every substantive learning claim can be traced to observed work. |
| Calibrated | The report communicates uncertainty and insufficient evidence. |
| Actionable | Recommendations explain what the parent can do and why. |
| Independent | Distinguish unaided performance from assisted performance. |
| Contextual | Consider progress over time and the difficulty of the material. |
| Transparent | Parents can inspect the underlying evidence where appropriate. |
| Correctable | Inaccurate interpretations can be challenged and corrected. |
| Portable | Families can export their information. |
| Deletable | Families can remove their information. |

I'd propose a simple rule for the engineering team.

> Every AI-generated conclusion about a child's learning should have an identifiable source of evidence, a defined scope and an appropriate expression of uncertainty.

### What progressive disclosure could look like

**Level 1 — The 30-second briefing**

> **A good week of independent progress**
>
> She's becoming more comfortable working backwards from discounted prices. She solved two unfamiliar examples without assistance.
>
> We have limited evidence about whether she'll remember this next week.
>
> **Your role this week:** Celebrate her progress. No additional practice needed from you.

**Level 2 — The two-minute explanation**

> Earlier in the week she needed a hint to identify the original price. By Friday she could explain the relationship between the sale price and the original price independently.
>
> We'll check retention next Wednesday.

**Level 3 — The evidence**

| Observation | Monday | Wednesday | Friday |
|---|---|---|---|
| Identifies correct method | With guidance | Independent | Independent |
| Calculates correctly | With guidance | Independent | Independent |
| Explains reasoning | Partial | Not assessed | Independent |
| Delayed recall | — | — | Pending |

An analytical parent can dig deeper. A busy parent can stop at the first paragraph.

And when there's insufficient evidence, a trustworthy report might simply say:

> We don't have enough information this week to draw a reliable conclusion about her progress.

That could be one of the most important sentences our product learns to produce.

---

# 3. The trust relationship with the child

Your clarification about your daughter changes how I interpret her relationship with tutors.

Your current interpretation is that she values independence, may fear disappointing you, and has an inherent respect for teachers who demonstrate integrity.

You've also ruled out a simple preference for expert feedback as your explanation.

We should preserve these as parental observations and interpretations until we've heard directly from her.

What's particularly interesting is how highly she values a teacher's integrity.

This suggests a candidate requirement for our AI companion's personality.

### Educational integrity

Buddy should be comfortable saying:

- "I made a mistake. Let's correct it."
- "I don't have enough information to know that."
- "You've found another way to solve this. Show me how it works."
- "That's a good question. I need to check."
- "I think this is something worth discussing with your teacher."
- "You got the answer right, but I'm curious about how you arrived at it."

We should earn the child's trust through consistent behaviour.

And we should be transparent that the AI is software, including its limitations. We shouldn't attempt to appropriate the emotional authority of a respected human teacher.

---

# 4. A weekly report with two contributors

I like your distinction between implicit and explicit contributions.

We could design the report around three clearly identifiable sources.

```mermaid
flowchart TD
    A["Observed learning activity"] --> D["Weekly family briefing"]
    B["Child's voluntary contribution"] --> D
    C["Optional educator feedback"] --> D
    D --> E["What we've observed"]
    D --> F["What your child wants to share"]
    D --> G["What you could do together"]
```

| | Implicit contribution | Explicit contribution |
|---|---|---|
| Source | Learning activity | Child's own words |
| Example | Solved two problems independently | "I'm proud I figured this out." |
| Collection | During normal learning | Voluntary reflection |
| Interpretation | Evidence-based summary | Preserve the child's intended meaning |
| Sharing | Clearly communicated in advance | Child knows what they're choosing to share |

I'd establish one important distinction. We can implicitly observe learning behaviours, but we should be very cautious about implicitly inferring private emotional states.

For instance:

- **Observed:** She attempted the problem four times and returned the following day.
- **Unverified interpretation:** She felt insecure and anxious about disappointing her parents.

The second statement could sound psychologically insightful while being completely wrong.

We should give children the opportunity to express their own feelings.

### An example from the child's perspective

> ## Your week
>
> You've worked through some tricky questions this week.
>
> **Here's what we're sharing with your parents**
>
> You're getting better at working out original prices. You solved two new problems without hints.
>
> **Would you like to add anything?**
>
> 🎉 Something I'm proud of
> 💬 Something I'd like help with
> 🎨 Something I want to show them
> 🌱 Something I'd like to learn next
>
> *You can skip this.*

Imagine the parent then receives this.

> **A note from your daughter**
>
> "I finally understand why you can't just add the discount back. I can show you if you want."

I think that's a particularly beautiful expression of our original mission.

---

# 5. Understanding the learning process

Your memory of receiving marks for working out a mathematical problem is highly relevant.

I'd also capture Cadmus as a company to investigate during our competitive research, particularly around assessment design, authorship and the learning environment. We'll verify its actual capabilities at that stage.

For Study Buddy, I'd propose distinguishing three kinds of evidence.

| Evidence | Question we're answering |
|---|---|
| **Outcome** | Did the child arrive at an appropriate answer? |
| **Process** | How did they arrive at it? |
| **Transfer** | Can they apply their understanding elsewhere? |

This is also where our existing whiteboard prototype could become strategically valuable.

Imagine the difference between receiving:

> Answer: $60 ✓

And being able to understand that the child drew ten segments, identified eight segments as $48, calculated the value of one segment and reconstructed the whole.

The latter gives us much richer educational information.

However, I would resist turning Study Buddy into a surveillance or examination environment by default.

There's a tension between creating a controlled assessment environment and creating a psychologically safe environment for learning.

I'd explore two distinct modes.

| Practice mode | Independent check |
|---|---|
| Explore freely | Demonstrate understanding |
| Ask for hints | Guidance temporarily unavailable |
| Experiment with approaches | Apply knowledge independently |
| Make mistakes safely | Receive an accurate assessment |
| Collaborate with Buddy | Demonstrate what you've learnt |

Even an independent check cannot guarantee that a child received no outside assistance. Our claims should reflect what we can genuinely establish.

---

# 6. Our potential differentiation

I want to carry the learning independence continuum into our Founding Thesis discussions.

The combination of two dimensions remains particularly promising.

| Dimension | What improvement looks like |
|---|---|
| **Academic capability** | I can understand and solve increasingly complex problems. |
| **Learning independence** | I can increasingly take responsibility for my development. |

Consider two hypothetical parent reports.

**Traditional progress report**

> Mathematics performance improved from 72% to 84%.

**Study Buddy's potential progress report**

> She's solving more difficult problems correctly. More importantly, she's beginning to recognise when she doesn't understand something, ask for an appropriate hint and attempt a correction before seeking further help.
>
> This week, she initiated two practice sessions herself.

The second report gives us something useful to investigate beyond academic attainment.

I'd eventually like us to explore a company-level success measure around **increased learning independence while maintaining or improving educational outcomes**.

We need to develop a credible way of measuring that before making it a product claim.

---

# 7. Human educators remain part of the vision

Let's place the opportunities into different horizons.

| Horizon | Human involvement |
|---|---|
| Customer Zero | Parents, children and potentially one trusted tutor |
| Early validation | A small group of educators reviewing our educational approach |
| Product-market fit exploration | Optional human-supported premium service |
| Expansion | Curated educator partnerships |
| Long-term possibility | Tutor marketplace and learning community |

Your daughter's preference for in-person tutoring is also a reminder that our future model should accommodate different preferences around human interaction.

We may eventually discover that Study Buddy is especially valuable as the connective tissue between tutoring sessions.

That's another hypothesis to investigate.

---

# 8. Q6 — Our first pricing signal

You selected the combined product.

| Offering | Monthly price | Your response |
|---|---:|---|
| Personalised learning companion | A$29 | |
| Parent monitoring and insights | A$49 | |
| **Combined learning and parent insights** | **A$79** | **Selected** |
| Dedicated human learning coach | A$399 | |
| Existing arrangements | No additional cost | |

A$79 per month equates to approximately **A$18.23 per week, or A$948 per year**.

The fact that you've naturally framed the expense weekly is useful. It suggests one way you mentally evaluate educational spending.

However, I want to challenge the experiment I just conducted with you.

I gave you a hypothetical product that competently delivers everything you've told me you want, including improvements that we haven't yet demonstrated we can deliver.

Of course that sounds attractive.

We have established a preference for the bundle and an initial pricing hypothesis. We haven't established willingness to pay, retention, or whether both parts of the bundle are necessary.

There's one important part of Q6 still unanswered.

## Q6 follow-up — The actual trade-off

Imagine Study Buddy launches tomorrow at A$79 per month. Your wife agrees to give it a try.

**Where does that A$948 per year come from in your household?**

- **A.** It's additional educational spending. We'd happily keep all our current tutors and pay for Study Buddy on top.
- **B.** We'd reduce the frequency of some existing tutoring.
- **C.** We'd replace an existing educational subscription or other learning material.
- **D.** We'd redirect some discretionary household spending because it gives us time and peace of mind.
- **E.** We'd need to see meaningful results before making that financial commitment.

You can combine these or give me your own answer.

I'm trying to establish what budget we're competing for and what existing behaviour we'd have to change to earn a permanent place in your household.

Then we'll move to our final question, **Q7 — Our long-term conviction in an AI-native world**, before synthesising everything into the Office Hours decision memo.

---

## 9. Household budget

**Founder**

> We should never build a business that depends on amplifying parental guilt or anxiety.

yup agree, also that anxiety is mine, i dont think it's everyone

> However, I would resist turning Study Buddy into a surveillance or examination environment by default.

agree

> The second report gives us something useful to investigate beyond academic attainment.

agree, but at the same time many of us humans like oversimplification, to numbers, which i personally disagree that you measure success on grades, but i assume we can't get away from many customers who think this way,

also the sentence is long to read so i think an important UX note for later is to use visual communication—couple text/numbers with visual representation to show how the child is progressing, across different subjects

A, maybe D, and E

also a side note, we could offer an annual discount too

**Codex**

That combination gives us a useful initial pricing hypothesis.

## Q6 — Willingness to pay

Your answer is **A + possibly D + E**.

| Response | What it tells us |
|---|---|
| **A — Additional educational spending** | Study Buddy could complement existing tutoring without needing to replace it. |
| **D — Discretionary spending** | The time saved and confidence gained may have value independent of academic outcomes. |
| **E — Demonstrated results** | Continued payment depends on experiencing meaningful value. |

My interpretation is that you're willing to consider an additional A$79 monthly expense, provided the product earns its place in your household.

That suggests three things we need to demonstrate during Customer Zero.

- **Educational value:** Is my child learning something meaningful?
- **Operational value:** Is this saving us time and effort?
- **Relationship value:** Is this improving how we support our child?

We should investigate which of these actually drives renewal.

### Annual subscription hypothesis

Let's capture your suggestion for later pricing experiments.

| Plan | Price | Effective monthly price |
|---|---:|---:|
| Monthly | A$79 | A$79 |
| Annual | A$790 | A$65.83 |
| Annual saving | A$158 | 16.7% |

Two months free is a simple proposition to test.

I'd initially favour monthly subscriptions during validation. Voluntary monthly renewals give us more frequent evidence about whether families continue to value the product. Annual subscriptions can follow once we understand retention.

We haven't validated either price yet.

---

## Additional principles to carry forward

**Founder experience is one data point.** Your parental anxiety is a personal experience that informs our discovery. We shouldn't generalise it across our customer segment without evidence.

Our ethical commitment to avoiding the exploitation of parental anxiety can stand independently of how widespread that anxiety is.

**Preserve a safe environment for learning.** Children should have room to experiment, make mistakes and develop confidence without feeling continuously examined.

**Visual communication will be central to our parent experience.**

I agree that we need to accommodate parents who prefer numbers while making room for a richer understanding of development.

I'd propose three layers of communication.

1. **Glance** — visual patterns, progress and areas requiring attention.
2. **Understand** — concise qualitative interpretation and recommendations.
3. **Investigate** — underlying quantitative evidence, history and downloadable data.

Something like this conceptually, using illustrative data:

### Your child's learning this month

| Subject | Academic progress | Independence | Direction |
|---|---|---|---|
| Mathematics | ▰▰▰▰▱ | Self-managed | ↗ Improving |
| English | ▰▰▰▱▱ | Supported | → Steady |
| Science | ▰▰▰▰▱ | Self-directed | ↗ Improving |
| Visual arts | ▰▰▰▰▱ | Self-directed | → Steady |

> **Where your time matters most**
>
> English writing. Invite her to explain how she develops an argument. About five minutes together.

The eventual design needs to distinguish observed progress, curriculum coverage, confidence in the evidence and independence. We should avoid introducing misleading precision or combining everything into a single success score.

Given your product design background, I think this could become one of our signature experiences.

---

# Office Hours — Final question

We've covered six areas.

| # | Discovery area | Status |
|---|---|---|
| 1 | Evidence of demand | ✅ |
| 2 | Existing workarounds | ✅ |
| 3 | Actual behaviour and retention | ✅ |
| 4 | Motivation and independence | ✅ |
| 5 | Customer Zero households | ✅ |
| 6 | Value proposition and pricing | ✅ |
| 7 | Long-term conviction | 🟡 |

Completed here means we've explored the question. Several assumptions still require real-world validation.

# Q7 — Why does Study Buddy deserve to exist in 2030?

Let's imagine a deliberately challenging future.

It's 2030.

- Every major AI assistant offers excellent personalised tutoring.
- Children can have natural voice conversations with sophisticated AI teachers.
- Generating beautiful, interactive learning experiences is inexpensive.
- AI can interpret handwriting, assess homework and produce personalised exercises.
- Schools have increasingly integrated AI into their teaching.
- Parents can ask their existing AI assistant for learning recommendations.
- A technically inclined parent can generate a bespoke educational application in minutes.

Much of what we're proposing to build today has become commonplace, potentially bundled into products families already pay for.

Meanwhile, human intelligence, creativity, judgement, relationships and the ability to learn independently may have become even more consequential.

**In that world, why would a family still choose Study Buddy, pay for it and trust it with years of their child's development?**

I'd love you to answer this from two perspectives if you can.

- **As a founder:** What do you believe about the future of education that other people might underestimate?
- **As a father:** What would you want Study Buddy to give your daughter that even the most capable general-purpose AI assistant might struggle to provide?

This is the question that connects our two-family pilot to your ambition of building a globally significant company.

After your answer, we'll synthesise the entire Office Hours session into our first decision memo and prepare to write the Founding Thesis v0.1.

---

## 10. Long-term conviction

**Founder**

> I'd initially favour monthly subscriptions during validation. Voluntary monthly renewals give us more frequent evidence about whether families continue to value the product. Annual subscriptions can follow once we understand retention.

and a 7 day money back guarantee? or maybe a 7 day free trial?

also how could we develop a freemium model? where a child could use certain parts of it for free and we learn from experience? maybe tutor directory? maybe education resources? printable exercises? I dunno

> Your child's learning this month

this illustration is great!

> As a founder: What do you believe about the future of education that other people might underestimate?

Study Buddy is nurtures human ingenuity in 2030 and beyond.

For too long we have followed the draconian education system, too little teachers to too many students, we're upskilling them to two paths, factory workers or uni professors. This system is broken for a long time and it is breaking now. Factory workers is being replaced with automation and white collar with AI, professors path isn't for everyone and a 3–5 year investment in PhD the world is already different in 3–5 months.

To be human is to experience and be multidisciplinary, to dream big, to be empathic and compassionate, the explore and craft your own meaning for yourself, and live different chapters of your life, maybe different careers, maybe a founder, maybe a policy maker, that's what self-directed is so important with Study Buddy, you are accountable for your destiny, and we give you the platform to coach you there, learning is lifelong, we're there to adapt with you

> As a father: What would you want Study Buddy to give your daughter that even the most capable general-purpose AI assistant might struggle to provide?

something I can't vibe code myself, the educator's know how trust worthy data, a team with integrity, opportunities for my child that I can't even dream of, support my child to become someone with great autonomy, inspired, and courage and belief in themselves

> After your answer

a few more thoughts popped in my head, and maybe we can discuss later

API integration, how might we integrate with other systems, particularly AI, maybe the resources could be offered via MCP and potentially headless? so parents could vibe code their own UI surface, or educators could plug data in? and the other way too, the app should have MCP connectors to ingest data from the student's schools system or the parents' calendar, and emails, if they want an assistant to keep them up to date with school or club emails

subscription model is at risk in today's world, so we might need to think about per job monetization models. I kept thinking about the app as an agentic harnesses or orchestrator, so a child and adult may have multiple specialized agents, and they could later the parents get their agent to talk with our agent

the other future thought is B2B, how could we partner with education organizations so they could buy our package? schools? tutoring organizations?

freemium model, not sure how this could work, and make this like a 'marketing budget' so we get word of mouth traffic, also it's a nice thing to do for families who couldn't afford Study Buddy. Also we can't cannabalise our own core revenue

multilingual and ultra-local, how can we make this ultralocal to personalize the needs to the student and the families

**Codex**

I think we've found the philosophical centre of Study Buddy.

# Study Buddy nurtures human ingenuity.

That is the most compelling articulation of your ambition I've heard throughout this conversation.

I'd like to preserve your original thinking, because there's something deeply personal in it that could easily get lost when we start writing polished company documents.

> To be human is to experience, to dream big, to be empathetic and compassionate, to explore and craft meaning for yourself, and to live different chapters of your life.

You're describing an education that prepares people to repeatedly reinvent themselves throughout their lives.

The child learning percentages today might become a musician, a scientist, a founder, a policy maker, a parent, an artist, or several of these throughout their lifetime.

The ability to direct their own learning is valuable across all those futures.

And that gives us a coherent relationship between our immediate product and our long-term mission.

| Horizon | Purpose |
|---|---|
| Today | Help a child understand something they're struggling with. |
| This year | Help them develop confidence and independent learning habits. |
| Adolescence | Help them discover interests, strengths and aspirations. |
| Adulthood | Help them acquire new capabilities and reinvent themselves. |
| Lifelong | Help them develop their potential and determine their own direction. |
| Humanity | Nurture the ingenuity, creativity and compassion needed to shape our future. |

We should be careful about treating your predictions regarding education, employment and AI as established facts. They are part of our founding worldview, and we'll challenge them through research.

But the mission can remain meaningful even if those predictions unfold differently.

---

# 1. Our potential long-term advantage

Your answer as a father is arguably even more useful from a business perspective.

> Something I can't vibe code myself.

That's a powerful competitive test for two founders who are exceptionally capable of building software themselves.

Imagine asking that question at every major product review.

**What are we providing that a motivated parent with access to an excellent AI assistant cannot easily reproduce?**

| Potential advantage | Why it could become difficult to reproduce |
|---|---|
| Educational expertise | Years of accumulated teaching knowledge, educator collaboration and refinement |
| Trustworthy assessment | Carefully designed and validated methods for understanding learning |
| Longitudinal understanding | Meaningful continuity across years of development, with family-controlled data |
| Institutional integrity | A reputation earned through consistent, transparent behaviour |
| Human relationships | Trusted educators, mentors and communities |
| Opportunities | Access to experiences, people and pathways that families may never discover independently |
| Educational outcomes | Demonstrated improvement in learning and independence |

But I want to push back on one point.

A general-purpose AI company could eventually reproduce many of our individual features. It could also develop sophisticated educational expertise and long-term memory.

Our advantage will have to be earned through the combination of these things, particularly the quality of our educational decisions, the outcomes we demonstrate and the human ecosystem we create.

The phrase that stands out to me most is:

> Opportunities for my child that I can't even dream of.

That extends our ambition beyond helping children achieve the goals their parents already have for them.

**Study Buddy could help children discover possibilities their parents haven't imagined.**

I'd like that idea to appear in our Founding Thesis.

---

# 2. The business model — Free, paid and human-supported

I'd recommend experimenting with freemium. It aligns with both our commercial ambition and our desire to make quality education accessible.

There's an important design decision here. We need to determine which value we can sustainably provide for free and which recurring value justifies payment.

## A potential business model

These are commercial hypotheses for discovery.

| Capability | Free | Family | Family + Educator |
|---|---|---|---|
| Price | A$0 | A$79/month | To be validated |
| Curriculum-aligned exercises | Selected library | Full available library | Full available library |
| Printable activities | ✓ | ✓ | ✓ |
| Personalisation | Basic | Extended | Extended |
| Digital working board | ✓ | ✓ | ✓ |
| Guided AI coaching | Limited | Included within usage allowance | Included |
| Independent memory checks | Basic | Adaptive | Educator-supported |
| Learning history | Basic | Longitudinal analysis | Educator-reviewed |
| Parent briefing | Basic summary | Personalised weekly insights | Human-reviewed |
| Parent recommendations | General | Personalised | Individual coaching |
| Human educator | — | Optional | Included |
| Data export and deletion | ✓ | ✓ | ✓ |

I'd keep core privacy, safety and data ownership capabilities available to everyone.

### What I'd seriously consider giving away

- Beautifully designed printable exercise sheets.
- A useful selection of curriculum-aligned learning activities.
- A digital whiteboard.
- Self-assessment tools.
- Educational resources for parents.
- Selected creative challenges.
- Basic learning records.
- Eventually, a public educator directory.

A family should be able to receive genuine educational value without becoming a paying customer.

### What families might pay for

- Continuity across weeks and years.
- Personalised learning decisions.
- Adaptive coaching.
- Reduced parental workload.
- Trustworthy interpretation of learning progress.
- Individual recommendations.
- Access to human expertise.

There's a promising commercial principle here.

> Make educational resources widely accessible. Charge for the ongoing work of understanding, adapting, coordinating and supporting an individual learner.

We need to validate whether that distinction is valuable enough to sustain the business.

## Seven-day trial or money-back guarantee?

I'd favour a **14-day free trial without a credit card** as our first experiment.

| Approach | Advantage | Concern |
|---|---|---|
| Seven-day free trial | Low commitment | May deliver only one weekly report |
| **14-day free trial** | Two weekly cycles and an opportunity to demonstrate retention | Greater initial operating cost |
| Seven-day money-back guarantee | Demonstrates stronger purchase intent | Requires financial commitment before trust is established |
| Thirty-day free trial | More opportunity to establish a habit | Potentially expensive and slower commercial learning |
| Permanent freemium | Accessibility and organic distribution | Requires disciplined management of costs and conversion |

Our product's promise depends partly on evidence accumulating over time.

It would be unfortunate to end a trial immediately before a parent experiences the most valuable part of the product.

I'd eventually consider a trial structured around the experience itself.

```text
Day 1      Establish a starting point
Day 3      First independent practice
Day 5      Guided correction
Day 7      First parent briefing
Day 10     Delayed memory check
Day 14     Second parent briefing and progress comparison
```

We should test these mechanics after establishing that the underlying experience is valuable.

---

# 3. Freemium as a distribution strategy

I particularly like your framing of free educational resources as a marketing investment.

Imagine a parent searching for a Year 7 percentages worksheet.

They discover a beautifully designed resource from Study Buddy. They can print it immediately, without creating an account or entering payment details.

Their child completes it.

At the bottom is an invitation:

> Want help understanding where your child is getting stuck? Study Buddy can guide them through their working.

That creates a natural progression.

```mermaid
flowchart TD
    A["Free educational resources"] --> B["Child experiences meaningful value"]
    B --> C["Parent discovers Study Buddy"]
    C --> D["Free personalised learning experience"]
    D --> E["Parent receives first meaningful insight"]
    E --> F["Family chooses ongoing support"]
    B --> G["Shared with another family"]
    G --> A
```

The physical learning materials you mentioned earlier could become part of our distribution strategy as well as our educational philosophy.

I'd make the free experience inexpensive to operate initially, using curated content, deterministic marking and reusable resources. We could allocate a defined budget to AI-assisted experiences.

We should measure:

- Cost per active free family.
- How many families return independently.
- How many families recommend the resources.
- How many experience a meaningful learning outcome.
- How many upgrade.
- Whether free access displaces purchases that would otherwise occur.

And we should be careful about learning from children's activity. We can pursue product improvement through appropriate consent, minimal data collection and aggregated observations. Free access shouldn't require families to surrender unnecessary personal information.

---

# 4. The agentic future and an open learning platform

I want to preserve all of these ideas for future product discovery.

You're describing a possible future in which Study Buddy becomes an educational capability that can be accessed through many different interfaces.

The application we build ourselves is one of those interfaces.

### A possible long-term architecture

```mermaid
flowchart TB
    subgraph Experiences
        A["Child application"]
        B["Parent application"]
        C["Educator workspace"]
        D["Family-created interfaces"]
        E["External AI assistants"]
    end

    subgraph Platform
        F["API and MCP interfaces"]
        G["Identity, permissions and consent"]
        H["Learning orchestration"]
        I["Curriculum and learning resources"]
        J["Learner model"]
        K["Assessment and evidence"]
        L["Educator expertise"]
    end

    subgraph Connections
        M["School systems"]
        N["Tutoring providers"]
        O["Calendar and email"]
        P["Clubs and activities"]
        Q["Print and physical experiences"]
    end

    A & B & C & D & E --> F
    F --> G
    G --> H
    H --> I & J & K & L
    M & N & O & P & Q --> G
```

## Study Buddy as a provider

Through permissioned APIs and potentially MCP, we could eventually expose capabilities such as:

- Retrieve appropriate learning resources.
- Generate a printable exercise.
- Request a learning recommendation.
- Retrieve an authorised progress summary.
- Find curriculum prerequisites.
- Prepare a family learning activity.
- Coordinate with a trusted educator.

A technically inclined parent could build their own dashboard while relying on Study Buddy's educational expertise.

## Study Buddy as a consumer

With explicit permission and appropriate integrations, Study Buddy might eventually help families coordinate:

- School communications.
- Upcoming assignments.
- Assessment deadlines.
- Tutor recommendations.
- Extracurricular activities.
- Family calendar constraints.

Imagine asking:

> We have a busy week with music practice, swimming and a school excursion. What's the most useful learning activity we can realistically fit in?

The answer could account for the child's actual circumstances.

## Study Buddy as an agent coordinator

Over time, different specialised capabilities could collaborate.

| Capability | Responsibility |
|---|---|
| Curriculum planning | Understand relevant learning expectations |
| Learning coaching | Guide the child through challenges |
| Assessment | Evaluate evidence of understanding |
| Creative exploration | Connect interests across disciplines |
| Parent guidance | Explain progress and recommend involvement |
| Family coordination | Fit activities into family life |
| Opportunity discovery | Find relevant experiences and mentors |

These could begin as conventional software modules. We should introduce autonomous agents where they demonstrate a genuine advantage.

Any future agent-to-agent integration would need explicit authority boundaries, revocable access and clear control over what information leaves the family environment.

**I would design for portability and interoperability early, while deferring the integrations themselves.**

---

# 5. Alternative commercial models

Your concern about subscriptions is worth retaining.

We shouldn't assume that a conventional monthly SaaS subscription will remain the best way to sell educational value.

| Model | What the customer purchases |
|---|---|
| Subscription | Ongoing personalised learning support |
| Per job | A specific completed educational task |
| Usage-based | A defined amount of coaching or assessment |
| Learning programme | A structured multi-week learning experience |
| Human-supported service | Access to qualified educators |
| B2B licensing | Capabilities for schools or tutoring organisations |
| API consumption | Educational capabilities embedded in another product |
| Sponsored access | Learning support funded by employers, institutions or foundations |

### Examples of per-job products

- Assess a collection of mathematics exercises and identify gaps.
- Prepare a personalised school holiday learning programme.
- Review an essay and provide guided improvement activities.
- Produce a school-term learning summary.
- Prepare a transition plan for entering high school.
- Generate a family learning project around a child's interest.

Some families may prefer occasional, high-value interventions. Others may value an ongoing relationship.

We should let purchasing behaviour inform that decision.

### B2B opportunities

I would investigate tutoring organisations particularly early in our eventual B2B discovery.

They could potentially benefit from:

- Better visibility between sessions.
- Reduced marking and administration.
- Personalised practice generation.
- Consistent parent communication.
- Evidence of the value of their tutoring.

They might become customers, distribution partners, contributors to our educational expertise, or competitors.

We need to discover which.

---

# 6. Global ambition, local relevance

Multilingual and ultra-local personalisation deserve separate consideration.

Translation is only one dimension of localisation.

Imagine two children learning percentages.

| Context | Child A | Child B |
|---|---|---|
| Curriculum | NSW | Another education jurisdiction |
| Home language | Mandarin | English |
| Learning language | English | English |
| Parent reporting language | Simplified Chinese | English |
| Interests | K-pop and illustration | Architecture and construction |
| Local environment | Sydney | Regional community |
| Learning context | Transitioning to a new school | Established school routine |

The underlying mathematical concept may be identical. The most appropriate examples, expectations, family guidance and presentation could be very different.

I'd like us to explore this as a design principle.

> **Globally capable, locally relevant, individually meaningful.**

Our existing multilingual parent experience gives us a small starting point for investigating this.

---

# 7. A note on visual communication

Let's retain the visual progress illustration as a reference for the eventual parent experience.

I'd like us to explore communicating three distinct things visually.

- **Capability** — what the child is demonstrating.
- **Independence** — how much support they're using.
- **Confidence in the evidence** — how much we actually know.

That third dimension could become especially important to our promise of trustworthy reporting.

An area with very little evidence should look visibly different from an area where a child is demonstrably struggling.

---

# 8. Office Hours — Diagnostic synthesis

We've now completed all seven discovery questions.

| Question | Finding |
|---|---|
| Q1 — Demand | Both households are investing in education, but independent product demand remains unproven. |
| Q2 — Existing workarounds | Tutors, general-purpose AI, personal supervision and custom-built applications. |
| Q3 — Retention | Two appealing prototypes haven't established continued use. |
| Q4 — Motivation | Creative ownership, trusted guidance and meaningful commitments are promising mechanisms. |
| Q5 — Household differences | Both families want reliable insight with less operational involvement. |
| Q6 — Willingness to pay | A$79 per month is acceptable in principle to one founder, conditional on demonstrated value. |
| Q7 — Long-term conviction | Nurturing human ingenuity through lifelong, increasingly self-directed learning. |

## What we know with reasonable confidence

- Both families already invest resources in education.
- There's frustration obtaining sufficiently timely and useful information.
- Your household has invested real effort in creating alternative solutions.
- Visual appeal alone hasn't established a recurring learning habit.
- Your daughter has demonstrated sustained effort in activities she cares about.
- Both founders, according to your account, value succinct, trustworthy reporting.

## What we still don't know

- Whether both children actually want to participate.
- Whether [co-founder] independently prioritises the same problems in the same order.
- Whether parents outside our two households experience comparable pain.
- Whether weekly insights meaningfully change parental behaviour.
- Whether Study Buddy can improve learning independence.
- Whether families will repeatedly pay for the service.
- Whether the achievable educational value justifies the operating costs.

Those unknowns are exactly what Customer Zero should investigate.

---

# 9. My Office Hours challenge to both founders

You've demonstrated substantial appetite for product design, technology, architecture, educational philosophy and business strategy.

That is also where I see your greatest early-stage risk.

**You have the combined technical and creative ability to spend twelve months building an extraordinary platform that neither of your children regularly chooses to use.**

We need to protect ourselves against that possibility.

I would resist building the tutor marketplace, agent architecture, curriculum abstraction platform, extensive personalisation system or subscription infrastructure until we have stronger evidence.

There's a considerably simpler experiment available to us using the prototype, existing homework, your own time, and potentially one trusted educator.

Before committing to that experiment, however, I want to confirm the premises that will form our Office Hours decision memo.

## The five premises

| # | Proposed premise |
|---|---|
| **1** | Our initial customer is a busy, highly invested parent who wants to support their child's education while reducing operational involvement. |
| **2** | The immediate problem is the difficulty of obtaining timely, trustworthy, actionable learning insights without consuming excessive time or creating family friction. |
| **3** | The child's participation, trust and developing independence are essential conditions of success. |
| **4** | Our first commercial hypothesis is a family learning companion that combines learning experiences with parent guidance, complementing existing education and tutoring. |
| **5** | Our enduring mission is to nurture human ingenuity by helping people become increasingly capable of directing their own lifelong learning. |

My strongest conviction is that **premise 2 is our most promising starting point, premise 3 is our riskiest assumption, and premise 5 is our reason to exist.**

We have completed the seven discovery questions. This is the decision checkpoint before we finalise our first memo.

**Do these five premises accurately represent the company you want to build, or is there anything you'd challenge, remove or elevate before we commit them to writing?**

Once we've settled these, we'll choose the smallest Customer Zero experiment, establish its success and failure criteria, and capture the Office Hours decision memo in the repository.

Then we'll be ready for **Founding Thesis v0.1**.

---

## 11. Pause and API-first direction

**Founder**

> Study Buddy as a provider

technically i want us to start from API-first, so that we can be headless even with internal features and UIs, and that interroperability is helpful to work across any UI or interfaces, particularly AI systems

> I would design for portability and interoperability early, while deferring the integrations themselves.

yes agree 👍

> My strongest conviction is that premise 2 is our most promising starting point, premise 3 is our riskiest assumption, and premise 5 is our reason to exist.

agree

let's save this thread first, I'm going to the gym, let's resume when I'm back
