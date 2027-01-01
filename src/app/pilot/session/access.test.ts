import { expect, it } from "vitest";
import { viewVersion, project, allowed } from "./access";
import { start, move } from "../../../learning/pilot";
it("preserves the version across reordered JSONB keys but detects real edits", () => {
  const state = start();
  const sorted = JSON.parse(
    JSON.stringify(state, (_, v) =>
      v && typeof v === "object" && !Array.isArray(v)
        ? Object.fromEntries(Object.entries(v).reverse())
        : v,
    ),
  );
  expect(viewVersion("s", state)).toBe(viewVersion("s", sorted));
  expect(viewVersion("s", state)).not.toBe(
    viewVersion("s", move(state, "choose")),
  );
});
it("keeps a parent's decision out of the learner view and private work out of the parent view", () => {
  const s = start();
  expect(project("learner", move(s, { plan: "Leave space" }))).toEqual(
    project("learner", s),
  );
  expect(project("parent", move(s, "choose"))).toEqual(project("parent", s));
  expect(allowed("parent", "approve")).toBe(false);
  expect(allowed("learner", { plan: "Offer help" })).toBe(false);
});
