import { quiz, paths, type Item } from "../content/items";
export type Response = { value: number; choices: number[] } | null;
export function matches(item: Item, response: Response) {
  return (
    response !== null &&
    response.value === item.answer &&
    (item.groups ?? []).every(
      (group, i) => response.choices[i] === group.correct,
    )
  );
}
export function review(answers: Response[]) {
  const marks = quiz.map((q, i) => matches(q, answers[i] ?? null));
  const focus = marks.indexOf(false) === -1 ? 3 : marks.indexOf(false);
  const response = answers[focus];
  const observation =
    focus === 1 && response?.value === 18 && response.choices[0] === 0
      ? "discount"
      : focus === 2 &&
          response?.value === 57.6 &&
          response.choices[0] === 0 &&
          response.choices[1] === 0
        ? "base"
        : null;
  const check = answers[3];
  return {
    marks,
    observation,
    focus,
    path: paths[focus],
    outcome:
      check == null
        ? "skipped"
        : matches(paths[focus].check, check)
          ? "correct"
          : "missed",
  } as const;
}
