import { expect, test } from "@playwright/test";
import { audit } from "./accessibility";

test("keyboard navigation, disclosure, modal focus and narrow screens", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto("/");
  await audit(page, "landing");
  const faq = page.locator("#faq button").first();
  await faq.press("Enter");
  await expect(faq).toHaveAttribute("aria-expanded", "true");
  await audit(page, "faq");
  await page.goto("/app");
  const help = page.getByRole("button", { name: "How it works" });
  await help.press("Enter");
  const dialog = page.getByRole("dialog", { name: "How it works" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Tab");
  await expect(dialog.getByRole("button", { name: "Close" })).toBeFocused();
  await audit(page, "help");
  await page.keyboard.press("Escape");
  await expect(help).toBeFocused();
  await audit(page, "dashboard");
  await page.goto("/pilot");
  await audit(page, "setup");
  for (const role of ["learner", "parent"]) {
    await page.goto("/pilot?role=" + role);
    await expect(page.getByLabel(role + " code")).toBeVisible();
    await audit(page, role + "-login");
  }
});

test("desktop skip links, focus order and text spacing", async ({
  page,
  browserName,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [url, name] of [
    ["/", "home"],
    ["/app", "practice"],
    ["/pilot", "demo"],
  ]) {
    await page.goto(url);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    if (url !== "/pilot") {
      await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
      await expect(page.getByRole("link", { name: /Skip to/ })).toBeFocused();
      await page.keyboard.press("Enter");
      await expect(page.getByRole("main")).toBeFocused();
    }
    await audit(page, name + "-desktop");
    await page.addStyleTag({
      content:
        "* {line-height:1.5 !important;letter-spacing:.12em !important;word-spacing:.16em !important} p {margin-bottom:2em !important}",
    });
    await page.setViewportSize({ width: 720, height: 450 });
    await audit(page, name + "-spacing");
    await page.setViewportSize({ width: 1440, height: 900 });
  }
});

test("keyboard lesson and high contrast display", async ({
  page,
  browserName,
}) => {
  if (browserName === "chromium")
    await page.emulateMedia({ forcedColors: "active" });
  await page.goto("/app");
  // press() can run while the server-rendered button is still disabled
  // and local progress has not loaded yet.
  const start = page.getByRole("button", { name: "Start lesson", exact: true });
  await expect(start).toBeEnabled();
  await start.press("Enter");
  const answer = page.getByRole("textbox");
  await answer.fill("14");
  await answer.press("Enter");
  await page.getByRole("button", { name: "Continue" }).press("Enter");
  const first = page.getByRole("radio").first();
  await expect(first).toBeFocused();
  await first.press("Space");
  await expect(first).toBeChecked();
  await audit(page, "keyboard-lesson");
});
