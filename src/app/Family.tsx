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
    title: "家长看板",
    trend: "四周学习趋势",
    key: "答对 / 独立答题（含跳过）· 已完成的练习次数",
    coverage: "本周练习主题",
    levels: ["未练习", "需练习", "进步中", "扎实"],
    topics: ["百分数", "分数", "小数", "比和速率", "代数", "几何"],
    confidence:
      "每个主题按所选周内最近五次独立作答估算。扎实表示至少三次作答，正确率达到80%，且最近一次答对。",
    next: "亲子练习建议",
    empty: "先一起做起点测试，找出练习重点。",
    tips: [
      "把10%和5%相加，算出40元的15%。",
      "将纸四等分，涂满三份，说出分数。",
      "用往上数的方法算5元减1.75元。",
      "两张票8元，五张票多少钱？",
      "解3x + 2 = 14，再代入检验。",
      "量一本书，说明如何计算周长。",
    ],
    download: "下载周报",
    detail: "百分数课程详情",
    goal: "每周目标",
  },
  "zh-Hant": {
    title: "家長看板",
    trend: "四週學習趨勢",
    key: "答對 / 獨立答題（含跳過）· 已完成的練習次數",
    coverage: "本週練習主題",
    levels: ["未練習", "需練習", "進步中", "扎實"],
    topics: ["百分數", "分數", "小數", "比和速率", "代數", "幾何"],
    confidence:
      "每個主題按所選週內最近五次獨立作答估算。扎實表示至少三次作答，正確率達到80%，且最近一次答對。",
    next: "親子練習建議",
    empty: "先一起做起點測試，找出練習重點。",
    tips: [
      "把10%和5%相加，算出40元的15%。",
      "將紙四等分，塗滿三份，說出分數。",
      "用往上數的方法算5元減1.75元。",
      "兩張票8元，五張票多少錢？",
      "解3x + 2 = 14，再代入檢驗。",
      "量一本書，說明如何計算周長。",
    ],
    download: "下載週報",
    detail: "百分數課程詳情",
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
