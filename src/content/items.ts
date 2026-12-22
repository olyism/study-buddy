export type Item = {
  prompt: string;
  answer: number;
  unit?: string;
  groups?: { label: string; options: string[]; correct: number }[];
};
export const quiz: Item[] = [
  { prompt: "What is 20% of $70?", answer: 14 },
  {
    prompt: "A $90 bag is 20% off. What’s the sale price?",
    answer: 72,
    groups: [
      {
        label: "What percentage do you pay?",
        options: ["20%", "80%", "100%"],
        correct: 1,
      },
    ],
  },
  {
    prompt: "A shirt costs $48 after 20% off. What was the original price?",
    answer: 60,
    groups: [
      {
        label: "Which amount represents 100%?",
        options: ["The sale price", "The original price"],
        correct: 1,
      },
      {
        label: "How would you calculate it?",
        options: ["48 × 1.2", "48 × 0.8", "48 ÷ 0.8"],
        correct: 2,
      },
    ],
  },
];
export const paths = [
  {
    title: "Start with 10%",
    example: "10% of $70 is $7. To get 20%, take two lots of $7. That’s $14.",
    parts: 2,
    bar: "20% = $14",
    check: {
      prompt: "A cinema has 85 seats. How many seats is 20%?",
      answer: 17,
      unit: "seats",
    },
    solution: "10% of 85 is 8.5. Double it to get 17 seats.",
    next: "Try finding 30% by taking three lots of 10%.",
  },
  {
    title: "Find the part you pay",
    example:
      "Take 20% off 100% and you pay 80%. For the $90 bag, that’s 0.8 × $90 = $72.",
    parts: 8,
    bar: "80% paid · 20% off",
    check: {
      prompt: "A pair of $80 shoes is 25% off. How much do you pay?",
      answer: 60,
    },
    solution: "You pay 75% of $80. That’s 0.75 × $80 = $60.",
    next: "On the next sale tag, subtract the discount from 100% first.",
  },
  {
    title: "Work back to 100%",
    example:
      "The $48 sale price is 80% of the original. Divide $48 by 8 to get $6 for each 10%. Ten lots of $6 make $60.",
    parts: 8,
    bar: "80% = $48 · 100% = $60",
    check: {
      prompt:
        "A game costs $54 after a 25% discount. What was its original price?",
      answer: 72,
    },
    solution:
      "$54 is 75% of the price. Divide $54 by 3 to get $18 for each 25%. Four lots make $72.",
    next: "Check by taking 25% off $72. Do you get $54?",
  },
  {
    title: "Ready for a stretch?",
    example:
      "You got all three. You found the original price by dividing $48 by 0.8. For a 20% increase, the new price is 120%, so divide by 1.2 instead.",
    parts: 10,
    bar: "100% original + 20% extra",
    check: {
      prompt:
        "A ticket costs $88 after a 10% increase. What was the original price?",
      answer: 80,
    },
    solution: "$88 is 110% of the original. $88 ÷ 1.1 = $80.",
    next: "Check by adding 10% to $80. Do you get $88?",
  },
];
