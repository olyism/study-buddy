import { expect, it, vi, afterEach } from "vitest";
import { blank, hasWork, move, readBook, touches } from "./model";

afterEach(() => vi.unstubAllGlobals());
it("erases across sparse strokes without extending beyond endpoints", () => {
  const path = {
    points: [
      { x: 10, y: 50 },
      { x: 510, y: 50 },
    ],
    colour: "black",
  };
  expect(touches(path, { x: 230, y: 55 })).toBe(true);
  expect(touches(path, { x: 540, y: 50 })).toBe(false);
  expect(
    touches({ ...path, points: path.points.slice(0, 1) }, { x: 10, y: 50 }),
  ).toBe(true);
});
it("keeps the full note or sticker visible when dragged past an edge", () => {
  const note = {
    x: 0,
    y: 0,
    kind: "note" as const,
    text: "14",
    colour: "yellow",
  };
  expect(move(note, 700, -40)).toMatchObject({ x: 402, y: 0 });
  expect(move({ ...note, kind: "sticker" }, -15, 800)).toMatchObject({
    x: 0,
    y: 410,
  });
  expect(hasWork(blank)).toBe(false);
  expect(hasWork({ ...blank, pieces: [note] })).toBe(true);
});
it("loads saved snapshots separately from lesson history", () => {
  const data = { one: { prompt: "Example", board: blank, date: "2026-12-22" } };
  const getItem = vi.fn(() => JSON.stringify(data));
  vi.stubGlobal("localStorage", { getItem });
  expect(readBook()).toEqual(data);
  expect(getItem).toHaveBeenCalledWith("study-buddy.working.v1");
  getItem.mockReturnValue("invalid");
  expect(readBook).toThrow();
});
