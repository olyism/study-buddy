import { audit } from "./accessibility";
import { expect, test } from "@playwright/test";
import { readFile } from "node:fs/promises";
test("profile, diagnostic, daily practice and weekly family report", async ({
  page,
}) => {
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.goto("/app");
  await click("Set up my profile");
  await audit(page, "profile");
  await page.getByRole("radio", { name: "Music" }).click();
  await page.getByRole("radio", { name: "8", exact: true }).click();
  await click("Save profile");
  await audit(page, "goal");
  await page.reload();
  await expect(page.getByText(/Year 8 · Music/)).toBeVisible();
  await click("Take starting check");
  await audit(page, "diagnostic");
  await expect(page.getByRole("heading")).toContainText("music festival");
  await page.getByRole("textbox").fill("21");
  await click("Submit answer");
  await page.reload();
  await click("Resume practice");
  for (let i = 0; i < 5; i++) await click("I’m not sure");
  await expect(page.getByText(/1 of 6 correct/)).toBeVisible();
  await audit(page, "results");
  await click("Finish session");
  await click("Start daily practice");
  await audit(page, "practice");
  await expect(page.getByRole("heading")).toContainText("album");
  for (let i = 0; i < 5; i++) {
    await click("I’m not sure");
    if (i !== 4) await click("Next question");
  }
  await click("Finish session");
  await expect(page.getByText(/2 \/ 2 sessions/)).toBeVisible();
  await click("Weekly report");
  await click("English");
  await audit(page, "weekly");
  await expect(page.getByText("Topics practised · 6/6")).toBeVisible();
  await expect(page.locator(".trend")).toHaveCount(4);
  const download = page.waitForEvent("download");
  await click("Download weekly report");
  expect(await readFile(await (await download).path(), "utf8")).toContain(
    "1/11 · 2",
  );
  await click("Last week");
  await expect(page.getByText("Topics practised · 0/6")).toBeVisible();
  await page.getByRole("button", { name: "Your data" }).click();
  await click("Erase progress");
  await audit(page, "erase");
  await click("Erase everything");
  await page.reload();
  await expect(page.getByText("Set up my profile")).toBeVisible();
});
test("photo, transcription review, marking and parent consent", async ({
  page,
}) => {
  const tasks: string[] = [];
  await page.route("**/api/coach", async (route) => {
    if (route.request().method() === "GET")
      return route.fulfill({ json: { enabled: true } });
    const data = route.request().postDataJSON();
    expect(data.consent).toBe(true);
    if (data.task === "mark") {
      expect(data.image).toBeUndefined();
      expect(data.confirmed).toBe(true);
      expect(data.work).toBe("4+5=9");
    }
    tasks.push(data.task);
    await route.fulfill({
      json: { message: data.task === "read" ? "4+5=8" : "Good work" },
    });
  });
  await page.goto("/app");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  async function approve(name: string) {
    await page.getByLabel("Family access code").fill("test");
    await page.locator("input[name=agree]").check();
    await click(name);
  }
  await click("Homework");
  await audit(page, "homework");
  await page.locator("input[type=file]").setInputFiles({
    name: "sample.png",
    mimeType: "image/png",
    buffer: await page.screenshot(),
  });
  await expect(page.getByText("Read handwriting")).toBeVisible();
  await audit(page, "consent");
  expect(tasks).toEqual([]);
  await approve("Read handwriting");
  const work = page.locator("textarea");
  await expect(work).toHaveValue("4+5=8");
  const checked = page.getByRole("checkbox", { name: /I checked the text/ });
  await checked.check();
  await audit(page, "mark");
  await work.fill("4+5=9");
  await expect(checked).not.toBeChecked();
  await checked.check();
  await approve("Check my work");
  await expect(page.getByText("Good work")).toBeVisible();
  await click("Back to dashboard");
  await click("Weekly report");
  await click("English");
  await click("Parent AI advisor");
  await audit(page, "advisor");
  expect(tasks).toEqual(["read", "mark"]);
  await approve("Get advice");
  await expect(page.getByText("Good work")).toBeVisible();
  expect(tasks).toEqual(["read", "mark", "advice"]);
});
