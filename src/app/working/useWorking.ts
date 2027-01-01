import { useEffect, useState } from "react";
import { bookKey, hasWork, readBook, type Book, type Working } from "./model";

export function useWorking() {
  const [saved, setSaved] = useState<Book>({});
  const [drafts, setDrafts] = useState<Book>({});
  const [error, setError] = useState("");
  useEffect(() => {
    function load() {
      try {
        setSaved(readBook());
      } catch {
        setError("Saved working is unavailable in this browser.");
      }
    }
    load();
    function sync(e: StorageEvent) {
      if (e.key === bookKey) load();
    }
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function save(id: string, work?: Working) {
    try {
      const next = readBook();
      if (work && hasWork(work.board)) next[id] = work;
      else delete next[id];
      if (Object.keys(next).length)
        localStorage.setItem(bookKey, JSON.stringify(next));
      else localStorage.removeItem(bookKey);
      setSaved(next);
      setError("");
    } catch {
      setError(
        "Couldn’t update saved working. Check browser storage. Your changes are temporary.",
      );
    }
  }
  function discard() {
    setDrafts({});
    setError("");
  }
  function erase() {
    discard();
    try {
      localStorage.removeItem(bookKey);
      setSaved({});
    } catch {
      setError(
        "Couldn’t delete saved working. Check your browser’s site data.",
      );
    }
  }
  return {
    saved,
    drafts,
    error,
    save,
    discard,
    erase,
    edit: (id: string, work: Working) =>
      setDrafts((prev) => ({ ...prev, [id]: work })),
  };
}
