import { audit } from "./accessibility";
import { test, expect } from "@playwright/test";
for (const stretch of [false, true])
  test(stretch ? "stretch" : "supported", async ({ page }, info) => {
    const requests: string[] = [];
    page.on("request", (r) => {
      if (r.method() !== "GET" || !r.url().startsWith("http://127.0.0.1:3271/"))
        requests.push(r.url());
    });
    await page.goto("/app");
    const click = (name: string) =>
      page.getByRole("button", { name, exact: true }).click();
    const input = page.getByRole("textbox");
    const answer = async (n: string) => {
      await input.fill(n);
      await input.press("Enter");
    };
    await page.screenshot({ path: info.outputPath("start.png") });
    await click("How it works");
    await page.keyboard.press("Escape");
    await click("Start lesson");
    await answer("abc");
    await expect(page.locator("form").getByRole("alert")).toBeVisible();
    await audit(page, "error");
    await input.fill("14");
    await page.getByRole("button", { name: "Continue" }).dblclick();
    await expect(page.getByText("Question 2 of 3")).toBeVisible();
    await audit(page, "choice");
    await page.getByText("80%", { exact: true }).click();
    await answer("72");
    await page
      .getByText(stretch ? "The original price" : "The sale price", {
        exact: true,
      })
      .click();
    await page.getByText(stretch ? "48 ÷ 0.8" : "48 × 1.2").click();
    await answer(stretch ? "60" : "57.60");
    await audit(page, "example");
    await expect(page.getByRole("heading")).toHaveText(
      stretch ? "Ready for a stretch?" : "Work back to 100%",
    );
    await click("Try a fresh question");
    await answer(stretch ? "80" : "72");
    await expect(page.getByText("You got it!")).toBeVisible();
    await audit(page, "success");
    await click("Parent view");
    await click("简体中文");
    await expect(page.getByText("本次学习小结")).toBeVisible();
    await audit(page, "summary");
    await click("繁體中文");
    await expect(page.getByText("本次學習小結")).toBeVisible();
    await click("English");
    await expect(page.locator("dd").nth(1)).toContainText(
      stretch
        ? "Finding the original price before an increase"
        : "Working backwards to the original price",
    );
    await expect(page.locator("dd").nth(2)).toContainText("without hints");
    await click("Start again");
    await expect(page.getByText("Start lesson")).toBeVisible();
    expect(requests).toEqual([]);
  });

test("skipped answers stay inconclusive and refresh returns home", async ({
  page,
}) => {
  await page.goto("/app");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Start lesson");
  for (let i = 0; i < 3; i++) await click("I’m not sure");
  await expect(page.getByRole("heading")).toHaveText("Start with 10%");
  await click("Try a fresh question");
  await click("I’m not sure");
  await click("Parent view");
  await click("English");
  await expect(page.locator("dd").first()).toContainText("more examples");
  await expect(page.locator("dd").nth(2)).toContainText("skipped");
  await page.reload();
  await expect(page.getByText("Start lesson")).toBeVisible();
});

test("resume, weekly report, export and deletion", async ({ page }, info) => {
  await page.goto("/app");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Start lesson");
  await click("I’m not sure");
  await page.reload();
  await click("Resume lesson");
  await expect(page.getByText("Question 2 of 3")).toBeVisible();
  await click("I’m not sure");
  await click("I’m not sure");
  await click("Try a fresh question");
  await page.reload();
  await click("Resume lesson");
  await expect(page.getByText("Final check")).toBeVisible();
  await page.getByRole("textbox").fill("17");
  await click("Continue");
  await click("Start again");
  await click("Weekly report");
  const data = () =>
    page.locator(".metric strong:last-child").allTextContents();
  const original = await data();
  expect(original).toEqual(["1", "0 / 1", "0 / 1", "0 / 1", "—", "1 / 1", "—"]);
  await click("繁體中文");
  expect(await data()).toEqual(original);
  await click("English");
  expect(await data()).toEqual(original);
  await page.screenshot({
    path: info.outputPath("report.png"),
    fullPage: true,
  });
  await click("Last week");
  await expect(page.getByText("No answers recorded this week.")).toBeVisible();
  await click("This week");
  await page.getByRole("button", { name: "Your data" }).click();
  const download = page.waitForEvent("download");
  await click("Download JSON");
  const file = await download;
  const { readFile } = await import("node:fs/promises");
  const exported = JSON.parse(await readFile(await file.path(), "utf8"));
  expect(exported.sessions[0].attempts[3]).toMatchObject({
    helpShown: true,
    outcome: "correct",
    response: { value: 17 },
  });
  await click("Erase progress");
  await click("Cancel");
  expect(await data()).toEqual(original);
  await click("Erase progress");
  await click("Erase everything");
  await page.reload();
  await click("Weekly report");
  await click("English");
  await expect(page.getByText("No answers recorded this week.")).toBeVisible();
});
test("handles failed saves without blocking practice", async ({ page }) => {
  await page.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw Error("quota");
    };
  });
  await page.goto("/app");
  await page.getByText("Start lesson").click();
  await expect(page.locator(".warning")).toContainText("Storage unavailable");
  await page.getByRole("button", { name: "I’m not sure" }).click();
  await expect(page.getByText("Question 2 of 3")).toBeVisible();
  await page.reload();
  await expect(page.getByText("Start lesson")).toBeVisible();
});
test("a later return opens with a memory check and steps up on success", async ({
  page,
}) => {
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.clock.setFixedTime(new Date("2026-10-05T04:00:00Z"));
  await page.goto("/app");
  await click("Start lesson");
  for (let i = 0; i < 3; i++) await click("I’m not sure");
  await click("Try a fresh question");
  await click("I’m not sure");
  await page.clock.setFixedTime(new Date("2026-10-07T04:00:00Z"));
  await page.reload();
  await click("Start lesson");
  await expect(page.getByText("Memory check")).toBeVisible();
  await expect(page.getByRole("heading")).toContainText("15% deposit");
  await page.getByRole("textbox").fill("24");
  await click("Continue");
  await expect(page.getByRole("heading")).toContainText("sale price");
  await click("Pause lesson");
  await click("Weekly report");
  await click("English");
  await expect(page.locator(".checks .metric").last()).toContainText("1 / 1");
  await expect(page.locator(".checks small")).toContainText(
    "Finding a percentage",
  );
});
