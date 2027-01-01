export type Split = {
  readonly parts: readonly number[];
  readonly target: number;
  readonly total: number;
};
export function split({ parts, target, total }: Split) {
  const count = parts.reduce((a, b) => a + b, 0);
  if (
    parts.length < 2 ||
    parts.some((p) => !Number.isSafeInteger(p) || p <= 0) ||
    !Number.isSafeInteger(target) ||
    target < 0 ||
    target >= parts.length ||
    !Number.isSafeInteger(total) ||
    total <= 0 ||
    total % count !== 0
  )
    throw new Error("Invalid whole-unit split");
  const share = total / count,
    wanted = parts[target];
  return { count, share, wanted, key: share * wanted };
}
export function matches(item: Split, response: number | null) {
  return response !== null && response === split(item).key;
}
export function validAnswer(value: unknown): value is number {
  return (
    typeof value === "number" &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 999999999
  );
}
export const answerPattern = "[0-9]+([.][0-9]+)?";
export function parseAnswer(input: string) {
  if (input.length > 9 || !new RegExp("^" + answerPattern + "$").test(input))
    return;
  const n = Number(input);
  if (validAnswer(n)) return n;
}
