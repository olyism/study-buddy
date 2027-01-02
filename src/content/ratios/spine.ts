import { mapping, skill } from "./index";

export const countParts = "math.ratio.count-parts@1";
export const spine = [
  {
    ...mapping,
    skill: countParts,
    objective: "Count the equal parts in a two-part ratio",
    requires: [] as string[],
  },
  {
    ...mapping,
    skill,
    objective: "Divide a whole into shares and select the requested quantity",
    requires: [countParts],
  },
];

// Ordered prerequisites keep the first strand small and auditable.
export function validateSpine(nodes = spine) {
  const seen = new Set<string>();
  for (const node of nodes) {
    if (
      !/@[1-9]\d*$/.test(node.skill) ||
      seen.has(node.skill) ||
      node.requires.some((id) => !seen.has(id))
    )
      throw Error("Invalid skill order or revision: " + node.skill);
    seen.add(node.skill);
  }
  return seen;
}
