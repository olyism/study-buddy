export type Point = { x: number; y: number };
export type Stroke = { colour: string; points: Point[] };
export type Piece = Point & {
  kind: "note" | "sticker";
  text: string;
  colour: string;
};
export type Board = { ink: Stroke[]; pieces: Piece[] };
export const blank: Board = { ink: [], pieces: [] };
export type Working = { board: Board; prompt: string; date: string };
export type Book = Record<string, Working>;
export const bookKey = "study-buddy.working.v1";
export function hasWork(board: Board) {
  return board.ink.length + board.pieces.length > 0;
}

export function readBook(): Book {
  const raw = localStorage.getItem(bookKey);
  if (!raw) return {};
  const book: Book = JSON.parse(raw);
  for (const entry of Object.values(book)) {
    if (
      !Array.isArray(entry.board.ink) ||
      !Array.isArray(entry.board.pieces) ||
      entry.board.ink.some((s) => !Array.isArray(s.points))
    )
      throw Error("Invalid board");
  }
  return book;
}

export const width = 600,
  height = 480;
export function move(piece: Piece, x: number, y: number) {
  const note = piece.kind === "note";
  return {
    ...piece,
    x: Math.max(0, Math.min(width - (note ? 198 : 70), x)),
    y: Math.max(0, Math.min(height - (note ? 150 : 70), y)),
  };
}

// Sample each segment, including long ones from fast mouse or stylus movements.
export function touches(stroke: Stroke, p: Point) {
  return stroke.points.some((a, i) => {
    const b = stroke.points[i + 1] ?? a;
    const dx = b.x - a.x,
      dy = b.y - a.y;
    const t = Math.max(
      0,
      Math.min(
        1,
        ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy || 1),
      ),
    );
    return Math.hypot(p.x - a.x - t * dx, p.y - a.y - t * dy) <= 14;
  });
}
