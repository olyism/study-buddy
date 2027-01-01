import { test, expect } from "@playwright/test";

test("explore the brief and return from the existing app", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    /Raise a child\s+who knows\s+how to learn\./,
  );
  await expect(
    page.getByRole("heading", {
      name: "Nurture the ingenuity in every child.",
    }),
  ).toBeVisible();
  await page.getByRole("link", { name: "See how it works" }).click();
  await expect(page).toHaveURL(/\/en#how$/);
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
  await expect(page).toHaveURL(/\/en#how$/);
  await expect(note).toBeVisible();
  await page.getByRole("link", { name: "Try the demo", exact: true }).click();
  await expect(page).toHaveURL(/\/pilot$/);
  await expect(page.getByText("Fictional demo", { exact: true })).toBeVisible();
});

test("pricing is a preview with no sign-up", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Pricing", exact: true }).click();
  await expect(page).toHaveURL(/\/en\/pricing$/);
  for (const [name, price] of [
    ["Free", 0],
    ["Together", 79],
    ["Teacher Premium", 399],
  ] as const) {
    const plan = page.getByRole("region", { name, exact: true });
    await expect(plan.getByText("A$" + price, { exact: true })).toBeVisible();
  }
  await expect(page.getByText(/A\$790 a year/)).toHaveCount(0);
  const buttons = page.getByRole("button", { name: "Coming soon" });
  await expect(buttons).toHaveCount(3);
  await expect(buttons.first()).toHaveCSS("min-height", "48px");
  const first = await buttons.first().boundingBox();
  const second = await buttons.nth(1).boundingBox();
  if (page.viewportSize()!.width >= 840) {
    expect(second!.x).toBeGreaterThan(first!.x);
    expect(second!.y).toBeCloseTo(first!.y, 0);
  } else {
    expect(second!.y).toBeGreaterThan(first!.y);
  }
  for (const button of await buttons.all()) await expect(button).toBeDisabled();
  await expect(page.locator("form,input")).toHaveCount(0);
  await page.getByRole("link", { name: "Study Buddy home" }).click();
  await expect(page).toHaveURL(/\/en$/);
});

test("design system is directly addressable and outside product navigation", async ({
  page,
}) => {
  for (const route of ["/", "/pricing"]) {
    await page.goto(route);
    await expect(page.locator('a[href^="/design-system"]')).toHaveCount(0);
  }
  await page.goto("/design-system");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  const preview = page
    .frameLocator('iframe[title="Study Buddy Storybook"]')
    .frameLocator("#storybook-preview-iframe");
  await expect(
    preview.getByRole("heading", {
      name: "Nurture the ingenuity in every child.",
    }),
  ).toBeVisible({ timeout: 15000 });
});
