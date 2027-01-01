import { useText } from "../../i18n/Language";
import { ConfirmAction, Modal } from "../../components/ui/Modal";
import { useState } from "react";
import { BookOpen, Trash2, Save } from "lucide-react";
import { Sheet } from "./Board";
import { hasWork } from "./model";
import type { useWorking } from "./useWorking";

export default function Gallery({
  book,
  lesson,
}: {
  book: ReturnType<typeof useWorking>;
  lesson?: string;
}) {
  const tr = useText();
  const [page, setPage] = useState(0);
  const entries = Object.entries(
    lesson ? { ...book.saved, ...book.drafts } : book.saved,
  ).filter(
    ([key, v]) => (!lesson || key.startsWith(lesson + "/")) && hasWork(v.board),
  );
  if (!lesson) entries.reverse();
  else entries.sort(([a], [b]) => a.localeCompare(b));
  if (!entries.length) return null;
  const index = Math.min(page, entries.length - 1);
  const [id, work] = entries[index];
  const title = lesson ? tr("Show my working") : tr("Saved working");
  return (
    <Modal
      className="gallery"
      title={title}
      closeLabel={tr("Close working")}
      trigger={
        <button className="report-link" onClick={() => setPage(0)}>
          <BookOpen size={18} />
          {title}
        </button>
      }
    >
      <small>
        {work.date} · {index + 1} / {entries.length}
      </small>
      <div role="status" className="board-prompt">
        {tr.content(work.prompt)}
      </div>
      <div className="paper">
        <Sheet board={work.board} />
      </div>
      <div className="flex justify-between flex-wrap">
        <button disabled={!index} onClick={() => setPage(index - 1)}>
          {tr("Previous")}
        </button>
        <button
          disabled={index === entries.length - 1}
          onClick={() => setPage(index + 1)}
        >
          {tr("Next")}
        </button>
      </div>
      {lesson ? (
        <button
          className="primary"
          disabled={
            JSON.stringify(book.saved[id]?.board) === JSON.stringify(work.board)
          }
          onClick={() => book.save(id, work)}
        >
          <Save size={18} />
          {JSON.stringify(book.saved[id]?.board) === JSON.stringify(work.board)
            ? tr("Saved on this device")
            : tr("Save my working")}
        </button>
      ) : (
        <ConfirmAction
          cancel={tr("Cancel")}
          title={tr("Delete saved working")}
          description={tr("Delete this saved working from this browser?")}
          action={tr("Delete")}
          onConfirm={() => book.save(id)}
          trigger={
            <button className="text-red-800">
              <Trash2 size={18} />
              {tr("Delete saved working")}
            </button>
          }
        />
      )}
      {book.error && <p role="alert">{tr.content(book.error)}</p>}
    </Modal>
  );
}
