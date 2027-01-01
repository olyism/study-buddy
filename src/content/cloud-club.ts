// Optional practice after both pilot tasks. These answers stay out of family evidence.
import { skill } from "./ratios";
export { split } from "../learning/ratio";

export const encore = {
  id: "cloud-club.debut.encore@1",
  skill,
  policy: "private",
  tracks: [
    {
      id: "bonus-1@1",
      title: "Lightstick check",
      question:
        "The crew has 36 lightsticks. The ratio of mint to silver is 5 to 4.",
      ask: "How many are mint?",
      unit: "mint lightsticks",
      parts: [5, 4],
      target: 0,
      total: 36,
    },
    {
      id: "bonus-2@1",
      title: "The photo booth",
      question:
        "Mint packs 56 photocards. The ratio of solo shots to group shots is 3 to 4.",
      ask: "How many are group shots?",
      unit: "group shots",
      parts: [3, 4],
      target: 1,
      total: 56,
    },
    {
      id: "bonus-3@1",
      title: "Curtain call",
      question:
        "A 45-minute set is split between singing, dancing and talking to fans in the ratio 5 to 3 to 1.",
      ask: "How long is the dance section?",
      unit: "minutes",
      parts: [5, 3, 1],
      target: 1,
      total: 45,
    },
  ],
} as const;
