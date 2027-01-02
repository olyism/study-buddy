import { dailySet, qualifies, readDays, type Try } from "./daily";
import { practiceDay } from "../content/ratios/weeks";
import { validAnswer } from "./ratio";

export function evidence(
  date: string,
  index: number,
  replay: boolean,
  tries: Try[][],
) {
  const { pack, skills, day, revisionPractice } = practiceDay(index);
  if (!qualifies(tries)) throw Error("Incomplete practice");
  return {
    date,
    index: practiceDay(index).index,
    pack,
    day,
    replay: replay || revisionPractice,
    items: dailySet(index).map(({ key }, i) => ({
      id: pack + "/" + day + "/" + (i + 1),
      skill: skills[i],
      attempts: tries[i].map(({ response, hint }, n) => ({
        response,
        hint,
        retry: n > 0,
        outcome:
          response === null
            ? "skip"
            : response === key
              ? "correct"
              : "incorrect",
      })),
    })),
  };
}
export type Entry = ReturnType<typeof evidence>;
export function readHistory(raw: string | null): Entry[] | null {
  if (raw === null) return null;
  const records: Entry[] = JSON.parse(raw);
  if (!Array.isArray(records) || records.length > 14)
    throw Error("Unknown history");
  return records.map((record) => {
    const { date, index, replay, items } = record;
    readDays(JSON.stringify([date]));
    if (typeof replay !== "boolean") throw Error("Invalid replay");
    const tries = items.map((item) =>
      item.attempts.map(({ response, hint }) => {
        if (
          (response !== null && !validAnswer(response)) ||
          typeof hint !== "boolean"
        )
          throw Error("Invalid response");
        return { response, hint };
      }),
    );
    const checked = evidence(date, index, replay, tries);
    if (JSON.stringify(checked) !== JSON.stringify(record))
      throw Error("Unrecognised revision");
    return checked;
  });
}
