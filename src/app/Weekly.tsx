import { ConfirmAction } from "../components/ui/Modal";
import * as Toggle from "@radix-ui/react-toggle";
import { Disclosure } from "../components/ui/Disclosure";
import { Family } from "./Family";
import { useState } from "react";
import { reports } from "../content/report";
import { weekly, sydneyDate, type History } from "../learning/practice";
import { ArrowLeft, Download, Trash2 } from "lucide-react";

export type Locale = keyof typeof reports;
export const labels = {
  "en-AU": {
    title: "Weekly report",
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
    home: "首页",
    now: "本周",
    last: "上周",
    sessions: "已完成课程",
    solo: "独立答题",
    guided: "看完例题后",
    delayed: "间隔至少两天后",
    no: "本周还没有答题记录。",
    few: "练习次数还不够，暂时看不出规律。",
    counts: "答对题数 / 提交题数（包括跳过的题）",
    skip: "跳过",
    action: "在家试一试",
    data: "学习数据",
    download: "下载 JSON",
    erase: "删除记录",
    confirm: "删除此浏览器中的全部学习记录和已保存的草稿？已下载的副本会保留。",
    yes: "全部删除",
    cancel: "取消",
    privacy:
      "每个浏览器配置仅供一名学生使用。共用此配置的人可以查看记录。记录保存在本机。可选 AI 服务仅发送每次授权时列出的数据，清除网站数据会删除记录。",
    saved: "进度仅保存在此浏览器中。",
    temporary: "无法保存。刷新后新答案会丢失，请先下载。",
    failed: "无法确认浏览器中的记录是否已删除。",
  },
  "zh-Hant": {
    title: "每週學習報告",
    home: "首頁",
    now: "本週",
    last: "上週",
    sessions: "已完成課程",
    solo: "獨立答題",
    guided: "看完例題後",
    delayed: "間隔至少兩天後",
    no: "本週還沒有答題記錄。",
    few: "練習次數還不夠，暫時看不出規律。",
    counts: "答對題數 / 提交題數（包括跳過的題）",
    skip: "跳過",
    action: "在家試一試",
    data: "學習資料",
    download: "下載 JSON",
    erase: "刪除記錄",
    confirm: "刪除此瀏覽器中的全部學習記錄和已儲存的草稿？已下載的副本會保留。",
    yes: "全部刪除",
    cancel: "取消",
    privacy:
      "每個瀏覽器設定檔僅供一名學生使用。共用此設定檔的人可以查看記錄。記錄儲存在本機。可選 AI 服務僅傳送每次授權時列出的資料，清除網站資料會刪除記錄。",
    saved: "進度僅保存在此瀏覽器中。",
    temporary: "無法儲存。重新整理後新答案會遺失，請先下載。",
    failed: "無法確認瀏覽器中的記錄是否已刪除。",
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
      aria-label="Language"
      lang="en"
      className="flex flex-wrap gap-2"
    >
      {(Object.keys(reports) as Locale[]).map((l, i) => (
        <Toggle.Root
          className="choice"
          pressed={locale === l}
          lang={l}
          key={l}
          onClick={() => choose(l)}
        >
          {locale === l && <span aria-hidden>✓</span>}
          {["简体中文", "繁體中文", "English"][i]}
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
        {date(w.monday)} – {date(w.sunday)} · Sydney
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
