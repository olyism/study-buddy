import weeks from "./weeks.json";
import { skill } from "./index";
import { countParts, validateSpine } from "./spine";
import { split } from "../../learning/ratio";

function problem(row: number[]) {
  const [a, b, total, target] = row;
  const item = { parts: [a, b], total, target };
  split(item);
  if (row.length !== 4 || a === b || a + b > 12 || total > 999)
    throw Error(
      "Use two unequal groups, at most 12 parts and a three-digit total or smaller",
    );
  return item;
}

export function validateWeeks(packs = weeks) {
  const known = validateSpine(),
    ids = new Set<string>();
  if (!packs.length) throw Error("Missing practice pack");
  for (const pack of packs) {
    if (
      !/^[a-z0-9-]+@[1-9]\d*$/.test(pack.id) ||
      ids.has(pack.id) ||
      pack.days.length !== 7 ||
      pack.skills.length !== 3 ||
      pack.skills.some(
        (id, i) => !known.has(id) || id !== (i === 0 ? countParts : skill),
      )
    )
      throw Error("Invalid pack or skill sequence: " + pack.id);
    ids.add(pack.id);
    for (const day of pack.days) {
      if (day.length !== 2) throw Error("Expected main and transfer problems");
      day.forEach(problem);
    }
  }
}
validateWeeks();

export function practiceDay(index: number) {
  if (!Number.isSafeInteger(index) || index < 0)
    throw Error("Invalid practice day");
  const week = Math.floor(index / 7);
  const pack = weeks[Math.min(week, weeks.length - 1)];
  const offset = index % 7;
  const [main, transfer] = pack.days[offset].map(problem);
  return {
    index: Math.min(week, weeks.length - 1) * 7 + offset,
    pack: pack.id,
    skills: pack.skills,
    day: offset + 1,
    revisionPractice: week >= weeks.length,
    main,
    transfer,
  };
}
