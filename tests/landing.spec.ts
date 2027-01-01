import { test, expect } from "@playwright/test";

test("explore the brief and return from the existing app", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "See a sample brief" }).click();
  await expect(page).toHaveURL(/\/#week$/);
  const note = page.getByRole("article");
  await expect(note).toContainText("without a hint");
  const choices = page.getByRole("radiogroup", {
    name: "Choose a sample outcome",
  });
  await choices
    .getByRole("radio", { name: "Worked it out" })
    .press("ArrowRight");
  const hint = choices.getByRole("radio", { name: "Needed a hint" });
  await expect(hint).toBeFocused();
  await expect(hint).toBeChecked();
  await expect(hint).toHaveCSS("background-color", "rgb(17, 63, 52)");
  await expect(hint).toHaveCSS("min-height", "44px");
  await expect(note).toContainText("Offer to draw");
  await page.getByRole("radio", { name: "Skipped the follow-up" }).click();
  await expect(note).toContainText("Leave the invitation");
  await page.getByRole("link", { name: "Open app" }).click();
  await expect(page).toHaveURL(/\/app$/);
  await expect(
    page.getByRole("button", { name: "Start lesson", exact: true }),
  ).toBeVisible();
  await page.goBack();
  await expect(page).toHaveURL(/\/#week$/);
  await expect(note).toBeVisible();
  await page.getByRole("link", { name: "Try the demo", exact: true }).click();
  await expect(page).toHaveURL(/\/pilot$/);
  await expect(page.getByText("Fictional demo", { exact: true })).toBeVisible();
});
