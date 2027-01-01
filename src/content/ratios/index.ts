import { split, type Split } from "../../learning/ratio";
import type { PlainMessage } from "../../i18n/messages";

export type Item = Split & {
  readonly id: `${string}@${number}`;
  readonly title: PlainMessage;
  readonly question: PlainMessage;
  readonly hint: PlainMessage;
  readonly working: PlainMessage;
  readonly unit: PlainMessage;
  readonly label: PlainMessage;
  readonly noun: PlainMessage;
  readonly heading: PlainMessage;
  readonly shares: PlainMessage;
};
export const skill = "math.ratio.split-total@1";
export const mapping = {
  skill,
  syllabus: "NSW Mathematics K–10 (2022)",
  outcome: "MA4-RAT-C-01",
  status: "partial, awaiting review",
};
const pair = {
  badges: {
    id: "badges@1",
    title: "How many are blue?",
    question:
      "There are 42 tour badges in total. The ratio of red to blue badges is 2 to 5.",
    unit: "blue badges",
    parts: [2, 5],
    total: 42,
    target: 1,
    label: "Tour badges",
    noun: "badge",
    heading: "The merch desk",
    shares: "2 red shares + 5 blue shares",
    hint: "What does 42 count?",
    working: "Seven equal shares of 6 badges give 5 × 6 = 30 blue badges.",
  },
  rehearsal: {
    id: "rehearsal@1",
    title: "How long is warm-up?",
    question:
      "You have 32 minutes for rehearsal. The ratio of warm-up time to practice time is 3 to 5.",
    unit: "minutes",
    parts: [3, 5],
    total: 32,
    target: 0,
    label: "Rehearsal",
    noun: "rehearsal",
    heading: "Dance rehearsal",
    shares: "3 warm-up shares + 5 practice shares",
    hint: "Which activities are included in the 32 minutes?",
    working:
      "Eight equal shares of 4 minutes give 3 × 4 = 12 minutes for warm-up.",
  },
} as const satisfies Record<string, Item>;

export const lesson = {
  id: "split-total@1",
  skill,
  order: ["badges", "rehearsal"],
  policy: "recorded",
} as const;
export type Task = (typeof lesson.order)[number];
function release<T extends Item>(item: T) {
  Object.freeze(item.parts);
  return Object.freeze({ ...item, key: split(item).key });
}
export const tasks = Object.freeze({
  badges: release(pair.badges),
  rehearsal: release(pair.rehearsal),
});

// Never change the default for unversioned sessions. Future packs get their own explicit selection.
export function catalogue(items: readonly Item[]) {
  const revisions = new Map<string, Item>();
  for (const item of items) {
    if (
      revisions.has(item.id) ||
      !/^.+@[1-9]\d*$/.test(item.id) ||
      !item.unit.trim()
    )
      throw new Error("Invalid ratio revision");
    revisions.set(item.id, release(item));
  }
  return (task: Task, version: string) =>
    version.startsWith(task + "@") ? revisions.get(version) : undefined;
}
export const resolveItem = catalogue(Object.values(tasks));
