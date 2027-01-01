import { expect, test } from "vitest";
import { encore, split } from "./cloud-club";
test("encore checks the requested part, including a three-way split", () => {
  expect(encore.tracks.map((t) => split(t).key)).toEqual([20, 32, 15]);
  for (const track of encore.tracks) {
    expect(Number.isInteger(split(track).share)).toBe(true);
    expect(track.question).toContain(track.parts.join(" to "));
    expect(track.question).toContain(String(track.total));
  }
});
