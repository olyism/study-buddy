import { audit } from "./accessibility";
import { test, expect, type Page } from "@playwright/test";
import { readFile } from "node:fs/promises";
function button(p: Page, name: string) {
  return p.getByRole("button", { name, exact: true });
}
async function line(page: Page) {
  const box = (await page.locator("#working-panel .paper").boundingBox())!;
  await page.mouse.move(box.x + box.width * 0.2, box.y + box.height * 0.72);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.72, {
    steps: 15,
  });
  await page.mouse.up();
}
test.beforeEach(async ({ page }) => {
  page.setDefaultTimeout(5000);
  await page.goto("/app");
  await button(page, "Start lesson").click();
});
test("draw, edit, save, resume and erase local working", async ({
  page,
}, info) => {
  const click = (s: string) => button(page, s).click();
  await page.getByRole("textbox").fill("14");
  await click("Working out");
  await click("Blue");
  await audit(page, "drawing");
  await line(page);
  const strokes = page.locator("#working-panel polyline");
  await expect(strokes).toHaveAttribute("stroke", "#2165ce");
  await click("Eraser");
  await line(page);
  await expect(strokes).toHaveCount(0);
  await click("Undo");
  await expect(strokes).toHaveCount(1);
  await click("Redo");
  await expect(strokes).toHaveCount(0);
  await click("Undo");
  await click("Pencil");
  await click("Sticky note");
  await page.getByLabel("Note text").fill("one tenth");
  await click("Mint paper");
  await click("Add note");
  const note = button(page, "Edit note one tenth");
  const left = (await note.boundingBox())!.x;
  await note.press("Enter");
  await button(page, "Move right").press("Enter");
  await expect
    .poll(async () => (await note.boundingBox())!.x)
    .toBeGreaterThan(left);
  await audit(page, "editor");
  await page.getByLabel("Note text").fill("10% = $7");
  await click("Update");
  await click("Emoji sticker");
  await click("⭐");
  const star = button(page, "Edit sticker ⭐");
  const before = (await star.boundingBox())!;
  await page.mouse.move(before.x + 10, before.y + 10);
  await page.mouse.down();
  await page.mouse.move(before.x + 145, before.y + 34, { steps: 6 });
  await page.mouse.up();
  await expect
    .poll(async () => (await star.boundingBox())!.x)
    .toBeGreaterThan(before.x + 100);
  await click("Clear board");
  await expect(
    page.getByRole("alertdialog").getByRole("button", { name: "Cancel" }),
  ).toBeFocused();
  await audit(page, "clear-board");
  await page.keyboard.press("Escape");
  await expect(button(page, "Clear board")).toBeFocused();
  await expect(strokes).toHaveCount(1);
  await click("Save my working");
  await expect(button(page, "Saved on this device")).toBeVisible();
  await page.screenshot({ path: info.outputPath("board.png") });
  await page.keyboard.press("Escape");
  await expect(button(page, "Working out")).toBeFocused();
  await expect(page.getByRole("textbox")).toHaveValue("14");
  await click("Working out");
  await click("Edit sticker ⭐");
  await click("Remove sticker");
  await expect(star).toHaveCount(0);
  await page.reload();
  await click("Saved working");
  await audit(page, "gallery");
  await expect(page.locator(".gallery .sticker")).toHaveText("⭐");
  await click("Close working");
  await click("Resume lesson");
  await click("Working out");
  await expect(star).toBeVisible();
  await expect(strokes).toHaveCount(1);
  await click("Back to answer");
  // Closing the board restores focus on the next animation frame.
  await expect(button(page, "Working out")).toBeFocused();
  await page.getByRole("textbox").fill("14");
  await click("Continue");
  await expect(
    page.getByText("Question 2 of 3", { exact: true }),
  ).toBeVisible();
  await click("Working out");
  await expect(strokes).toHaveCount(0);
  await click("Back to answer");
  await click("Pause lesson");
  await click("Weekly report");
  await click("English");
  await page.getByRole("button", { name: "Your data" }).click();
  const pending = page.waitForEvent("download");
  await click("Download JSON");
  expect(await readFile(await (await pending).path(), "utf8")).not.toContain(
    "10% = $7",
  );
  await click("Erase progress");
  await click("Erase everything");
  await page.reload();
  await expect(button(page, "Start lesson")).toBeEnabled();
  await expect(button(page, "Saved working")).toHaveCount(0);
});
test("unsaved boards stay per question and can be saved at the result", async ({
  page,
}) => {
  const click = (s: string) => button(page, s).click();
  for (let i = 0; i < 4; i++) {
    if (i === 3) await click("Try a fresh question");
    await click("Working out");
    await expect(page.locator("#working-panel polyline")).toHaveCount(0);
    await button(page, "Blue").click();
    await line(page);
    await click("Back to answer");
    if (i !== 3) await click("I’m not sure");
  }
  await page.getByRole("textbox").fill("17");
  await click("Continue");
  await expect(page.getByText("You got it!")).toBeVisible();
  await click("Show my working");
  await expect(page.locator(".gallery .board-prompt")).toContainText("$70");
  await click("Next");
  await expect(page.locator(".gallery .board-prompt")).toContainText("$90");
  await click("Save my working");
  await click("Close working");
  await page.reload();
  await click("Saved working");
  await expect(page.locator(".gallery .board-prompt")).toContainText("$90");
  await expect(button(page, "Next")).toBeDisabled();
  await click("Delete saved working");
  await audit(page, "delete-board");
  await click("Delete");
  await expect(button(page, "Saved working")).toHaveCount(0);
});
