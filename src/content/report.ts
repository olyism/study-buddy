export const reports = {
  "zh-Hans": {
    title: "本次学习小结",
    strength: "孩子自己做对的题型",
    skills: ["计算一个数的百分之几", "计算折后价", "反推原价"],
    none: "再多做几道题，就更容易看出孩子能独立解决哪些问题了。",
    focus: "接下来可以练",
    stretch: "从涨价后的金额反推原价",
    check: "看完例题后",
    correct: "这道新题，孩子没看提示就做对了。过几天可以再试一道类似的题。",
    missed: "这道新题有点难。可以陪孩子一步步看看，卡在了哪里。",
    skipped: "孩子这次跳过了新题，改天再试也可以。",
    home: "在家可以这样问",
    ask: [
      "100 元的 10% 是多少？那 20% 呢？",
      "打八折时，付的是原价的百分之几？",
      "打折前和打折后，哪个价格代表 100%？",
      "价格涨了 10%，新价格是原价的百分之几？",
    ],
    back: "返回结果",
    reset: "重新开始",
  },
  "zh-Hant": {
    title: "本次學習小結",
    strength: "孩子自己答對的題型",
    skills: ["計算一個數的百分之幾", "計算折後價", "回推原價"],
    none: "再多練習幾題，就比較能看出哪些題型孩子可以自己解了。",
    focus: "接下來可以練習",
    stretch: "從漲價後的價格回推原價",
    check: "看完例題後",
    correct:
      "這次換了一題，孩子沒看提示就答對了。過幾天可以再找一題類似的試試看。",
    missed: "這題有點難。可以陪孩子一起看解題步驟，找出哪一步卡住了。",
    skipped: "孩子這次跳過了新題，改天再試試看就好。",
    home: "在家可以這樣問",
    ask: [
      "100 元的 10% 是多少？那 20% 呢？",
      "打八折時，付的是原價的百分之幾？",
      "打折前和打折後，哪個價格代表 100%？",
      "價格漲了 10%，新價格是原價的百分之幾？",
    ],
    back: "返回結果",
    reset: "重新開始",
  },
  "en-AU": {
    title: "Today’s learning snapshot",
    strength: "Solved independently",
    skills: [
      "Finding a percentage",
      "Calculating a sale price",
      "Working backwards to the original price",
    ],
    none: "We need more examples to see what your child can solve independently.",
    focus: "Practise next",
    stretch: "Finding the original price before an increase",
    check: "After the example",
    correct:
      "Your child solved the fresh question without hints. Try again in a few days.",
    missed:
      "The fresh question was tricky. Walk through the solution together.",
    skipped: "Your child skipped the fresh question. Try again another time.",
    home: "Ask at home",
    ask: [
      "What’s 10% of $100? How about 20%?",
      "If something is 20% off, what percentage do we pay?",
      "Which price represents 100%, before or after the discount?",
      "If a price rises by 10%, what percentage of the original is the new price?",
    ],
    back: "Back to result",
    reset: "Start again",
  },
};

export const observations = {
  "en-AU": {
    discount:
      "Your child chose 20% and entered $18, the discount rather than the amount to pay.",
    base: "Your child treated the $48 sale price as 100% and added 20% to it.",
  },
  "zh-Hans": {
    discount: "孩子选了 20%，填了 18 元。这是省下的钱，实际要付的是 72 元。",
    base: "孩子把折后价 48 元当成了 100%，在这个基础上加了 20%。",
  },
  "zh-Hant": {
    discount: "孩子選了 20%，填了 18 元。這是省下來的錢，實際要付的是 72 元。",
    base: "孩子把折後價 48 元當成 100%，再用這個價格往上加了 20%。",
  },
};
