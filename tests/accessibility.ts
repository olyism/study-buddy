import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

export async function audit(page: Page, state: string) {
  if (!process.env.AUDIT) return;
  test.setTimeout(90_000);
  page.setDefaultTimeout(8000);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.allSettled(
      document
        .getAnimations()
        .filter((a) => a.effect?.getTiming().iterations !== Infinity)
        .map((a) => a.finished),
    );
  });
  await page.screenshot({
    path: test.info().outputPath(state + ".png"),
    fullPage: !(await page
      .locator(".modal:visible, #working-panel:visible")
      .count()),
  });
  const width = await page.evaluate(
    () => document.documentElement.scrollWidth - innerWidth,
  );
  if (width > 1)
    console.log(
      "OVERFLOW",
      state,
      await page.evaluate(() =>
        Array.from(document.querySelectorAll("*"))
          .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
          .map((el) => el.tagName + "." + el.className)
          .slice(0, 10),
      ),
    );
  expect.soft(width, state + " horizontal overflow").toBeLessThanOrEqual(1);
  const scanner = new AxeBuilder({ page });
  // The underlying page is inert while a modal owns the accessibility tree.
  if (
    await page
      .locator('[role="dialog"][aria-modal="true"]:visible, .modal:visible')
      .count()
  ) {
    await expect(page.locator(".shell")).toHaveJSProperty("inert", true);
    scanner.include(
      (await page.getByRole("alertdialog").count())
        ? '[role="alertdialog"]'
        : '[role="dialog"]',
    );
  }
  const { violations } = await scanner.analyze();
  for (const issue of violations) {
    console.log(
      "A11Y",
      state,
      issue.id,
      issue.nodes
        .map((n) => n.target.join(" ") + ": " + n.failureSummary)
        .join(" | ")
        .slice(0, 500),
    );
  }
  expect
    .soft(
      violations.map((v) => v.id),
      state,
    )
    .toEqual([]);
}
