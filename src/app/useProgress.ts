import { validStudy } from "../learning/study";
import { useEffect, useRef, useState } from "react";
import { empty, type History } from "../learning/practice";

const key = "study-buddy.progress.v1";
export function useProgress() {
  const [history, setHistory] = useState(empty);
  const [status, setStatus] = useState<"loading" | "local" | "temporary">(
    "loading",
  );
  const [eraseError, setEraseError] = useState(false);
  const raw = useRef<string | null>(null);
  useEffect(() => {
    function load() {
      try {
        const text = localStorage.getItem(key);
        const data: History = text ? JSON.parse(text) : empty;
        if (
          data.version !== 1 ||
          !validStudy(data) ||
          !Array.isArray(data.sessions) ||
          data.sessions.some(
            (s) =>
              !Array.isArray(s.attempts) ||
              s.attempts.length > 4 ||
              !s.current?.item?.prompt,
          )
        )
          throw Error();
        raw.current = text;
        setHistory(data);
        setStatus("local");
      } catch {
        setStatus("temporary");
      }
    }
    load();
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) window.location.reload();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function save(next: History) {
    setHistory(next);
    if (status !== "local") return;
    try {
      if (localStorage.getItem(key) !== raw.current) {
        window.location.reload();
        return;
      }
      const text = JSON.stringify(next);
      localStorage.setItem(key, text);
      raw.current = text;
    } catch {
      setStatus("temporary");
    }
  }
  function erase() {
    setHistory(empty);
    try {
      localStorage.removeItem(key);
      raw.current = null;
      setEraseError(false);
      setStatus("local");
    } catch {
      setEraseError(true);
      setStatus("temporary");
    }
  }
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([JSON.stringify(history, null, 2)], {
        type: "application/json",
      }),
    );
    a.download = "study-buddy-progress.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  return { history, status, save, erase, eraseError, download };
}
