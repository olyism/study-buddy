import type { translator } from "../../i18n/messages";
import { split, type Split } from "../../learning/ratio";

export type PracticeCopy = (
  tr: ReturnType<typeof translator>,
  step: number,
  item: Split,
) => { title: string; prompt: string; hint: string; unit: string };
export const clubCopy: PracticeCopy = (tr, step, item) => {
  const [a, b] = item.parts;
  const { total } = item;
  const hint = tr(
    "Find the size of one part. What would you divide {total} by?",
    { total },
  );
  if (step === 0)
    return {
      title: tr("Let’s warm up"),
      prompt: tr(
        "For every {a} red badges, there are {b} blue badges. How many equal parts are there altogether?",
        { a, b },
      ),
      hint: tr("Count both colours. Each block is one equal part."),
      unit: tr("equal parts"),
    };
  if (step === 1)
    return {
      title: tr("Sharing {total} badges", { total }),
      prompt: tr(
        "There are {total} badges. The ratio of red to blue is {a} to {b}. How many are blue?",
        { total, a, b },
      ),
      hint,
      unit: tr("blue badges"),
    };
  return {
    title: tr("Light sticks"),
    prompt: tr(
      "A box holds {total} light sticks. The ratio of mint green to silver is {a} to {b}. How many are mint green?",
      { total, a, b },
    ),
    hint,
    unit: tr("mint lightsticks"),
  };
};
export function explanation(
  tr: ReturnType<typeof translator>,
  step: number,
  item: Split,
  unit: string,
) {
  const [a, b] = item.parts;
  const { count, share, wanted, key } = split(item);
  if (step === 0)
    return tr("{parts} = {count} equal shares.", {
      parts: a + " + " + b,
      count,
    });
  return (
    tr("{total} ÷ {count} = {share} in each share.", {
      total: item.total,
      count,
      share,
    }) +
    " " +
    tr("{wanted} × {share} = {answer} {unit}.", {
      wanted,
      share,
      answer: key,
      unit,
    })
  );
}
