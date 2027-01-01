import { test, expect } from "@playwright/test";
import { audit } from "./accessibility";

test.use({ locale: "zh-TW" });
test("localized URLs, SEO, preference and practice continuity", async ({
  page,
}) => {
  await page.goto("/pricing?source=test");
  await expect(page).toHaveURL(/\/zh\/pricing\?source=test$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-Hant");
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    /\/zh\/pricing$/,
  );
  await expect(page.locator('link[hreflang="zh-Hans"]')).toHaveAttribute(
    "href",
    /\/ch\/pricing$/,
  );
  await expect(page.getByText("即將推出")).toHaveCount(3);
  await audit(page, "traditional-pricing");
  const select = page.getByRole("combobox");
  await page.locator('a[href="/zh/pricing"]').focus();
  await page.keyboard.press("Tab");
  await expect(select).toBeFocused();
  await select.selectOption("zh-Hans");
  await expect(page).toHaveURL(/\/ch\/pricing\?source=test$/);
  await page.goto("/");
  await expect(page).toHaveURL(/\/ch$/);
  await audit(page, "simplified-home");
  await page.getByRole("link", { name: "打开应用" }).click();
  await expect(page).toHaveURL(/\/app$/);
  await expect(page).toHaveTitle("数学练习 · Study Buddy");
  await page.getByRole("button", { name: "开始课程" }).click();
  await page.getByRole("textbox").fill("14");
  await select.selectOption("en-AU");
  await expect(page.getByRole("textbox")).toHaveValue("14");
  await expect(page).toHaveTitle("Maths practice · Study Buddy");
  await expect(page.getByRole("heading")).toHaveText("What is 20% of $70?");
  await page.reload();
  await expect(select).toHaveValue("en-AU");
  await page.goto("/zh");
  await page.locator('a[href="/pilot"]').first().click();
  await expect(page).toHaveURL(/\/pilot$/);
  await expect(select).toHaveValue("zh-Hant");
  await audit(page, "traditional-demo");
});
test.describe("Simplified", () => {
  test.use({ locale: "zh-SG" });
  test("direct app entry follows browser language", async ({ page }) => {
    await page.goto("/app");
    await expect(page.getByRole("combobox")).toHaveValue("zh-Hans");
    await audit(page, "simplified-app");
    await page
      .goto("/fr/pricing")
      .then((res) => expect(res?.status()).toBe(404));
  });
});
test("desktop language switch keeps the current section", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.goto("/en#faq");
  await page.getByRole("combobox").selectOption("zh-Hant");
  await expect(page).toHaveURL(/\/zh#faq$/);
  await expect(page.locator("header nav")).toBeVisible();
  await audit(page, "desktop-home");
});

test("family and learner copy use the same topic names in both scripts", async ({
  page,
}) => {
  await page.goto("/app");
  const selector = page.getByRole("combobox");
  await expect(page.getByRole("button", { name: /百分率/ })).toBeVisible();
  await page.getByRole("button", { name: "每週學習報告" }).click();
  await expect(page.getByText("百分率", { exact: true })).toBeVisible();
  await expect(page.getByText(/雪梨時間/)).toBeVisible();
  await selector.selectOption("zh-Hans");
  await expect(page.getByText("百分数", { exact: true })).toBeVisible();
  await expect(page.getByText(/悉尼时间/)).toBeVisible();
  await audit(page, "simplified-report");
});
