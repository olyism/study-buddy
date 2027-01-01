import { shift } from "./practice";
import { split, type Split } from "./ratio";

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
  const [a, b, share, c, d, last] = [
    [2, 5, 6, 5, 4, 4],
    [3, 4, 5, 2, 3, 6],
    [2, 3, 8, 4, 5, 5],
    [3, 5, 4, 3, 2, 7],
    [4, 5, 6, 3, 4, 8],
    [2, 4, 9, 5, 3, 6],
    [2, 7, 5, 4, 3, 9],
  ][index % 7];
  const make = (x: number, y: number, m: number, target: number): Split => ({
    parts: [x, y],
    total: (x + y) * m,
    target,
  });
  const parts = make(a, b, share, 1),
    transfer = make(c, d, last, 0);
  const count = split(parts).count;
  const answer = split(transfer).key;
  const choices = (values: number[]) =>
    values.slice(index % 3).concat(values.slice(0, index % 3));
  return [
    { item: parts, key: count, options: choices([b, count, a * b]) },
    { item: parts, key: split(parts).key, options: [] },
    {
      item: transfer,
      key: answer,
      options: choices([last * d, answer, answer + (c > d ? last : -last)]),
    },
  ];
}
