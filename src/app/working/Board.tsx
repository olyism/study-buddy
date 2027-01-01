import { useText } from "../../i18n/Language";
import { ConfirmAction } from "../../components/ui/Modal";
import * as Toggle from "@radix-ui/react-toggle";
import { useRef, useState, type PointerEvent } from "react";
import {
  Check,
  ChevronLeft,
  Eraser,
  Pencil,
  Redo2,
  Save,
  Smile,
  StickyNote,
  Trash2,
  Undo2,
  X,
} from "lucide-react";
import {
  blank,
  hasWork,
  height,
  move,
  touches,
  width,
  type Board,
  type Piece,
  type Point,
  type Working,
} from "./model";

function focusSticker(node: HTMLButtonElement | null) {
  node?.focus();
}
function focusNote(node: HTMLInputElement | null) {
  node?.focus();
}
const colours = {
  Charcoal: "#25253c",
  Blue: "#2165ce",
  Green: "#138257",
  Purple: "#7840c8",
  Red: "#d33349",
  Orange: "#dc6507",
};
const papers = {
  Lemon: "#fff199",
  Mint: "#b5f6df",
  Rose: "#ffc8d6",
  Lilac: "#e1d1ff",
};
const stickers = ["⭐", "💡", "✅", "❓", "🎯", "👏"];
type Gesture = {
  pointer: number;
  start: Point;
  base: Board;
  index?: number;
  tool: "draw" | "erase" | "move";
  latest: Board;
};

export function Sheet({
  board,
  edit,
}: {
  board: Board;
  edit?: (index: number) => void;
}) {
  const tr = useText();
  return (
    <>
      <svg
        viewBox="0 0 600 480"
        aria-label={`Pencil strokes: ${board.ink.length}`}
        role="img"
      >
        {board.ink.map((s, i) => (
          <polyline
            key={i}
            points={s.points.map((p) => p.x + "," + p.y).join(" ")}
            fill="none"
            stroke={s.colour}
            strokeWidth={4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
      {board.pieces.map((piece, i) => {
        const style = {
          left: (piece.x / width) * 100 + "%",
          top: (piece.y / height) * 100 + "%",
          backgroundColor: piece.colour,
        };
        const cls = "piece " + piece.kind;
        return edit ? (
          <button
            type="button"
            key={i}
            data-piece={i}
            className={cls}
            style={style}
            aria-label={tr("Edit ") + tr(piece.kind) + " " + piece.text}
            onClick={(e) => {
              if (e.detail === 0) edit(i);
            }}
          >
            {piece.text}
          </button>
        ) : (
          <span key={i} className={cls} style={style}>
            {piece.text}
          </span>
        );
      })}
    </>
  );
}

export function BoardEditor({
  work,
  change,
  save,
  saved,
  close,
  error,
}: {
  work: Working;
  change: (b: Board) => void;
  save: () => void;
  saved?: Working;
  close: () => void;
  error: string;
}) {
  const tr = useText();
  const { board } = work;
  const [past, setPast] = useState<Board[]>([]);
  const [future, setFuture] = useState<Board[]>([]);
  const [ink, setInk] = useState(colours.Charcoal);
  const [tool, setTool] = useState<"draw" | "erase">("draw");
  const [panel, setPanel] = useState<"note" | "sticker" | null>(null);
  const noteButton = useRef<HTMLButtonElement>(null);
  const stickerButton = useRef<HTMLButtonElement>(null);
  function closePicker() {
    setPanel(null);
    (panel === "note" ? noteButton : stickerButton).current?.focus();
  }
  const [selected, setSelected] = useState<number>();
  const [paper, setPaper] = useState(papers.Lemon);
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<Board>();
  const gesture = useRef<Gesture | null>(null);
  const clean = saved?.board === board;
  const clearable = hasWork(board);
  function commit(next: Board) {
    if (next === board) return;
    setPast([...past.slice(-39), board]);
    setFuture([]);
    change(next);
  }
  function pick(kind: Piece["kind"], index?: number) {
    const piece = index === undefined ? undefined : board.pieces[index];
    setSelected(index);
    setPanel(kind);
    setText(piece?.text ?? "");
    setPaper(piece?.colour ?? papers.Lemon);
  }
  function put(kind: Piece["kind"], value: string) {
    const pieces = [...board.pieces];
    const offset = (pieces.length % 5) * 30;
    const piece = {
      kind,
      text: value,
      colour: kind === "note" ? paper : "transparent",
    };
    if (selected !== undefined)
      pieces[selected] = { ...pieces[selected], ...piece };
    else pieces.push({ ...piece, x: 60 + offset, y: 70 + offset });
    commit({ ...board, pieces });
    closePicker();
  }
  function point(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.round(((e.clientX - box.left) * width) / box.width),
      y: Math.round(((e.clientY - box.top) * height) / box.height),
    };
  }
  function update(g: Gesture, p: Point) {
    const base = g.base;
    if (g.tool === "move" && g.index !== undefined) {
      const pieces = [...base.pieces],
        obj = pieces[g.index];
      pieces[g.index] = move(
        obj,
        obj.x + p.x - g.start.x,
        obj.y + p.y - g.start.y,
      );
      g.latest = { ...base, pieces };
    } else if (g.tool === "draw") {
      const stroke = g.latest.ink[base.ink.length];
      if (stroke) {
        const last = stroke.points.at(-1)!;
        if (Math.hypot(p.x - last.x, p.y - last.y) < 1.5) return;
      }
      g.latest = {
        ...base,
        ink: [
          ...base.ink,
          { colour: ink, points: [...(stroke?.points ?? [p]), p] },
        ],
      };
    } else {
      const remaining = g.latest.ink.filter((s) => !touches(s, p));
      if (remaining.length === g.latest.ink.length) return;
      g.latest = { ...g.latest, ink: remaining };
    }
    setPreview(g.latest);
  }
  function start(e: PointerEvent<HTMLDivElement>) {
    if (gesture.current || !e.isPrimary || e.button !== 0) return;
    const piece = (e.target as HTMLElement).closest<HTMLElement>(
      "[data-piece]",
    );
    const start = point(e);
    e.currentTarget.setPointerCapture(e.pointerId);
    const g: Gesture = {
      pointer: e.pointerId,
      base: board,
      latest: board,
      start,
      tool: piece ? "move" : tool,
      index: piece ? Number(piece.dataset.piece) : undefined,
    };
    gesture.current = g;
    if (!piece) update(g, start);
  }
  function stop(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.pointer !== e.pointerId) return;
    const p = point(e);
    if (
      g.index !== undefined &&
      Math.hypot(p.x - g.start.x, p.y - g.start.y) < 6
    )
      pick(board.pieces[g.index].kind, g.index);
    else {
      update(g, p);
      commit(g.latest);
    }
    gesture.current = null;
    setPreview(undefined);
  }
  return (
    <>
      <div className="board-top">
        <button onClick={close} aria-label={tr("Back to answer")}>
          <ChevronLeft size={19} />
          {tr("Back to answer")}
        </button>
        <span>{tr("Working out")}</span>
      </div>
      <div className="board-prompt">{tr.content(work.prompt)}</div>
      <div
        className="board-tools"
        role="group"
        aria-label={tr("Drawing tools")}
      >
        <Toggle.Root
          title={tr("Pencil")}
          aria-label={tr("Pencil")}
          pressed={tool === "draw" && !panel}
          onClick={() => {
            setTool("draw");
            setPanel(null);
          }}
        >
          <Pencil />
        </Toggle.Root>
        <Toggle.Root
          title={tr("Erase whole strokes")}
          aria-label={tr("Eraser")}
          pressed={tool === "erase" && !panel}
          onClick={() => {
            setTool("erase");
            setPanel(null);
          }}
        >
          <Eraser />
        </Toggle.Root>
        <Toggle.Root
          ref={noteButton}
          aria-label={tr("Sticky note")}
          title={tr("Sticky note")}
          pressed={panel === "note"}
          onClick={() => pick("note")}
        >
          <StickyNote />
        </Toggle.Root>
        <Toggle.Root
          ref={stickerButton}
          aria-label={tr("Emoji sticker")}
          title={tr("Emoji sticker")}
          pressed={panel === "sticker"}
          onClick={() => pick("sticker")}
        >
          <Smile />
        </Toggle.Root>
        <button
          className="ml-auto"
          title={tr("Undo")}
          aria-label={tr("Undo")}
          disabled={!past.length}
          onClick={() => {
            setPanel(null);
            setFuture([...future, board]);
            change(past.at(-1)!);
            setPast(past.slice(0, -1));
          }}
        >
          <Undo2 />
        </button>
        <button
          title={tr("Redo")}
          aria-label={tr("Redo")}
          disabled={!future.length}
          onClick={() => {
            setPanel(null);
            setPast([...past, board]);
            change(future.at(-1)!);
            setFuture(future.slice(0, -1));
          }}
        >
          <Redo2 />
        </button>
        <ConfirmAction
          cancel={tr("Cancel")}
          title={tr("Clear board")}
          description={tr(
            "Clear this board? A saved copy stays until you update or delete it.",
          )}
          action={tr("Clear")}
          onConfirm={() => {
            setPanel(null);
            commit(blank);
          }}
          trigger={
            <button
              title={tr("Clear board")}
              aria-label={tr("Clear board")}
              disabled={!clearable}
            >
              <Trash2 />
            </button>
          }
        />
      </div>
      {panel ? (
        <div className="picker">
          <button
            className="float-right"
            aria-label={tr("Cancel")}
            onClick={closePicker}
          >
            <X size={18} />
          </button>
          {panel === "note" ? (
            <>
              <input
                ref={focusNote}
                aria-label={tr("Note text")}
                maxLength={36}
                autoComplete="off"
                spellCheck={false}
                placeholder={tr("Write a short note")}
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.nativeEvent.isComposing &&
                    text.trim()
                  )
                    put("note", text.trim());
                }}
              />
              <div className="palette">
                {Object.entries(papers).map(([label, c]) => (
                  <Toggle.Root
                    key={label}
                    aria-label={tr.content(label) + tr(" paper")}
                    pressed={paper === c}
                    onClick={() => setPaper(c)}
                  >
                    <span style={{ backgroundColor: c }}>
                      {paper === c && <Check size={16} />}
                    </span>
                  </Toggle.Root>
                ))}
                <button
                  disabled={!text.trim()}
                  onClick={() => put("note", text.trim())}
                >
                  {selected === undefined ? tr("Add note") : tr("Update")}
                </button>
              </div>
            </>
          ) : (
            <div className="palette">
              {stickers.map((s, i) => (
                <button
                  ref={i === 0 ? focusSticker : undefined}
                  key={s}
                  onClick={() => put("sticker", s)}
                >
                  {s}
                </button>
              ))}
            </div>
          )}
          {selected !== undefined && (
            <div
              className="flex flex-wrap gap-1"
              role="group"
              aria-label={tr("Edit selected item")}
            >
              <span className="sr-only" role="status">
                {board.pieces[selected] &&
                  tr("Position {x} across, {y} down", {
                    x: board.pieces[selected].x,
                    y: board.pieces[selected].y,
                  })}
              </span>
              {(
                [
                  [tr("Left"), -24, 0],
                  [tr("Right"), 24, 0],
                  [tr("Up"), 0, -24],
                  [tr("Down"), 0, 24],
                ] as const
              ).map(([label, dx, dy]) => (
                <button
                  key={label}
                  aria-label={tr("Move ") + label.toLowerCase()}
                  onClick={() =>
                    commit({
                      ...board,
                      pieces: board.pieces.map((piece, i) =>
                        i === selected
                          ? move(piece, piece.x + dx, piece.y + dy)
                          : piece,
                      ),
                    })
                  }
                >
                  {label}
                </button>
              ))}
              <button
                onClick={() => {
                  commit({
                    ...board,
                    pieces: board.pieces.filter((_, i) => i !== selected),
                  });
                  closePicker();
                }}
              >
                {tr("Remove")} {tr(panel)}
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="palette">
          {Object.entries(colours).map(([label, c]) => (
            <Toggle.Root
              key={label}
              aria-label={tr.content(label)}
              title={tr.content(label)}
              pressed={tool === "draw" && ink === c}
              onClick={() => {
                setTool("draw");
                setInk(c);
              }}
            >
              <span style={{ backgroundColor: c, color: "white" }}>
                {tool === "draw" && ink === c && <Check size={16} />}
              </span>
            </Toggle.Root>
          ))}
        </div>
      )}
      <div
        className={"paper " + tool}
        role="group"
        aria-label={tr("Drawing area")}
        onPointerDown={start}
        onPointerMove={(e) => {
          const g = gesture.current;
          if (g?.pointer === e.pointerId) update(g, point(e));
        }}
        onPointerUp={stop}
        onLostPointerCapture={(e) => {
          if (gesture.current?.pointer === e.pointerId) {
            gesture.current = null;
            setPreview(undefined);
          }
        }}
      >
        <Sheet
          board={preview ?? board}
          edit={(i) => pick(board.pieces[i].kind, i)}
        />
      </div>
      <small>
        {board.pieces.length
          ? tr(
              "Select a note or sticker to move or edit it. You can also drag it.",
            )
          : tool === "erase"
            ? tr("Touch a pencil stroke to erase it.")
            : tr("Draw with a finger, stylus or mouse.")}
      </small>
      {!clearable && saved ? (
        <ConfirmAction
          cancel={tr("Cancel")}
          title={tr("Delete saved working")}
          description={tr("Delete this saved board from this browser?")}
          action={tr("Delete")}
          onConfirm={save}
          trigger={
            <button className="primary">
              <Trash2 />
              {tr("Delete saved working")}
            </button>
          }
        />
      ) : (
        <button
          className="primary"
          disabled={clean || !clearable}
          onClick={save}
        >
          {clean ? <Check /> : <Save />}
          {clean ? tr("Saved on this device") : tr("Save my working")}
        </button>
      )}
      <small role="status">
        {clean && <span className="sr-only">{tr("Working saved.")} </span>}
        {error ||
          tr(
            "Only saved working survives a refresh or new lesson. Anyone using this browser profile can view it.",
          )}
      </small>
    </>
  );
}
