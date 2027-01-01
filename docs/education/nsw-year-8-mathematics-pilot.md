# NSW Year 8 mathematics pilot

Research brief · 1 January 2027 · Proposed first exercise, pending input from both children

## Scope

Investigate one subject in two households. Can a child explain a mathematical decision, use it later with less help, and choose what to share? Can a parent use that evidence to decide whether to help or step back?

The NSW Department of Education places Year 8 within Stage 4. Its [sample Year 8 units](https://education.nsw.gov.au/teaching-and-learning/curriculum/mathematics/planning-programming-and-assessing-mathematics-7-10/mathematics-7-10-units.html) cover data distributions, triangles, geometric relationships, multiplicative thinking, ratios and rates, patterns, circles and cylinders. Schools can adapt [the sequence](https://education.nsw.gov.au/teaching-and-learning/curriculum/mathematics/planning-programming-and-assessing-mathematics-7-10). Check each child’s current work before selecting a topic. A sample unit number cannot establish whether a learner is behind.

## First candidate — dividing a total in a given ratio

The department lists ratio and rates as Unit 13. The prototype already has part-to-part and part-to-whole questions in [study.ts](../../src/learning/study.ts). The Stage 4 outcome MA4-RAT-C-01 also covers rates and distance–time graphs, as recorded in [a NSW school’s Stage 4 assessment overview](https://assets.schools.nsw.gov.au/content/dam/doe/sws/schools/w/weewaa-h/Stage4AssessmentOverview2025.pdf#page=21). Confirm the content mapping against [NESA’s syllabus](https://curriculum.nsw.edu.au/learning-areas/mathematics/mathematics-k-10-2022/outcomes) with a maths educator before using it for reporting. Include reasoning under Working mathematically (MAO-WM-01).

| Step | Prompt or action | Evidence to look for |
| --- | --- | --- |
| Start with the child | Invite them to choose a recent task and describe what made it easy or difficult. Allow a pass. | Is the proposed exercise relevant? If neither child is studying ratios, choose a topic from their actual work. |
| Try independently | A set contains 42 badges. Red and blue are in the ratio 2 to 5. How many are blue? Show or explain your method. | Seven equal shares, six badges each, 30 blue. Accept equivalent reasoning. A correct number alone leaves the method unknown. |
| Offer support if needed | Ask what the 42 counts. If needed, model equal shares with a different example and try one together. | Record the help used. A missing explanation alone does not prove misunderstanding. |
| Check later | On another day, a 32-minute rehearsal splits warm-up and practice time in a 3 to 5 ratio. How long is the warm-up? | Twelve minutes. Check whether the child identifies the whole and selects the first part independently. |
| Close the loop | Let the child preview the summary, correct it and optionally add a comment. Ask what they would change next time. | Ask the parent what they intended to do before reading, what they actually did afterwards and why. |

The support sequence draws on [NSW gradual release guidance](https://education.nsw.gov.au/teaching-and-learning/curriculum/explicit-teaching/explicit-teaching-strategies/gradual-release-of-responsibility). The later check and family briefing are product hypotheses. Follow [NESA assessment principles](https://curriculum.nsw.edu.au/assessment-and-reporting/assessment-principles) by using evidence to choose a next step. Keep academic performance, help used and who initiated practice separate.

**Illustrative briefing** — “On Monday, a diagram helped her split a total into shares. On Thursday she explained a new example independently. Give her space to try the next one. We haven’t checked rates or graphs.”

## API-first curriculum switching

Keep the mathematical skill separate from the versioned local outcome. For each request, resolve the learner’s selected jurisdiction, authority, syllabus version, subject, stage or year, and any known school sequence. Return the applicable goals, evidence criteria and source references to every client. The AI receives the same approved context as the question selector, marking service and report. It must flag missing mappings and avoid guessing local requirements.

Language, cultural context, units and learner interests are separate choices. A parent can read a Chinese briefing while their child studies the NSW syllabus in English. Ask families about preferred contexts instead of inferring them from language. Keep original attempts and their source versions intact through a switch.

**Portability check before expansion** — Use a synthetic second curriculum with a different sequence and no equivalent outcome for this skill. Switch the same learner across both contexts. Verify that old work remains visible, no NSW requirement leaks into the new activities or report, and no unsupported credit is awarded. Switch back and confirm the original history is unchanged. This checks isolation only. A second real jurisdiction needs independent educational review.

## Decision after the trial

Compare the two families separately. Look for willing participation on another day, a specific parent decision informed by the briefing, and any child concern about sharing. Record prompting and refusals. If a child feels watched, pause sharing and revisit the arrangement. Two examples cannot establish grade-level attainment, sustained independence or market demand. Keep identifiable work out of Git.
