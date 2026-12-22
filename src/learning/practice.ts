import { paths, quiz, type Item } from "../content/items";
import { matches, review, type Response } from "./lesson";

export type Skill = 0 | 1 | 2 | 3;
export const skills: Skill[] = [0, 1, 2, 3];
type Mode = "independent" | "delayed" | "guided";
type Problem = {
  id: string;
  version: 1;
  skill: Skill;
  mode: Mode;
  item: Item;
  parameters: { base: number; rate: number };
  solution: string;
};
export type Attempt = Problem & {
  date: string;
  response: Response;
  helpShown: boolean;
  outcome: "correct" | "missed" | "skipped";
};
export type Session = {
  id: string;
  date: string;
  attempts: Attempt[];
  current: Problem;
  checking: boolean;
};
export type History = import("./study").Study & {
  version: 1;
  sessions: Session[];
};
export const empty: History = { version: 1, sessions: [] };

export function sydneyDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-AU", {
    timeZone: "Australia/Sydney",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  return ["year", "month", "day"]
    .map((type) => parts.find((p) => p.type === type)!.value)
    .join("-");
}
export function shift(day: string, n: number) {
  const date = new Date(day + "T00:00:00Z");
  date.setUTCDate(date.getUTCDate() + n);
  return date.toISOString().slice(0, 10);
}

const products = [
  "backpack",
  "skateboard",
  "hoodie",
  "keyboard",
  "guitar",
  "bike",
  "headset",
  "watch",
  "scooter",
  "camera",
  "tent",
];
// Multiples of 20 give exact whole-dollar amounts even for 5% increments.
export function variant(
  index: number,
  skill: Skill,
  mode: Mode,
  hard = false,
): Problem {
  const base = 20 * (3 + ((index * 7) % 23) + 23 * Math.floor(index / 207));
  const rate = (hard ? [15, 35, 45, 25] : [20, 10, 30, 25, 15])[
    index % (hard ? 4 : 5)
  ];
  const factor = skill === 0 ? rate : skill === 3 ? 100 + rate : 100 - rate;
  const amount = (base * factor) / 100;
  const product = products[index % products.length];
  const reverse = skill >= 2;
  const prompt = [
    `A ${product} costs $${base}. How much is a ${rate}% deposit?`,
    `A $${base} ${product} is ${rate}% off. What’s the sale price?`,
    `A ${product} costs $${amount} after a ${rate}% discount. What was the original price?`,
    `A ${product} now costs $${amount} after a ${rate}% price rise. What was the original price?`,
  ][skill];
  const item: Item = { prompt, answer: reverse ? base : amount };
  if (mode !== "guided" && skill === 1)
    item.groups = [
      {
        label: "What percentage do you pay?",
        options: [rate + "%", factor + "%", "100%"],
        correct: 1,
      },
    ];
  if (mode !== "guided" && reverse)
    item.groups = [
      {
        label: "Which amount represents 100%?",
        options: ["The new price", "The original price"],
        correct: 1,
      },
      {
        label: "How would you calculate it?",
        options: [
          `${amount} × ${factor / 100}`,
          `${amount} ÷ ${factor / 100}`,
          `${amount} ÷ ${rate / 100}`,
        ],
        correct: 1,
      },
    ];
  // Rotate distractors so position alone never gives away the method.
  item.groups?.forEach((group, i) => {
    const offset = (Math.floor(index / 4) + index + i) % group.options.length;
    group.options = [
      ...group.options.slice(offset),
      ...group.options.slice(0, offset),
    ];
    group.correct =
      (group.correct + group.options.length - offset) % group.options.length;
  });
  return {
    id: `practice-${index}`,
    version: 1,
    skill,
    mode,
    item,
    parameters: { base, rate },
    solution: reverse
      ? `The new price is ${factor}% of the original. $${amount} ÷ ${factor / 100} = $${base}.`
      : `${skill === 1 ? "You pay" : "The deposit is"} ${factor}% of $${base}. $${base} × ${factor / 100} = $${amount}.`,
  };
}

function opener(skill: Skill, mode: Mode): Problem {
  const guided = mode === "guided";
  const { check, solution } = paths[skill];
  const [base, rate] = (
    guided
      ? [
          [85, 20],
          [80, 25],
          [72, 25],
          [80, 10],
        ]
      : [
          [70, 20],
          [90, 20],
          [60, 20],
        ]
  )[skill];
  return {
    id: `intro-${mode}-${skill}`,
    version: 1,
    skill,
    mode,
    item: guided ? check : quiz[skill],
    solution: guided ? solution : paths[skill].example,
    parameters: { base, rate },
  };
}

export function due(history: History, date: string) {
  const latest = new Map<Skill, Attempt>();
  for (const s of history.sessions) {
    for (const a of s.attempts) {
      if (a.mode === "guided") latest.set(a.skill, a);
      if (a.mode === "delayed") latest.delete(a.skill);
    }
  }
  return [...latest.values()]
    .filter((a) => a.date <= shift(date, -2))
    .sort((a, b) => a.date.localeCompare(b.date))[0]?.skill;
}

export function begin(history: History, date: string): History {
  const last = history.sessions.at(-1);
  if (last && last.attempts.length < 4) return history;
  const target = due(history, date);
  const index = history.sessions.length * 4;
  const current = last
    ? variant(
        index,
        target ?? 0,
        target === undefined ? "independent" : "delayed",
      )
    : opener(0, "independent");
  return {
    ...history,
    sessions: [
      ...history.sessions,
      { id: `${date}-${index}`, date, attempts: [], current, checking: false },
    ],
  };
}

function focusFor(attempts: Attempt[]): Skill {
  const missed = attempts
    .filter((a) => a.outcome !== "correct")
    .map((a) => a.skill);
  return missed.length ? (Math.min(...missed) as Skill) : 3;
}
export function record(
  history: History,
  response: Response,
  date: string,
): History {
  const s = history.sessions.at(-1)!;
  if (s.attempts.length >= 4) return history;
  const q = s.current;
  const attempt: Attempt = {
    ...q,
    date,
    response,
    helpShown: q.mode === "guided",
    outcome:
      response === null
        ? "skipped"
        : matches(q.item, response)
          ? "correct"
          : "missed",
  };
  const attempts = [...s.attempts, attempt];
  const n = attempts.length;
  let current = q;
  if (n < 4) {
    const first = attempts[0];
    const passed = first.outcome === "correct";
    const delayed = first.mode === "delayed";
    // After a delayed check, step down one prerequisite or move up one level.
    const skill: Skill =
      n === 3
        ? focusFor(attempts)
        : !delayed
          ? (n as Skill)
          : (Math.min(
              3,
              Math.max(0, first.skill + (passed ? 1 : -1)) + n - 1,
            ) as Skill);
    const mode = n === 3 ? "guided" : "independent";
    current =
      history.sessions.length === 1
        ? opener(skill, mode)
        : variant(
            (history.sessions.length - 1) * 4 + n,
            skill,
            mode,
            delayed && passed && n < 3,
          );
  }
  return replaceLast(history, { ...s, current, attempts });
}
export function replaceLast(history: History, session: Session): History {
  return { ...history, sessions: [...history.sessions.slice(0, -1), session] };
}
export function snapshot(history: History) {
  const s = history.sessions.at(-1);
  const attempts = s?.attempts ?? [];
  const focus = focusFor(attempts.slice(0, 3));
  const base = paths[focus];
  const marks = skills.map((skill) =>
    attempts.some(
      (a) =>
        a.skill === skill && a.mode !== "guided" && a.outcome === "correct",
    ),
  );
  const observation =
    history.sessions.length === 1
      ? review(attempts.map((a) => a.response)).observation
      : null;
  const example =
    focus === 3 && history.sessions.length > 1
      ? "A 20% price rise makes the new price 120% of the original. If the new price is $72, divide by 1.2 to get $60."
      : base.example;
  return {
    marks,
    focus,
    observation,
    path: {
      ...base,
      example,
      check: s?.current.item ?? base.check,
      solution: s?.current.solution ?? base.solution,
      next:
        history.sessions.length <= 1
          ? base.next
          : [
              "Try breaking a percentage into smaller parts.",
              "Subtract the discount from 100% before multiplying.",
              "Check by applying the discount to your original price.",
              "Check by adding the increase to your original price.",
            ][focus],
    },
    outcome: attempts[3]?.outcome ?? "skipped",
  };
}

export function weekly(history: History, today: string, previous = false) {
  const monday = shift(
    today,
    -((new Date(today + "T00:00:00Z").getUTCDay() + 6) % 7) -
      (previous ? 7 : 0),
  );
  const sunday = shift(monday, 6);
  const within = (a: Attempt) => a.date >= monday && a.date <= sunday;
  const attempts = history.sessions.flatMap((s) => s.attempts).filter(within);
  const completed = attempts.filter((a) => a.mode === "guided").length;
  const tally = (rows: Attempt[]) => ({
    correct: rows.filter((a) => a.outcome === "correct").length,
    total: rows.length,
    skipped: rows.filter((a) => a.outcome === "skipped").length,
  });
  const bySkill = skills.map((skill) =>
    tally(
      attempts.filter((a) => a.skill === skill && a.mode === "independent"),
    ),
  );
  const delayed = attempts.filter((a) => a.mode === "delayed");
  const guided = attempts.filter((a) => a.mode === "guided");
  const target =
    guided.at(-1)?.skill ??
    attempts.findLast((a) => a.outcome !== "correct")?.skill ??
    attempts.at(-1)?.skill ??
    0;
  return {
    monday,
    sunday,
    completed,
    bySkill,
    delayed: tally(delayed),
    delayedSkills: skills.map((skill) =>
      tally(delayed.filter((a) => a.skill === skill)),
    ),
    guided: tally(guided),
    total: attempts.length,
    target,
    skipped: tally(attempts).skipped,
  };
}
