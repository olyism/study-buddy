import { shift, type History } from "./practice";
export const topics = [
  "Percentages",
  "Fractions",
  "Decimals",
  "Ratios and rates",
  "Algebra",
  "Geometry",
] as const;
export type Topic = (typeof topics)[number];
export const interests = {
  Basketball: "basketball",
  Gaming: "gaming",
  Music: "music",
  Shopping: "shopping",
  Art: "art",
};
export const avatars = ["🐨", "🦊", "🐼", "🐯", "🐸"];
export type Profile = {
  year: 7 | 8;
  avatar: string;
  interest: keyof typeof interests;
  goal: number;
};
export const defaultProfile: Profile = {
  year: 7,
  avatar: avatars[0],
  interest: "Basketball",
  goal: 2,
};
export type Mark = {
  topic: Topic;
  date: string;
  correct: boolean;
  skip: boolean;
  answer: number | null;
  question: string;
  solution: string;
};
export type Round = {
  started: string;
  mode: "Daily" | "Diagnostic" | Topic;
  marks: Mark[];
};
export type Study = { profile?: Profile; rounds?: Round[]; active?: Round };
export function evidence(h: History) {
  return [
    ...h.sessions.flatMap((s) =>
      s.attempts
        .filter((a) => a.mode !== "guided")
        .map((a) => ({
          topic: topics[0] as Topic,
          date: a.date,
          correct: a.outcome === "correct",
          skip: a.outcome === "skipped",
        })),
    ),
    ...[...(h.rounds ?? []), ...(h.active ? [h.active] : [])].flatMap(
      (r) => r.marks,
    ),
  ].sort((a, b) => a.date.localeCompare(b.date));
}
export function skills(rows: ReturnType<typeof evidence>) {
  return topics.map((topic) => {
    const attempts = rows.filter((a) => a.topic === topic);
    const recent = attempts.slice(-5);
    const hits = recent.filter((a) => a.correct).length;
    const level = !recent.length
      ? 0
      : !recent.at(-1)?.correct || hits * 2 < recent.length
        ? 1
        : recent.length >= 3 && hits / recent.length >= 0.8
          ? 3
          : 2;
    return {
      topic,
      level,
      count: attempts.length,
      hits,
      total: recent.length,
      last: recent.at(-1)?.date,
    };
  });
}
export function recommend(h: History, today: string) {
  const map = skills(evidence(h));
  const priority = (s: (typeof map)[number]) =>
    s.level === 1 ? 0 : !s.last ? 1 : s.last <= shift(today, -2) ? 2 : s.level;
  return map.sort((a, b) => priority(a) - priority(b) || a.count - b.count)[0]
    .topic;
}
export function question(h: History, today: string) {
  const { mode, marks } = h.active!;
  const topic =
    mode === "Diagnostic"
      ? topics[marks.length]
      : mode === "Daily"
        ? marks.at(-1)?.correct === false
          ? marks.at(-1)!.topic
          : recommend(h, h.active!.started ?? today)
        : mode;
  const p = h.profile ?? defaultProfile;
  const stat = skills(evidence(h)).find((x) => x.topic === topic)!;
  const hard =
    mode === "Diagnostic"
      ? p.year === 8
      : stat.level === 3 || (p.year === 8 && stat.level !== 1);
  const n = (stat.count % 13) + 3;
  const event = {
    Basketball: "basketball tournament",
    Gaming: "gaming convention",
    Music: "music festival",
    Shopping: "shopping night",
    Art: "art fair",
  }[p.interest];
  const item = {
    Basketball: "basketball",
    Gaming: "game",
    Music: "album",
    Shopping: "hoodie",
    Art: "sketchbook",
  }[p.interest];
  const make = (question: string, answer: number, solution: string) => ({
    topic,
    question,
    answer,
    solution,
  });
  if (stat.count % 2 === 1) {
    switch (topic) {
      case "Percentages": {
        const price = 20 * n,
          discount = hard ? 25 : 10;
        return make(
          `${item === "album" ? "An" : "A"} ${item} costs $${price}. After a ${discount}% discount, how many dollars do you pay?`,
          (n * (100 - discount)) / 5,
          `You pay ${100 - discount}% of the price. ${price} × ${100 - discount} ÷ 100 = ${(n * (100 - discount)) / 5}.`,
        );
      }
      case "Fractions": {
        const d = hard ? 6 : 4;
        return make(
          `You save 1/2 of $${n * d} for ${item === "album" ? "an" : "a"} ${item} and 1/${d} of the same total for snacks. How many dollars have you set aside altogether?`,
          n * (1 + d / 2),
          `One half equals ${d / 2}/${d}. Together that's ${1 + d / 2}/${d} of ${n * d}, or ${n * (1 + d / 2)}.`,
        );
      }
      case "Decimals": {
        const cents = hard ? 375 : 150;
        return make(
          `At the ${event}, ${n} friends each buy a drink for $${(cents / 100).toFixed(2)}. How many dollars in total?`,
          (n * cents) / 100,
          `Multiply in cents. ${n} × ${cents} = ${n * cents} cents, or $${((n * cents) / 100).toFixed(2)}.`,
        );
      }
      case "Ratios and rates": {
        const parts = hard ? 3 : 2;
        return make(
          `At the ${event}, the ratio of adults to students is ${parts} to 7. If ${n * parts} adults attend, how many students attend?`,
          7 * n,
          `One part is ${n * parts} ÷ ${parts} = ${n}. Seven parts give ${7 * n} students.`,
        );
      }
      case "Algebra": {
        const k = hard ? 4 : 1;
        return make(
          `Your ${event} points follow the rule P = ${hard ? "4" : ""}r + 5. What is P when r = ${n}?`,
          k * n + 5,
          `Replace r with ${n}. Work out ${k} × ${n} + 5 = ${k * n + 5}.`,
        );
      }
      case "Geometry": {
        const angle = n * 5;
        return hard
          ? make(
              `Two angles of a triangular ${event} sign are 60° and ${angle}°. How many degrees is the third?`,
              120 - angle,
              `Triangle angles total 180°. Subtract 60 and ${angle} to get ${120 - angle}°.`,
            )
          : make(
              `Two adjacent angles on the straight edge of the ${event} sign form a straight angle. One is ${angle}°. How many degrees is the other?`,
              180 - angle,
              `A straight angle is 180°. 180 − ${angle} = ${180 - angle}.`,
            );
      }
    }
  }
  switch (topic) {
    case "Percentages": {
      const price = n * 20,
        rate = hard ? 35 : 10;
      return make(
        `A ${event} pass costs $${price}. With ${rate}% off, how many dollars do you save?`,
        (price * rate) / 100,
        `Divide by 100, then multiply by ${rate}. ${price} × ${rate} ÷ 100 = ${(price * rate) / 100}.`,
      );
    }
    case "Fractions": {
      const d = hard ? 8 : 4,
        k = hard ? 5 : 1;
      return make(
        `At the ${event}, ${k}/${d} of ${n * d} tickets are sold. How many sold?`,
        n * k,
        `One part is ${n * d} ÷ ${d} = ${n}. Take ${k} parts to get ${k * n}.`,
      );
    }
    case "Decimals": {
      const price = n * 100 + 75,
        cost = hard ? 285 : 50;
      return make(
        `Your ${event} budget is $${(price / 100).toFixed(2)}. After spending $${(cost / 100).toFixed(2)}, how many dollars remain?`,
        (price - cost) / 100,
        `Use cents. ${price} − ${cost} = ${price - cost} cents, or $${((price - cost) / 100).toFixed(2)}.`,
      );
    }
    case "Ratios and rates": {
      return hard
        ? make(
            `For ${event}, red and blue badges are in the ratio 2 to 5. There are ${7 * n} badges. How many are blue?`,
            5 * n,
            `Split ${7 * n} into 7 parts of ${n}. Five parts make ${5 * n}.`,
          )
        : make(
            `Three ${event} tickets cost $${3 * n}. At the same rate, how many dollars for five?`,
            5 * n,
            `One costs $${3 * n} ÷ 3 = $${n}. Five cost $${5 * n}.`,
          );
    }
    case "Algebra": {
      const fee = hard ? 7 : 0;
      return make(
        `Each ${event} ticket costs x dollars. Solve for x if 3x${fee ? " + 7" : ""} = ${3 * n + fee}.`,
        n,
        `${fee ? "Subtract 7 from both sides. " : ""}Divide both sides by 3. x = ${3 * n} ÷ 3 = ${n}.`,
      );
    }
    case "Geometry": {
      return hard
        ? make(
            `A triangular ${event} flag has base ${n} cm and perpendicular height 8 cm. What is its area in cm²?`,
            4 * n,
            `Half the enclosing rectangle is ${n} × 8 ÷ 2 = ${4 * n} cm².`,
          )
        : make(
            `A rectangular ${event} poster measures ${n} cm by 8 cm. What is its perimeter in cm?`,
            2 * (n + 8),
            `Add all four sides. 2 × (${n} + 8) = ${2 * (n + 8)} cm.`,
          );
    }
  }
}
export function submit(
  h: History,
  today: string,
  value: number | null,
): History {
  const { answer, ...q } = question(h, today);
  const r = h.active!;
  const marks = [
    ...r.marks,
    {
      ...q,
      date: today,
      answer: value,
      correct: value === answer,
      skip: value === null,
    },
  ];
  return { ...h, active: { ...r, marks } };
}
export function size(r: Round) {
  return r.mode === "Diagnostic" ? 6 : 5;
}
export function week(h: History, today: string, index = 0) {
  const start = shift(
    today,
    -((new Date(today + "T00:00:00Z").getUTCDay() + 6) % 7) - 7 * index,
  );
  const within = (day?: string) =>
    !!day && day >= start && day <= shift(start, 6);
  const rows = evidence(h).filter((a) => within(a.date));
  const completed =
    (h.rounds ?? []).filter((r) => within(r.marks.at(-1)?.date)).length +
    h.sessions.filter((s) => within(s.attempts[3]?.date)).length;
  return { start, rows, completed, hits: rows.filter((a) => a.correct).length };
}

// A v1 record from the original lesson can omit every practice field.
export function validStudy(h: Study) {
  const p = h.profile;
  if (
    p !== undefined &&
    (!p ||
      ![7, 8].includes(p.year) ||
      !avatars.includes(p.avatar) ||
      !Object.keys(interests).includes(p.interest) ||
      ![1, 2, 3, 5, 7].includes(p.goal))
  )
    return false;
  function validRound(r: Round, finished: boolean) {
    return (
      !!r &&
      typeof r.started === "string" &&
      ["Daily", "Diagnostic", ...topics].includes(r.mode) &&
      Array.isArray(r.marks) &&
      (finished ? r.marks.length === size(r) : r.marks.length <= size(r)) &&
      r.marks.every(
        (m) =>
          m &&
          topics.includes(m.topic) &&
          typeof m.date === "string" &&
          typeof m.correct === "boolean" &&
          typeof m.skip === "boolean" &&
          typeof m.solution === "string" &&
          typeof m.question === "string" &&
          (m.answer === null || Number.isFinite(m.answer)),
      )
    );
  }
  return (
    (h.active === undefined || validRound(h.active, false)) &&
    (h.rounds === undefined ||
      (Array.isArray(h.rounds) && h.rounds.every((r) => validRound(r, true))))
  );
}
