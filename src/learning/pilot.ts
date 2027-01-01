import { translator } from "../i18n/messages";
import { locales } from "../i18n/locales";
export const skill = "math.ratio.split-total@1";
export const mapping = {
  skill,
  syllabus: "NSW Mathematics K–10 (2022)",
  outcome: "MA4-RAT-C-01",
  status: "partial, awaiting review",
};
export const tasks = {
  badges: {
    id: "badges@1",
    title: "How many are blue?",
    question:
      "There are 42 tour badges in total. The ratio of red to blue badges is 2 to 5.",
    unit: "blue badges",
    key: 30,
    hint: "What does 42 count?",
    working: "Seven equal shares of 6 badges give 5 × 6 = 30 blue badges.",
  },
  rehearsal: {
    id: "rehearsal@1",
    title: "How long is warm-up?",
    question:
      "You have 32 minutes for rehearsal. The ratio of warm-up time to practice time is 3 to 5.",
    unit: "minutes",
    key: 12,
    hint: "Which activities are included in the 32 minutes?",
    working:
      "Eight equal shares of 4 minutes give 3 × 4 = 12 minutes for warm-up.",
  },
} as const;
type Task = keyof typeof tasks;
type Attempt = {
  task: Task;
  version: string;
  response: number | null;
  hint: boolean;
  initiation: "chosen" | "invited";
  method: "unknown";
  accessAids: "unknown";
};
export const plans = ["Check together", "Offer help", "Leave space"] as const;
type Plan = (typeof plans)[number];
type Pilot = {
  scene: "choose" | "question" | "result" | "invite" | "review" | "done";
  task: Task;
  hint: boolean;
  attempts: Attempt[];
  include: Record<Task, boolean>;
  revision: number;
  approval?: { recipient: "parent"; revision: number; text: string };
  plan?: Plan;
  after?: Plan;
};
export function start(): Pilot {
  return {
    scene: "choose",
    task: "badges",
    hint: false,
    attempts: [],
    include: { badges: true, rehearsal: true },
    revision: 0,
  };
}
export function observed(s: Pilot, t: Task) {
  return s.attempts.filter((a) => a.task === t).at(-1)?.response != null;
}

function describe(s: Pilot, t: Task, tr: ReturnType<typeof translator>) {
  const tries = s.attempts.filter((a) => a.task === t);
  const last = tries.at(-1);
  if (!s.include[t] || !last || last.response === null) return;
  const help = last.hint ? tr("with a hint") : tr("without a hint");
  const outcome =
    last.response === tasks[t].key
      ? tr("found {answer} {unit} {help}", {
          answer: last.response,
          unit: tr(tasks[t].unit),
          help,
        })
      : tr("tried the {task} split {help} but the answer didn’t match", {
          task: t === "badges" ? tr("badge") : tr("rehearsal"),
          help,
        });
  return (tries.length > 1 ? tr("retried and ") : "") + outcome;
}
export function draft(s: Pilot, tr = translator("en-AU")) {
  const a = describe(s, "badges", tr),
    b = describe(s, "rehearsal", tr);
  if (!a && !b) return;
  const evidence =
    a && b
      ? tr("They {a}, then {b} four days later after an invitation.", { a, b })
      : a
        ? tr("They {a}.", { a })
        : tr("After an invitation, they {b}.", { b: b! });
  const t = b ? "rehearsal" : "badges";
  const last = s.attempts.filter((x) => x.task === t).at(-1)!;
  const support = last.hint || last.response !== tasks[t].key;
  return (
    evidence +
    tr(" We haven’t seen how they worked it out. ") +
    (support
      ? tr("Offer to draw equal shares together.")
      : tr("Let them try the next one first and stay nearby if they ask."))
  );
}
export function parentView(s: Pilot) {
  const approved = s.approval;
  const note =
    s.plan &&
    approved?.recipient === "parent" &&
    approved.revision === s.revision &&
    approved.text === draft(s)
      ? approved.text
      : undefined;
  return {
    update: "We worked on ratios.",
    plan: s.plan,
    note,
    // Only translate after checking the approved English snapshot and revision.
    translatedNotes: note
      ? Object.fromEntries(locales.map((l) => [l, draft(s, translator(l))]))
      : undefined,
    after: note ? s.after : undefined,
  };
}
type Action =
  | "choose"
  | "pass"
  | "hint"
  | "retry"
  | "later"
  | "accept"
  | "review"
  | "approve"
  | "private"
  | "reset"
  | { answer: number | null }
  | { toggle: Task }
  | { plan: Plan };
export function move(s: Pilot, event: Action): Pilot {
  if (event === "reset") return start();
  if (event === "pass" && (s.scene === "choose" || s.scene === "invite"))
    return { ...s, scene: "done" };
  if (event === "choose" && s.scene === "choose")
    return { ...s, scene: "question" };
  if (event === "hint" && s.scene === "question") return { ...s, hint: true };
  if (event === "retry" && s.scene === "result")
    return { ...s, scene: "question" };
  if (event === "later" && s.scene === "result" && s.task === "badges")
    return { ...s, scene: "invite" };
  if (event === "accept" && s.scene === "invite")
    return { ...s, task: "rehearsal", hint: false, scene: "question" };
  if (event === "review" && s.scene === "result" && s.task === "rehearsal")
    return {
      ...s,
      scene:
        observed(s, "badges") || observed(s, "rehearsal") ? "review" : "done",
    };
  if (event === "private")
    return {
      ...s,
      approval: undefined,
      after: undefined,
      revision: s.revision + 1,
    };
  if (event === "approve" && s.scene === "review") {
    const text = draft(s);
    if (text)
      return {
        ...s,
        approval: { recipient: "parent", text, revision: s.revision },
      };
  }
  if (typeof event === "object") {
    if ("plan" in event)
      return !s.plan
        ? { ...s, plan: event.plan }
        : parentView(s).note
          ? { ...s, after: event.plan }
          : s;
    if ("toggle" in event && s.scene === "review")
      return {
        ...move(s, "private"),
        include: { ...s.include, [event.toggle]: !s.include[event.toggle] },
      };
    if ("answer" in event && s.scene === "question") {
      const response = event.answer;
      if (response !== null && (!Number.isFinite(response) || response < 0))
        return s;
      const item: Attempt = {
        response,
        task: s.task,
        version: tasks[s.task].id,
        hint: s.hint,
        initiation: s.task === "badges" ? "chosen" : "invited",
        method: "unknown",
        accessAids: "unknown",
      };
      return { ...s, scene: "result", attempts: [...s.attempts, item] };
    }
  }
  return s;
}
