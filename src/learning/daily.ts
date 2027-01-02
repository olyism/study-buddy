import { shift } from "./practice";
import { practiceDay } from "../content/ratios/weeks";
import { split } from "./ratio";

export function localDay(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}
export function readDays(raw: string | null): string[] {
  if (!raw) return [];
  const dates: unknown = JSON.parse(raw);
  if (
    !Array.isArray(dates) ||
    !dates.every(
      (d) =>
        typeof d === "string" &&
        /^\d{4}-\d{2}-\d{2}$/.test(d) &&
        shift(d, 0) === d,
    )
  )
    throw Error("Invalid dates");
  return [...new Set<string>(dates)].sort();
}
export function calendar(days: string[], today: string) {
  const set = new Set(days);
  const monday = shift(
    today,
    -((new Date(today + "T12:00Z").getUTCDay() + 6) % 7),
  );
  let streak = 0;
  let cursor = set.has(today) ? today : shift(today, -1);
  while (set.has(cursor)) {
    streak++;
    cursor = shift(cursor, -1);
  }
  return {
    streak,
    week: Array.from({ length: 7 }, (_, i) => shift(monday, i)),
    complete: set.has(today),
  };
}

// Practice is separate from the paired assessment. A retry never replaces the first try.
export type Try = { response: number | null; hint: boolean };
export function qualifies(tries: Try[][]) {
  return (
    tries.length === 3 &&
    tries.every((t) => t.length > 0) &&
    tries.some((t) => t.some((a) => a.response !== null))
  );
}
export function dailySet(index: number) {
  const { main: parts, transfer } = practiceDay(index);
  const [a, b] = parts.parts;
  const count = split(parts).count;
  const { key: answer, share } = split(transfer);
  const other = transfer.total - answer;
  const choices = (values: number[]) =>
    values.slice(index % 3).concat(values.slice(0, index % 3));
  return [
    {
      item: parts,
      key: count,
      options: choices([b, count, a * b === count || a * b === b ? a : a * b]),
    },
    { item: parts, key: split(parts).key, options: [] },
    {
      item: transfer,
      key: answer,
      options: choices([
        other,
        answer,
        answer > other || answer === share
          ? answer + share === other
            ? answer + 2 * share
            : answer + share
          : answer - share,
      ]),
    },
  ];
}
