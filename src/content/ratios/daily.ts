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
      prompt:
        item.target === 0
          ? tr(
              "How many are red if {total} badges are split in the ratio {a} red to {b} blue?",
              { total, a, b },
            )
          : tr(
              "There are {total} badges. The ratio of red to blue is {a} to {b}. How many are blue?",
              { total, a, b },
            ),
      hint,
      unit: item.target === 0 ? tr("red badges") : tr("blue badges"),
    };
  return {
    title: tr("Light sticks"),
    prompt:
      item.target === 1
        ? tr(
            "A box holds {total} light sticks. The ratio of mint green to silver is {a} to {b}. How many are silver?",
            { total, a, b },
          )
        : tr(
            "A box holds {total} light sticks. The ratio of mint green to silver is {a} to {b}. How many are mint green?",
            { total, a, b },
          ),
    hint,
    unit:
      item.target === 1 ? tr("silver light sticks") : tr("mint lightsticks"),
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

export const rooftopCopy: PracticeCopy = (
  tr,
  step,
  { parts: [a, b], total, target },
) => {
  const values = { total, a, b };
  if (step === 0)
    return {
      title: tr("Let’s warm up"),
      prompt: tr(
        "For every {a} light sensors, there are {b} moisture sensors. How many equal parts are there altogether?",
        { a, b },
      ),
      hint: tr("Count both types. Each block is one equal part."),
      unit: tr("equal parts"),
    };
  const hint = tr(
    "Find the size of one part. What would you divide {total} by?",
    { total },
  );
  return step === 1
    ? {
        title: tr("Workshop sensors"),
        prompt:
          target === 0
            ? tr(
                "Of {total} sensors, the ratio of light to moisture sensors is {a} to {b}. How many are light sensors?",
                values,
              )
            : tr(
                "Of {total} sensors, the ratio of light to moisture sensors is {a} to {b}. How many are moisture sensors?",
                values,
              ),
        unit: target === 0 ? tr("light sensors") : tr("moisture sensors"),
        hint,
      }
    : {
        title: tr("Rooftop garden"),
        prompt:
          target === 0
            ? tr(
                "The robot spends {total} minutes scanning and watering in a ratio of {a} to {b}. How many minutes does it scan?",
                values,
              )
            : tr(
                "The robot spends {total} minutes scanning and watering in a ratio of {a} to {b}. How many minutes does it water?",
                values,
              ),
        unit: target === 0 ? tr("minutes scanning") : tr("minutes watering"),
        hint,
      };
};
