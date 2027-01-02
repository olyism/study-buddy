# Sunday prep for Cloud Club and Rooftop Rescue

[Curriculum · OLY-18](https://linear.app/oly-su/issue/OLY-18) · [Packs · OLY-19](https://linear.app/oly-su/issue/OLY-19) · [Practice history · OLY-20](https://linear.app/oly-su/issue/OLY-20)

The first two weeks are ready. Start here before the seventh completion of week two. This pilot covers one strand of Stage 4 maths. The [mapping](../src/content/ratios/index.ts) to MA4-RAT-C-01 is partial and awaits review. The [spine](../src/content/ratios/spine.ts) links counting equal parts to splitting a total and choosing a share. For a different topic, agree on the skill and a way to check answers before generating exercises.

## 1. Choose the focus together

Ask what they covered in class. Ask which question they would like to try again. If they want to show their work, open **Progress → Practice history** together. Saving is optional, applies to future completed sets and is visible to everyone in that browser profile. Use a separate profile per learner. Stop saving there to remove the records without losing streaks. Never paste private answers, names, handwriting, screenshots of work or family details into ChatGPT.

| What you notice | What to practise next |
| --- | --- |
| Adds the parts incorrectly | Use smaller unequal groups and count both groups first. |
| Finds the other group | Alternate the requested group. Ask what the final number represents. |
| Gets it after a hint | Include a fresh example another day and let them try before offering help. |
| Solves several fresh examples unaided | Ask for an explanation in an everyday setting and check the next school topic. |

A streak tracks participation. A correct retry shows a response to feedback. Neither establishes mastery. The warm-up scaffolds question two, so even a correct first answer there is guided practice.

## 2. Draft one shared week in ChatGPT

Replace the bracketed focus. Paste this in a new conversation. The two worlds can reuse existing illustrations and translations. If the children need different goals, make two drafts and hold the second for individual assignment support. The public preview currently uses a single sequence.

```text
Draft seven days of Australian English ratio practice. Focus on [identifying which share to find]. Use fictional objects only. Give me one JSON object for review with exactly these keys.
"id" is "ratio-mixed@1" (use a fresh lowercase hyphenated name and revision each week).
"skills" is ["math.ratio.count-parts@1","math.ratio.split-total@1","math.ratio.split-total@1"].
"days" is an array of exactly seven pairs of rows. Each day is [[a,b,total,target],[c,d,total,target]]. Each row uses its own total. Target 0 requests the first group, 1 the second.
Use unequal whole-number groups of 2 or more, with sum at most 12. Totals must be exact multiples of the sum, no larger than 120. Keep counts whole. Mix targets within and across days. Avoid duplicate questions. Start gently, revisit the focus on days 3 and 6, and finish with a fresh transfer question.
The app asks for the sum of the first row's parts, then the requested share in that row, then the requested share in the second row.
After the JSON, give me a review table with all 21 answers, units for both worlds, one worked line per share, and the likely wrong share. Flag ambiguities. Do not invent syllabus links.
Cloud Club uses red/blue badges, then mint green/silver light sticks. Rooftop Rescue uses light/moisture sensors, then minutes scanning/watering. Keep that order.
```

**Worked example** — Week two starts with `[[3,5,48,0],[2,5,35,1]]`.

| Question | Cloud Club | Rooftop Rescue | Independent check |
| --- | --- | --- | --- |
| Warm-up | Badge groups | Sensor groups | 3 + 5 = 8 parts |
| Main | Red badges | Light sensors | 48 ÷ 8 × 3 = 18 |
| Transfer | Silver light sticks | Minutes watering | 35 ÷ 7 × 5 = 25 |

## 3. Review both skins once

Solve the rows independently before comparing with the draft. Check the two shares add to the total. Read a first-group and second-group example aloud for each world. Reject ambiguous units or pictures that give away the answer. Optional art prompt for ChatGPT follows.

> Make a single original landscape background using the approved reference for [Mint in Cloud Club / the greenhouse robot in Rooftop Rescue]. Keep the centre quiet for readable text. Keep all containers closed. No lettering, countable groups, timelines, equations or answer clues. Preserve character proportions, outfit and palette.

New artwork or wording needs separate integration and language review. Changing just the numbers uses the existing copy automatically.

## 4. Hand off the reviewed JSON to Codex

> Validate this draft against the Study Buddy ratio spine, independently check all 21 answers and preview both skins in all three languages. Append it as a new revision to src/content/ratios/weeks.json. Leave released rows unchanged. Show me the checks and any issues before publishing. [Paste reviewed JSON here.]

The [pack list](../src/content/ratios/weeks.json) is in delivery order. Keep unreviewed drafts outside the list. Publishing currently requires a code deployment. There is no automatic ChatGPT connection or parent upload screen.

For the developer, run `npm run check` and `npm run audit:learner`. In Storybook, try Learner/Daily with both copies. Verify first and last days, missing days, replays, rollover, opt-in and deletion with fictional data. Publish after review. If a draft fails, keep the last reviewed deployment in place. Never edit an attempted revision or send practice history to generation services.

## 5. Check the next return

Each browser profile moves forward after seven completed days. Gaps affect the streak. Replaying the same day earns no extra day. After the last published pack the app revisits that pack until new work arrives. A new pack starts on the next eligible practice day. Review the learner's experience before changing the difficulty. Record how long preparation took so we can decide which steps to automate.
