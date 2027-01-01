"use client";
import { useEffect, useState } from "react";
import { localDay, readDays } from "../../learning/daily";
import { Daily, type DailyProps } from "../../components/learner/Daily";
import { useText } from "../../i18n/Language";

// Only dates are shared by skins on this browser. No identity, answers, ink or family state.
const storageKey = "study-buddy.daily-preview.v1";
export function DailyPreview(props: Pick<DailyProps, "world" | "copy">) {
  const tr = useText();
  const [days, setDays] = useState<string[]>();
  const [today, setToday] = useState("");
  const [temporary, setTemporary] = useState(false);
  useEffect(() => {
    function load() {
      setToday(localDay());
      try {
        setDays(readDays(localStorage.getItem(storageKey)));
      } catch {
        setTemporary(true);
        setDays([]);
      }
    }
    load();
    function sync(e: StorageEvent) {
      if (e.key === storageKey || e.key === null) load();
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
  function complete() {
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
      temporary={temporary}
      complete={complete}
    />
  );
}
