import { locales, languages, type Locale } from "../i18n/locales";
import { ConfirmAction } from "../components/ui/Modal";
import * as Toggle from "@radix-ui/react-toggle";
import { Disclosure } from "../components/ui/Disclosure";
import { Family } from "./Family";
import { useState } from "react";
import { reports } from "../content/report";
import { weekly, sydneyDate, type History } from "../learning/practice";
import { ArrowLeft, Download, Trash2 } from "lucide-react";

export type { Locale } from "../i18n/locales";
export const labels = {
  "en-AU": {
    title: "Weekly report",
    sydney: "Sydney",
    home: "Home",
    now: "This week",
    last: "Last week",
    sessions: "Lessons completed",
    solo: "Independent questions",
    guided: "After an example",
    delayed: "After 2+ days",
    no: "No answers recorded this week.",
    few: "Too few lessons to see a pattern yet.",
    counts: "Correct / questions submitted, including skips",
    skip: "Skipped",
    action: "Try this at home",
    data: "Your data",
    download: "Download JSON",
    erase: "Erase progress",
    confirm:
      "Erase all lessons and saved working on this browser? Downloaded copies will stay on your device.",
    yes: "Erase everything",
    cancel: "Cancel",
    privacy:
      "One learner per browser profile. Anyone using this profile can see progress. Progress is stored here. Optional AI sends only the data listed in each consent request. Clearing site data removes it.",
    saved: "Progress stays in this browser.",
    temporary:
      "Storage unavailable. New answers last only until you refresh. Download before leaving.",
    failed: "Could not confirm deletion from browser storage.",
  },
  "zh-Hans": {
    title: "每周学习报告",
    sydney: "悉尼时间",
    home: "首页",
    now: "本周",
    last: "上周",
    sessions: "完成的课时数",
    solo: "独立答题",
    guided: "看完例题后",
    delayed: "至少隔两天再做",
    no: "这一周没有答题记录。",
    few: "再多练几次，就更容易看出变化了。",
    counts: "答对题数 / 总题数（含跳过的题）",
    skip: "跳过",
    action: "在家试一试",
    data: "学习数据",
    download: "下载 JSON",
    erase: "删除记录",
    confirm:
      "确定要删除这个浏览器里的所有学习记录和已保存的草稿吗？已下载的文件会保留。",
    yes: "全部删除",
    cancel: "取消",
    privacy:
      "请为每个孩子单独设置一份浏览器个人资料。学习记录保存在这个浏览器里，共用同一份个人资料的人都能看到。清除网站数据会删除记录。使用 AI 功能时，只会发送您当次同意分享的数据。",
    saved: "进度仅保存在此浏览器中。",
    temporary: "进度无法保存。刷新页面后，新答案会丢失，请先下载学习数据。",
    failed: "无法确认浏览器中的记录是否已删除。",
  },
  "zh-Hant": {
    title: "每週學習報告",
    sydney: "雪梨時間",
    home: "首頁",
    now: "本週",
    last: "上週",
    sessions: "完成的課堂數",
    solo: "獨立答題",
    guided: "看完例題後",
    delayed: "至少隔兩天再做",
    no: "這一週沒有作答紀錄。",
    few: "再多練幾次，就比較看得出變化了。",
    counts: "答對題數 / 總題數（含跳過的題目）",
    skip: "跳過",
    action: "在家試一試",
    data: "學習資料",
    download: "下載 JSON",
    erase: "刪除紀錄",
    confirm:
      "確定要刪除這個瀏覽器裡的所有學習紀錄和已儲存的草稿嗎？已下載的檔案會保留。",
    yes: "全部刪除",
    cancel: "取消",
    privacy:
      "請讓每個孩子使用自己的瀏覽器設定檔。學習紀錄存在這個瀏覽器裡，共用同一個設定檔的人都看得到。清除網站資料會刪除紀錄。使用 AI 功能時，只會傳送您這次同意提供的資料。",
    saved: "進度僅保存在此瀏覽器中。",
    temporary:
      "無法儲存進度。重新整理頁面後，新的答案就會消失，請先下載學習資料。",
    failed: "無法確認瀏覽器中的紀錄是否已刪除。",
  },
};
export function Languages({
  locale,
  choose,
}: {
  locale: Locale;
  choose: (l: Locale) => void;
}) {
  return (
    <div
      role="group"
      aria-label={languages[locale].label}
      className="flex flex-wrap gap-2"
    >
      {locales.map((l) => (
        <Toggle.Root
          className="choice"
          pressed={locale === l}
          lang={l}
          key={l}
          onClick={() => choose(l)}
        >
          {locale === l && <span aria-hidden>✓</span>}
          {languages[l].name}
        </Toggle.Root>
      ))}
    </div>
  );
}
export function Weekly({
  locale,
  history,
  home,
  download,
  erase,
}: {
  locale: Locale;
  history: History;
  home: () => void;
  download: () => void;
  erase: () => void;
}) {
  const [previous, setPrevious] = useState(false);

  const w = weekly(history, sydneyDate(), previous);
  const t = labels[locale],
    r = reports[locale];
  const date = (d: string) =>
    new Intl.DateTimeFormat(locale, {
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    }).format(new Date(d + "T00:00:00Z"));
  function row(label: string, x: typeof w.guided) {
    return (
      <div className="metric" key={label}>
        <span>{label}</span>
        <strong>{x.total ? x.correct + " / " + x.total : "—"}</strong>
      </div>
    );
  }
  return (
    <section className="weekly">
      <h1>{t.title}</h1>
      <div className="flex flex-wrap gap-2">
        <Toggle.Root
          className="choice"
          pressed={!previous}
          onClick={() => setPrevious(false)}
        >
          {!previous && <span aria-hidden>✓</span>}
          {t.now}
        </Toggle.Root>
        <Toggle.Root
          className="choice"
          pressed={previous}
          onClick={() => setPrevious(true)}
        >
          {previous && <span aria-hidden>✓</span>}
          {t.last}
        </Toggle.Root>
      </div>
      <div role="status" className="weekline">
        {date(w.monday)} – {date(w.sunday)} · {t.sydney}
      </div>
      <Family h={history} locale={locale} previous={previous} />
      <div className="metric total">
        <strong>{t.sessions}</strong>
        <strong>{w.completed}</strong>
      </div>
      {w.total === 0 ? (
        <p>{t.no}</p>
      ) : (
        <>
          <h3>{t.solo}</h3>
          <small>
            {t.counts} · {t.skip} {w.skipped}
          </small>
          {w.bySkill.map((x, i) => row(r.skills[i] ?? r.stretch, x))}
          <div className="checks">
            {row(t.guided, w.guided)}
            {row(t.delayed, w.delayed)}
            {w.delayedSkills.map(
              (x, i) =>
                x.total > 0 && (
                  <small key={i}>
                    {r.skills[i] ?? r.stretch} · {x.correct} / {x.total}
                  </small>
                ),
            )}
          </div>
          {w.completed < 2 && <small>{t.few}</small>}
          <div className="note">
            <strong>{t.action}</strong>
            <div>{r.ask[w.target]}</div>
          </div>
        </>
      )}
      <button onClick={home}>
        <ArrowLeft size={18} />
        {t.home}
      </button>
      <Disclosure className="data-options" title={t.data}>
        <p>{t.privacy}</p>
        <div className="flex flex-wrap">
          <button onClick={download}>
            <Download size={18} />
            {t.download}
          </button>
          <ConfirmAction
            title={t.erase}
            description={t.confirm}
            action={t.yes}
            cancel={t.cancel}
            lang={locale}
            onConfirm={erase}
            trigger={
              <button>
                <Trash2 size={18} />
                {t.erase}
              </button>
            }
          />
        </div>
      </Disclosure>
    </section>
  );
}
