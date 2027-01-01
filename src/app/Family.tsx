import { Download } from "lucide-react";
import { type Locale } from "./Weekly";
import { type History, shift, sydneyDate } from "../learning/practice";
import { week, skills, topics } from "../learning/study";
import { Advisor } from "./Assistant";

const copy = {
  "en-AU": {
    title: "Family dashboard",
    trend: "Four weeks of practice",
    key: "Correct / independent questions, including skips · sessions completed",
    coverage: "Topics practised",
    levels: ["New", "Needs practice", "Building", "Strong"],
    topics,
    confidence:
      "Confidence reflects up to five recent independent answers per topic in the selected week. Strong needs at least three answers and 80% correct, including the latest.",
    next: "Try this together",
    empty: "Try the starting check together to find a focus.",
    tips: [
      "Find 15% of $40 by adding 10% and 5%.",
      "Fold paper into quarters. Shade three and name the fraction.",
      "Subtract $1.75 from $5 by counting up.",
      "If two tickets cost $8, what would five cost?",
      "Solve 3x + 2 = 14 and check by substitution.",
      "Measure a book and explain how to find its perimeter.",
    ],
    download: "Download weekly report",
    detail: "Percentages lesson details",
    goal: "Weekly goal",
  },
  "zh-Hans": {
    title: "孩子的学习情况",
    trend: "四周练习情况",
    key: "答对题数 / 独立练习总题数（含跳过的题）· 完成练习的次数",
    coverage: "练过的主题",
    levels: ["未开始", "再练练", "逐步掌握", "掌握得不错"],
    topics: ["百分数", "分数", "小数", "比与速率", "代数", "几何"],
    confidence:
      "每个主题最多参考所选那一周里最近五次独立答题的结果。至少答了三题，正确率达到 80%，而且最后一题也答对了，才会显示“掌握得不错”。",
    next: "在家可以一起试试",
    empty: "先陪孩子做个小测验，看看从哪里开始练比较合适。",
    tips: [
      "先算出 40 元的 10% 和 5%，再把两个数加起来，看看 40 元的 15% 是多少。",
      "把一张纸折成相等的四份，给其中三份涂上颜色。问问孩子，涂色的部分占整张纸的几分之几？",
      "从 1.75 元开始往上凑，凑到 5 元还差多少？这就是 5 元减去 1.75 元的结果。",
      "两张票一共 8 元，买五张要多少钱？",
      "解方程 3x + 2 = 14，再把答案代回去验算。",
      "量一量书封面的长和宽，让孩子说说怎么算出封面的周长。",
    ],
    download: "下载学习周报",
    detail: "百分数练习详情",
    goal: "每周目标",
  },
  "zh-Hant": {
    title: "孩子的學習概況",
    trend: "四週練習情形",
    key: "答對題數 / 獨立練習總題數（含跳過的題目）· 完成練習的次數",
    coverage: "練過的單元",
    levels: ["未開始", "再練習", "漸漸上手", "已熟練"],
    topics: ["百分率", "分數", "小數", "比與速率", "代數", "幾何"],
    confidence:
      "每個單元最多參考所選那一週裡最近五次獨立作答的結果。至少做了三題，答對率達 80%，而且最後一題也答對，才會顯示「已熟練」。",
    next: "在家一起試試看",
    empty: "先陪孩子做個小測驗，看看從哪個單元開始練習比較合適。",
    tips: [
      "先算出 40 元的 10% 和 5%，再把兩個數加起來，看看 40 元的 15% 是多少。",
      "把一張紙摺成相等的四份，挑三份塗上顏色。問問孩子，塗色的部分占整張紙的幾分之幾？",
      "從 1.75 元開始往上加，要加多少才會湊到 5 元？這就是 5 元減掉 1.75 元的答案。",
      "兩張票一共 8 元，買五張要多少錢？",
      "解方程式 3x + 2 = 14，再把答案代回去驗算。",
      "量一量書本封面的長和寬，請孩子說說看，要怎麼算出封面的周長？",
    ],
    download: "下載學習週報",
    detail: "百分率練習明細",
    goal: "每週目標",
  },
};
export function Family({
  h,
  locale,
  previous,
}: {
  h: History;
  locale: Locale;
  previous: boolean;
}) {
  const t = copy[locale],
    today = sydneyDate();
  const weeks = [3, 2, 1, 0].map((n) => week(h, today, n + Number(previous)));
  const selected = weeks[3],
    map = skills(selected.rows);
  const seen = map
    .filter((s) => s.total)
    .sort((a, b) => a.level - b.level || a.hits / a.total - b.hits / b.total);
  const focus = seen.length ? topics.indexOf(seen[0].topic) : -1;
  const tip = focus < 0 ? t.empty : t.topics[focus] + " · " + t.tips[focus];
  const coverage = t.coverage + " · " + seen.length + "/6";
  const goal = h.profile
    ? t.goal + " · " + selected.completed + "/" + h.profile.goal
    : "";
  const lines = map.map((s, i) => [
    t.topics[i],
    t.levels[s.level] + " · " + s.hits + "/" + s.total,
  ]);
  function download() {
    const report = [
      t.title,
      selected.start + " – " + shift(selected.start, 6),
      goal,
      t.trend,
      t.key,
      ...weeks.map(
        (w) =>
          w.start + "   " + w.hits + "/" + w.rows.length + " · " + w.completed,
      ),
      coverage,
      ...lines.map((line) => line.join("   ")),
      t.confidence,
      t.next,
      tip,
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([report], { type: "text/plain;charset=utf-8" }),
    );
    a.download = "study-buddy-" + selected.start + ".txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  return (
    <section className="family">
      <h2>{t.title}</h2>
      <strong>{goal}</strong>
      <h3>{t.trend}</h3>
      <small>{t.key}</small>
      {weeks.map((w) => (
        <div className="trend" key={w.start}>
          {w.start}
          <progress
            aria-label={w.start}
            max={w.rows.length || 1}
            value={w.hits}
          />
          <b>
            {w.hits}/{w.rows.length} · {w.completed}
          </b>
        </div>
      ))}
      <h3>{coverage}</h3>
      {lines.map(([name, level]) => (
        <div className="row" key={name}>
          <b>{name}</b>
          {level}
        </div>
      ))}
      <small>{t.confidence}</small>
      <div className="note">
        <strong>{t.next}</strong>
        <p>{tip}</p>
      </div>
      <button className="choice" onClick={download}>
        <Download size={18} />
        {t.download}
      </button>
      <Advisor
        key={locale + previous}
        locale={locale}
        scores={map.map((s) => [s.hits, s.total])}
      />
      <h2>{t.detail}</h2>
    </section>
  );
}
