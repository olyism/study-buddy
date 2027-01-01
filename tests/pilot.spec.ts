import { audit } from "./accessibility";
import { test, expect, type Page } from "@playwright/test";
const click = (p: Page, name: string) =>
  p.getByRole("button", { name, exact: true }).click();

async function codes(p: Page) {
  await p.goto("/pilot");
  await click(p, "Create demo codes");
  const [learner, parent] = await Promise.all(
    ["learner", "parent"].map((r) =>
      p
        .getByLabel("Copy " + r + " code")
        .locator("code")
        .innerText(),
    ),
  );
  return { learner, parent };
}

async function login(
  p: Page,
  role: "learner" | "parent",
  code: string,
  expectedStatus: 200 | 401 = 200,
) {
  await p.goto("/pilot?role=" + role);
  // Pilot moves focus after the initial session read. Let that finish before
  // WebKit starts editing the password field.
  await expect(
    p.getByRole("heading", { name: new RegExp(`^${role} sign-in$`, "i") }),
  ).toBeFocused();
  await p.getByLabel(role + " code").fill(code);
  const [response] = await Promise.all([
    p.waitForResponse(
      (res) =>
        new URL(res.url()).pathname === "/pilot/session" &&
        res.request().method() === "POST" &&
        res.request().postDataJSON().op === "login",
      { timeout: 5000 },
    ),
    click(p, "Sign in"),
  ]);
  expect(response.status(), `${role} demo sign-in`).toBe(expectedStatus);
  // A successful login is followed by a separate session read.
  if (expectedStatus === 200)
    await expect(p.getByRole("button", { name: "Sign out" })).toBeVisible();
}

async function walkthrough(p: Page) {
  const pair = await codes(p);
  await audit(p, "codes");
  await login(p, "learner", pair.learner);
  await audit(p, "choose");
  await click(p, "Start question");
  await click(p, "Hint");
  await expect(p.getByText("What does 42 count?")).toBeVisible();
  await audit(p, "hint");
  await p.getByLabel("Your answer").fill("30");
  await p.getByLabel("Your answer").press("Enter");
  await click(p, "Demo · Four days later");
  await audit(p, "invite");
  await click(p, "Give it a go");
  await p.getByLabel("Your answer").fill("12");
  await click(p, "Check answer");
  await audit(p, "feedback");
  await click(p, "Review note");
  await expect(p.getByText(/12 minutes without a hint/)).toBeVisible();
  await audit(p, "review");
  const rehearsal = p.getByRole("checkbox", { name: "Rehearsal" });
  await rehearsal.press("Space");
  await expect(rehearsal).not.toBeChecked();
  await expect(p.getByText(/12 minutes without a hint/)).toHaveCount(0);
  await rehearsal.press("Space");
  await expect(rehearsal).toBeChecked();
  return pair;
}
test("a separate parent browser sees only approved details after deciding, then loses access", async ({
  page,
  browser,
  baseURL,
}) => {
  const pair = await walkthrough(page);
  await click(page, "Share this note");
  await expect(page.getByText("You shared this note.")).toBeVisible();
  await audit(page, "shared");
  await page.reload();
  await expect(page.getByText("You shared this note.")).toBeVisible();
  const context = await browser.newContext({
    baseURL,
    viewport: page.viewportSize(),
  });
  const parent = await context.newPage();
  try {
    await login(parent, "parent", pair.parent);
    const note = parent.getByText(/12 minutes without a hint/);
    await expect(parent.getByText("Check together")).toBeVisible();
    await audit(parent, "plan");
    await expect(note).toHaveCount(0);
    await click(parent, "Check together");
    await expect(note).toBeVisible();
    await audit(parent, "parent-note");
    await click(parent, "Leave space");
    await expect(parent.getByText(/changed your plan/)).toBeVisible();
    await click(page, "Withdraw sharing");
    await expect(note).toHaveCount(0, { timeout: 8000 });
    await expect(parent.getByText(/changed your plan/)).toHaveCount(0);
    await click(page, "Reset");
    await expect(page.getByText("Start question")).toBeVisible();
    await parent.reload();
    await expect(parent.getByText("Check together")).toBeVisible();
  } finally {
    await context.close();
  }
});
test("declining leaves no trace after signing out and entering the parent route", async ({
  page: p,
}) => {
  const pair = await walkthrough(p);
  await click(p, "Keep private");
  await expect(p.getByText(/Private. Your parent/)).toBeVisible();
  await click(p, "Sign out");
  await expect(p.getByText("Sign in", { exact: true })).toBeVisible();
  await login(p, "parent", pair.parent);
  await click(p, "Offer help");
  await expect(p.getByText(/Plan selected/)).toBeVisible();
  await expect(p.locator("main")).not.toContainText(
    /private|minutes|shared|badges/i,
  );
  await p.goBack();
  await expect(p.getByLabel("learner code")).toBeVisible();
});
test("codes and session permissions are role-bound", async ({ page: p }) => {
  const pair = await codes(p);
  await login(p, "parent", pair.learner, 401);
  await expect(p.locator("p[role=alert]")).toContainText("Check your code");
  await login(p, "parent", pair.parent);
  await expect(p.getByText("Check together")).toBeVisible();
  const checks = await p.evaluate(async () => {
    const post = async (data: unknown) =>
      fetch("/pilot/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
    return [
      (await post({ op: "read", role: "learner" })).status,
      (await post({ op: "move", role: "parent", event: "approve" })).status,
      Object.keys(
        (await (await post({ op: "read", role: "parent" })).json()).view,
      ),
    ];
  });
  expect(checks).toEqual([401, 403, ["update"]]);
});

test("a second family's parent cannot see an approved note", async ({
  page,
}) => {
  const unrelated = await codes(page);
  await walkthrough(page);
  await click(page, "Share this note");
  await expect(page.getByText("You shared this note.")).toBeVisible();
  await click(page, "Sign out");
  await expect(page.getByLabel("learner code")).toBeVisible();
  await login(page, "parent", unrelated.parent);
  await click(page, "Offer help");
  await expect(page.getByText("Plan selected.")).toBeVisible();
  await expect(page.locator("main")).not.toContainText(
    /shared|minutes|badges/i,
  );
});
