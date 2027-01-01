import { translator } from "../i18n/messages";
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
type Variant = { interest: Profile["interest"]; count: number; hard: boolean };
export type Mark = {
  variant?: Variant;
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
export function question(h: History, today: string, tr = translator("en-AU")) {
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
  return renderQuestion(
    topic,
    { interest: p.interest, count: stat.count, hard },
    tr,
  );
}

export function review(mark: Mark, tr: ReturnType<typeof translator>) {
  if (!mark.variant) return mark;
  const original = renderQuestion(
    mark.topic,
    mark.variant,
    translator("en-AU"),
  );
  // A future change to the generator must not rewrite a past question.
  if (
    original.question !== mark.question ||
    original.solution !== mark.solution
  )
    return mark;
  return renderQuestion(mark.topic, mark.variant, tr);
}

function renderQuestion(
  topic: Topic,
  variant: Variant,
  tr: ReturnType<typeof translator>,
) {
  const { interest, count, hard } = variant;
  const n = (count % 13) + 3;
  const event = {
    Basketball: "basketball tournament",
    Gaming: "gaming convention",
    Music: "music festival",
    Shopping: "shopping night",
    Art: "art fair",
  }[interest];
  const item = {
    Basketball: "basketball",
    Gaming: "game",
    Music: "album",
    Shopping: "hoodie",
    Art: "sketchbook",
  }[interest];
  const make = (question: string, answer: number, solution: string) => ({
    topic,
    variant,
    question,
    answer,
    solution,
  });
  if (count % 2 === 1) {
    switch (topic) {
      case "Percentages": {
        const price = 20 * n,
          discount = hard ? 25 : 10;
        return make(
          tr(
            "{article} {item} costs ${price}. After a {discount}% discount, how many dollars do you pay?",
            {
              article: item === "album" ? "An" : "A",
              item: tr.content(item),
              price,
              discount,
            },
          ),
          (n * (100 - discount)) / 5,
          tr(
            "You pay {paidPercent}% of the price. {price} × {multiplier} ÷ 100 = {total}.",
            {
              paidPercent: 100 - discount,
              price,
              multiplier: 100 - discount,
              total: (n * (100 - discount)) / 5,
            },
          ),
        );
      }
      case "Fractions": {
        const d = hard ? 6 : 4;
        return make(
          tr(
            "You save 1/2 of ${budget} for {article} {item} and 1/{d} of the same total for snacks. How many dollars have you set aside altogether?",
            {
              budget: n * d,
              article: item === "album" ? "an" : "a",
              item: tr.content(item),
              d,
            },
          ),
          n * (1 + d / 2),
          tr(
            "One half equals {half}/{d}. Together that's {numerator}/{d} of {total}, or {saved}.",
            {
              half: d / 2,
              d,
              numerator: 1 + d / 2,
              total: n * d,
              saved: n * (1 + d / 2),
            },
          ),
        );
      }
      case "Decimals": {
        const cents = hard ? 375 : 150;
        return make(
          tr(
            "At the {event}, {n} friends each buy a drink for ${price}. How many dollars in total?",
            { event: tr.content(event), n, price: (cents / 100).toFixed(2) },
          ),
          (n * cents) / 100,
          tr(
            "Multiply in cents. {n} × {cents} = {total} cents, or ${dollars}.",
            {
              n,
              cents,
              total: n * cents,
              dollars: ((n * cents) / 100).toFixed(2),
            },
          ),
        );
      }
      case "Ratios and rates": {
        const parts = hard ? 3 : 2;
        return make(
          tr(
            "At the {event}, the ratio of adults to students is {parts} to 7. If {adults} adults attend, how many students attend?",
            { event: tr.content(event), parts, adults: n * parts },
          ),
          7 * n,
          tr(
            "One part is {adults} ÷ {parts} = {n}. Seven parts give {students} students.",
            { adults: n * parts, parts, n, students: 7 * n },
          ),
        );
      }
      case "Algebra": {
        const k = hard ? 4 : 1;
        return make(
          tr(
            "Your {event} points follow the rule P = {coefficient}r + 5. What is P when r = {n}?",
            { event: tr.content(event), coefficient: hard ? "4" : "", n },
          ),
          k * n + 5,
          tr("Replace r with {n}. Work out {k} × {n} + 5 = {points}.", {
            n,
            k,
            points: k * n + 5,
          }),
        );
      }
      case "Geometry": {
        const angle = n * 5;
        return hard
          ? make(
              tr(
                "Two angles of a triangular {event} sign are 60° and {angle}°. How many degrees is the third?",
                { event: tr.content(event), angle },
              ),
              120 - angle,
              tr(
                "Triangle angles total 180°. Subtract 60 and {angle} to get {degrees}°.",
                { angle, degrees: 120 - angle },
              ),
            )
          : make(
              tr(
                "Two adjacent angles on the straight edge of the {event} sign form a straight angle. One is {angle}°. How many degrees is the other?",
                { event: tr.content(event), angle },
              ),
              180 - angle,
              tr("A straight angle is 180°. 180 − {angle} = {degrees}.", {
                angle,
                degrees: 180 - angle,
              }),
            );
      }
    }
  }
  switch (topic) {
    case "Percentages": {
      const price = n * 20,
        rate = hard ? 35 : 10;
      return make(
        tr(
          "A {event} pass costs ${price}. With {rate}% off, how many dollars do you save?",
          { event: tr.content(event), price, rate },
        ),
        (price * rate) / 100,
        tr(
          "Divide by 100, then multiply by {rate}. {price} × {rate} ÷ 100 = {saved}.",
          { rate, price, saved: (price * rate) / 100 },
        ),
      );
    }
    case "Fractions": {
      const d = hard ? 8 : 4,
        k = hard ? 5 : 1;
      return make(
        tr(
          "At the {event}, {k}/{d} of {tickets} tickets are sold. How many sold?",
          {
            event: tr.content(event),
            k,
            d,
            tickets: n * d,
          },
        ),
        n * k,
        tr("One part is {tickets} ÷ {d} = {n}. Take {k} parts to get {sold}.", {
          tickets: n * d,
          d,
          n,
          k,
          sold: k * n,
        }),
      );
    }
    case "Decimals": {
      const price = n * 100 + 75,
        cost = hard ? 285 : 50;
      return make(
        tr(
          "Your {event} budget is ${budget}. After spending ${spent}, how many dollars remain?",
          {
            event: tr.content(event),
            budget: (price / 100).toFixed(2),
            spent: (cost / 100).toFixed(2),
          },
        ),
        (price - cost) / 100,
        tr("Use cents. {price} − {cost} = {remaining} cents, or ${dollars}.", {
          price,
          cost,
          remaining: price - cost,
          dollars: ((price - cost) / 100).toFixed(2),
        }),
      );
    }
    case "Ratios and rates": {
      return hard
        ? make(
            tr(
              "For {event}, red and blue badges are in the ratio 2 to 5. There are {total} badges. How many are blue?",
              { event: tr.content(event), total: 7 * n },
            ),
            5 * n,
            tr("Split {total} into 7 parts of {n}. Five parts make {blue}.", {
              total: 7 * n,
              n,
              blue: 5 * n,
            }),
          )
        : make(
            tr(
              "Three {event} tickets cost ${price}. At the same rate, how many dollars for five?",
              { event: tr.content(event), price: 3 * n },
            ),
            5 * n,
            tr("One costs ${price} ÷ 3 = ${n}. Five cost ${total}.", {
              price: 3 * n,
              n,
              total: 5 * n,
            }),
          );
    }
    case "Algebra": {
      const fee = hard ? 7 : 0;
      return make(
        tr(
          "Each {event} ticket costs x dollars. Solve for x if 3x{fee} = {total}.",
          {
            event: tr.content(event),
            fee: fee ? " + 7" : "",
            total: 3 * n + fee,
          },
        ),
        n,
        tr("{firstStep}Divide both sides by 3. x = {subtotal} ÷ 3 = {n}.", {
          firstStep: fee ? tr("Subtract 7 from both sides. ") : "",
          subtotal: 3 * n,
          n,
        }),
      );
    }
    case "Geometry": {
      return hard
        ? make(
            tr(
              "A triangular {event} flag has base {n} cm and perpendicular height 8 cm. What is its area in cm²?",
              { event: tr.content(event), n },
            ),
            4 * n,
            tr("Half the enclosing rectangle is {n} × 8 ÷ 2 = {area} cm².", {
              n,
              area: 4 * n,
            }),
          )
        : make(
            tr(
              "A rectangular {event} poster measures {n} cm by 8 cm. What is its perimeter in cm?",
              { event: tr.content(event), n },
            ),
            2 * (n + 8),
            tr("Add all four sides. 2 × ({n} + 8) = {perimeter} cm.", {
              n,
              perimeter: 2 * (n + 8),
            }),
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
          (!m.variant ||
            (Object.hasOwn(interests, m.variant.interest) &&
              Number.isSafeInteger(m.variant.count) &&
              typeof m.variant.hard === "boolean")) &&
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
