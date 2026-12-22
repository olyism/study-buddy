import { test, expect } from "@playwright/test";
for (const stretch of [false, true])
  test(stretch ? "stretch" : "supported", async ({ page }, info) => {
    const requests: string[] = [];
    page.on("request", (r) => {
      if (r.method() !== "GET" || !r.url().startsWith("http://127.0.0.1:3271/"))
        requests.push(r.url());
    });
    await page.goto("/");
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
    await input.fill("14");
    await page.getByRole("button", { name: "Continue" }).dblclick();
    await expect(page.getByText("Question 2 of 3")).toBeVisible();
    await page.getByText("80%", { exact: true }).click();
    await answer("72");
    await page
      .getByText(stretch ? "The original price" : "The sale price", {
        exact: true,
      })
      .click();
    await page.getByText(stretch ? "48 ÷ 0.8" : "48 × 1.2").click();
    await answer(stretch ? "60" : "57.60");
    await expect(page.getByRole("heading")).toHaveText(
      stretch ? "Ready for a stretch?" : "Work back to 100%",
    );
    await click("Try a fresh question");
    await answer(stretch ? "80" : "72");
    await expect(page.getByText("You got it!")).toBeVisible();
    await click("Parent view");
    await expect(page.getByText("本次学习小结")).toBeVisible();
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

test("skipped answers stay inconclusive and refresh clears the lesson", async ({
  page,
}) => {
  await page.goto("/");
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
