"use client";
import { useEffect, useState } from "react";
import { practiceDay } from "../../content/ratios/weeks";
import { evidence, readHistory, type Entry } from "../../learning/history";
import { localDay, readDays, type Try } from "../../learning/daily";
import { Daily, type DailyProps } from "../../components/learner/Daily";
import { useText } from "../../i18n/Language";

// The preview has no identity. Saving completed answers requires opting in.
const cursorKey = "study-buddy.review-cursor.v1";
const historyKey = "study-buddy.practice-history.v1";
const storageKey = "study-buddy.daily-preview.v1";
export function DailyPreview(props: Pick<DailyProps, "world" | "copy">) {
  const tr = useText();
  const [days, setDays] = useState<string[]>();
  const [today, setToday] = useState("");
  const [temporary, setTemporary] = useState(false);
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [cursor, setCursor] = useState<{
    date: string;
    index: number;
    next: number;
  }>();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    function loadHistory() {
      try {
        setEntries(readHistory(localStorage.getItem(historyKey)));
        setFailed(false);
      } catch {
        setEntries(null);
        setFailed(true);
      }
    }
    loadHistory();
    function load() {
      setToday(localDay());
      try {
        const dates = readDays(localStorage.getItem(storageKey));
        setDays(dates);
        // Extra review days earn streak credit without consuming unpublished lessons.
        try {
          const saved = JSON.parse(localStorage.getItem(cursorKey) ?? "null");
          setCursor(
            saved &&
              saved.date === dates.at(-1) &&
              [saved.index, saved.next].every(
                (v) => Number.isSafeInteger(v) && v >= 0 && v <= dates.length,
              )
              ? saved
              : undefined,
          );
        } catch {
          setCursor(undefined);
        }
      } catch {
        setTemporary(true);
        setDays([]);
      }
    }
    load();
    function sync(e: StorageEvent) {
      if (e.key === historyKey || e.key === null) loadHistory();
      if (e.key === storageKey || e.key === cursorKey || e.key === null) load();
    }
    function refresh() {
      setToday(localDay());
    }
    const timer = setInterval(refresh, 30000);
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearInterval(timer);
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  function save(enabled: boolean) {
    try {
      if (enabled) {
        const previous = readHistory(localStorage.getItem(historyKey));
        if (previous === null) localStorage.setItem(historyKey, "[]");
        setEntries(previous ?? []);
      } else {
        localStorage.removeItem(historyKey);
        setEntries(null);
      }
      setFailed(false);
    } catch {
      setFailed(true);
    }
  }
  function finish(index: number, replay: boolean, tries: Try[][]) {
    if (!entries || failed) return;
    try {
      const prior = readHistory(localStorage.getItem(historyKey));
      if (!prior) {
        setEntries(null);
        return;
      }
      const next = [evidence(localDay(), index, replay, tries), ...prior].slice(
        0,
        14,
      );
      localStorage.setItem(historyKey, JSON.stringify(next));
      setEntries(next);
    } catch {
      setFailed(true);
    }
  }
  function complete(index: number) {
    const date = localDay();
    setToday(date);
    let updated = [...new Set([...(days ?? []), date])].sort();
    if (!temporary)
      try {
        updated = [
          ...new Set([
            ...readDays(localStorage.getItem(storageKey)),
            ...updated,
          ]),
        ].sort();
        const selected = practiceDay(index);
        if (cursor || selected.revisionPractice) {
          const next = selected.revisionPractice
            ? (cursor?.next ?? index)
            : index + 1;
          const position = { date, index: selected.index, next };
          localStorage.setItem(cursorKey, JSON.stringify(position));
          setCursor(position);
        }
        localStorage.setItem(storageKey, JSON.stringify(updated));
      } catch {
        setTemporary(true);
      }
    setDays(updated);
  }
  if (!days) return <p role="status">{tr("Opening Study Buddy…")}</p>;
  return (
    <Daily
      {...props}
      today={today}
      days={days}
      nextIndex={
        cursor &&
        (cursor.date === today
          ? cursor.index
          : practiceDay(cursor.next).revisionPractice
            ? cursor.next + (days.length % 7)
            : cursor.next)
      }
      temporary={temporary}
      history={{ entries, failed, save, finish }}
      complete={complete}
    />
  );
}
