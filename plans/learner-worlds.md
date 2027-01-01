# Learner worlds and weekly maths packs

Proposal for [the family learner flow](../docs/engineering/family-access.md). Start with one complete K-pop episode, try it with a learner, then build a solarpunk robotics episode. Use fictional material. Keep family assignments and feedback out of Git.

## What drives the lesson today

[/learner](../src/app/learner/page.tsx) renders [Pilot](../src/app/pilot/Pilot.tsx) in family mode. [Pilot logic](../src/learning/pilot.ts) supplies the two tasks, their keys and the transitions. Its single mapping labels `math.ratio.split-total@1` with NSW Mathematics K–10 (2022), MA4-RAT-C-01, marked “partial, awaiting review”. The flow doesn't consult that mapping to pick a task. [General practice](../src/learning/study.ts) separately uses six topics, year, interest and recent results. Neither path reads a school programme.

Use the [NSW pilot brief](../docs/education/nsw-year-8-mathematics-pilot.md) and [evidence checks](../docs/engineering/research-to-evals.md) for authoring. Confirm what each learner is doing in class. Ratios are a convenient first prototype. If the class topic differs, change the skill brief before writing that week's episode.

## 1. Build the minimal version first

Keep one learner flow. Start with a plain invitation, one question at a time, optional working space, help, unsure and pass, a later invitation, then preview and optional sharing. Preserve the [pilot's evidence rules](../docs/product/pilot-prd.md). Keep the parent view quiet and the fictional /pilot walkthrough isolated.

| Shared piece | What it owns |
| --- | --- |
| Skill record | Stable skill ID, evidence sought, prerequisites, syllabus edition, source link, outcome, review status and scope. Start with one local record. Require educator review before claiming alignment. |
| Weekly lesson | Versioned item IDs, quantities, ratio order, requested part, units, answer rule, allowed cue, worked solution and later check. Pick manually. |
| Plain learner screen | Layout, reading order, controls, progress, focus, feedback, diagrams and sharing. Works without images. |
| World | Accent colours, display type, artwork and scene copy for each item, including titles, nouns, hints, units, review labels and alt text. Inherit all unspecified presentation from Plain. |

Resolve a manually assigned pack after existing server-side family checks. Provide a Plain option without changing the question mid-attempt. Pin the pack and item revision when a session starts. Old attempts must still resolve against their original key and wording. Existing sessions keep the original pair. Missing artwork falls back to plain styling. Missing mappings allow generic practice only.

Move the badge and rehearsal assumptions out of Pilot's invitation, diagrams, review and translated strings as well as the question body. Reuse [design system foundations](../src/components/ui/Foundations.stories.tsx), controls and icons. Add stories for Plain and each world, including help, later check, missing art and sharing.

## 2. First episode · K-pop · Soundcheck

Give the learner the role of art director for fictional group LUMA's first show. Open on a backstage pass with a hand-drawn silver star, lilac stage wash and a strip of contact prints. Let them choose the star or a crescent for the pass. Carry it through to the finished poster, regardless of score. Keep the maths on a clean high-contrast surface. No countdown or streak.

| Moment | Learner copy | Art direction |
| --- | --- | --- |
| Arrival | “LUMA goes on tonight. Pick a mark for the crew passes.” Offer “Skip design”. | Original illustrated empty stage seen from the wings. Place titles in HTML. |
| First try | “The merch desk has 42 tour badges. The ratio of red badges to blue badges is 2 to 5. How many badges are blue?” | A closed merch case with the chosen mark. No countable badge groups. |
| Help on request | “What does 42 count?” After an attempt, show 7 equal shares, 6 per share, 5 × 6 = 30 blue badges. | Render the labelled bar in code with a text equivalent. |
| Return on another day | “The crew has 32 minutes for rehearsal. Warm-up and dance practice are in the ratio 3 to 5. How many minutes are for warm-up?” | Rehearsal mirror and taped floor marks. No divided timeline. |
| Wrap | “Your show poster is ready.” Offer review, keep private and finish. | Lights up on the same stage. Use the chosen mark in the poster. |

The later answer is 12 minutes, from 32 ÷ 8 × 3. Capture the first response before feedback. Offer help and record its use. A correct number alone leaves the method unknown. Keep the poster available even if the learner passes. Ask which part they would keep, skip or change. Watch whether they can find the task and return without interface coaching.

## 3. Second episode · Solarpunk robotics · Rooftop rescue

A small repair robot is getting a rooftop greenhouse ready for sunrise. Use botanical field sketches, enamelled mint panels, copper joints and warm yellow light. Choose a leaf or sun decal. Show the same robot in the workshop, on the roof and watering the garden at the end.

- **First try** — “The workshop has 42 sensors. The ratio of light sensors to moisture sensors is 2 to 5. How many are moisture sensors?” Same key of 30. Show a closed parts drawer.
- **Later check** — “The robot spends 32 minutes scanning and watering. Scanning time and watering time are in the ratio 3 to 5. How many minutes does it spend scanning?” Same key of 12. Show the greenhouse without a timer.
- **Proof of reuse** — Add the world through assets and copy. No second scoring function, separate screen tree or world-specific permissions. If the second learner needs a different skill, keep the visual world and substitute a reviewed lesson.

## 4. Weekly production with ChatGPT

1. Pick one class-relevant skill. Write a plain first attempt and a fresh check for another day. Change which part is requested. Include an occasional everyday context to test transfer.
2. Paste the brief below into ChatGPT with fictional details only. Generate one reference scene per world, then reuse it when requesting the question vignette and closing illustration. Save approved assets locally. Reuse the same stage or workshop across weeks.
3. Independently solve both problems. Check wording, units, cue, translations and art. For a total T split a to b, verify the requested part equals T × requested shares ÷ (a + b). Reject unintended fractional counts and pictures that reveal the split.
4. Save a new revision with the plain brief, world copy, images and review record. Preview on phone, iPad and desktop. Verify keyboard access, contrast, screen reader text and reduced motion. Manually publish the reviewed pack for the intended family. Test rollover with an unfinished prior week.
5. Record preparation time and voluntary return separately from maths results. Verify with disposable accounts that only approved evidence reaches the correct parent and withdrawal removes access.

### Reusable weekly prompt

> Write a short Australian English maths episode for [world] using this approved plain lesson [paste skill, quantities, target part, keys and permitted help]. Keep the numbers, difficulty and reasoning unchanged. Give me an invitation, two concise questions for separate days, an optional cue for each, worked solutions for the reviewer, a closing line, and three matching illustration prompts with alt text. Keep each question understandable without the illustration. Use original fictional designs, no lettering in images, no visible answer clues and no assumed fandom knowledge. Flag any ambiguity. Do not add syllabus or mastery claims.

## 5. Automate after the manual trial

After two different worlds and a weekly rollover, extract the repeated fields into a template. Test identical marking, help classification and sharing across Plain and both worlds. Then use a model API to draft copy and art from approved briefs. Retain deterministic checks, human approval, manual assignment and the last reviewed version as fallback. Keep learner records out of generation requests.
