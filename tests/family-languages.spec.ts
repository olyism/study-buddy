import { test, expect, type Page } from "@playwright/test";
import { audit } from "./accessibility";
import { start, parentView } from "../src/learning/pilot";

const choose = (page: Page, locale: string) =>
  page.getByRole("combobox").selectOption(locale);
const button = (page: Page, name: string) =>
  page.getByRole("button", { name, exact: true });
const denied = {
  error: "Check your sign-in details or ask for a fresh invitation.",
};

test("parent and learner localize first sign-in, pairing and revocation independently", async ({
  page: parent,
  browser,
  baseURL,
}, info) => {
  const context = await browser.newContext({
    baseURL,
    locale: "zh-TW",
    viewport: parent.viewportSize(),
  });
  try {
    const learner = await context.newPage();
    let signedIn = false,
      paired = false,
      pendingCode = "",
      attempts = 0;
    await parent.addInitScript(() =>
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async () => {
            throw Error();
          },
        },
      }),
    );
    await parent.route("**/api/family", async (route) => {
      const { op } = route.request().postDataJSON();
      if (op === "login") {
        attempts++;
        if (attempts === 1) return route.fulfill({ status: 401, json: denied });
        if (attempts <= 3)
          return route.fulfill({
            status: 401,
            json: {
              change: true,
              error:
                attempts === 2
                  ? "Choose a new password of at least 12 characters."
                  : "Choose a different password and try again.",
            },
          });
        signedIn = true;
        return route.fulfill({ json: { ok: true } });
      }
      if (!signedIn) return route.fulfill({ status: 401, json: denied });
      if (op === "pair") {
        pendingCode = crypto.randomUUID().slice(0, 16);
        return route.fulfill({
          json: { code: pendingCode },
        });
      }
      if (op === "revoke") {
        paired = false;
        pendingCode = "";
        return route.fulfill({ json: { ok: true } });
      }
      return route.fulfill({
        json: {
          paired,
          pairing: !!pendingCode,
          view: parentView(start()),
          version: "sample",
        },
      });
    });
    await learner.route("**/api/family", async (route) => {
      const { op } = route.request().postDataJSON();
      if (
        op === "login" &&
        pendingCode &&
        route.request().postDataJSON().code === pendingCode
      ) {
        pendingCode = "";
        paired = true;
        return route.fulfill({ json: { ok: true } });
      }
      if (!paired) return route.fulfill({ status: 401, json: denied });
      return route.fulfill({ json: { view: start(), version: "sample" } });
    });
    await parent.goto("/parent");
    await choose(parent, "zh-Hans");
    await expect(parent).toHaveTitle("家长端 · Study Buddy");
    await expect(
      parent.getByRole("heading", { name: "家长登录" }),
    ).toBeVisible();
    const email = parent.getByLabel("邮箱地址");
    await button(parent, "登录").click();
    await expect(email).toBeFocused();
    await expect(email).toHaveJSProperty(
      "validationMessage",
      "请输入有效的邮箱地址。",
    );
    await audit(parent, "parent-login");
    await email.fill("example@example.invalid");
    await parent.getByLabel("密码", { exact: true }).fill(crypto.randomUUID());
    await button(parent, "登录").press("Enter");
    await expect(parent.getByRole("main").getByRole("alert")).toContainText(
      "邮箱和密码",
    );
    await button(parent, "登录").click();
    await expect(parent.getByRole("main").getByRole("alert")).toContainText(
      "12 个字符",
    );
    await choose(parent, "zh-Hant");
    await expect(parent.getByRole("main").getByRole("alert")).toContainText(
      "12 個字元",
    );
    await expect(parent.getByLabel("臨時密碼")).toBeVisible();
    await parent.getByLabel(/新密碼/).fill(crypto.randomUUID());
    await button(parent, "儲存新密碼並登入").click();
    await expect(parent.getByRole("main").getByRole("alert")).toContainText(
      "請換一組新密碼",
    );
    await button(parent, "儲存新密碼並登入").click();
    await expect(
      parent.getByRole("heading", { name: "帳號與家庭" }),
    ).toBeVisible();
    if (info.project.name === "tablet")
      await parent.setViewportSize({ width: 1440, height: 900 });
    await audit(parent, "family-settings");
    await learner.goto("/learner");
    await expect(learner).toHaveTitle("學生端 · Study Buddy");
    await expect(
      learner.getByRole("heading", { name: "學生登入" }),
    ).toBeVisible();
    const field = learner.getByLabel("一次性配對碼");
    await button(learner, "配對這台裝置").click();
    await expect(field).toHaveJSProperty("validationMessage", "請輸入配對碼。");
    await audit(learner, "learner-login");
    await field.fill(crypto.randomUUID().slice(0, 16));
    await field.press("Enter");
    await expect(learner.getByRole("main").getByRole("alert")).toContainText(
      "請確認配對碼",
    );
    await choose(learner, "zh-Hans");
    await expect(learner.getByRole("main").getByRole("alert")).toContainText(
      "请检查配对码",
    );
    await button(parent, "產生配對碼").click();
    await expect(parent.getByText(/10 分鐘內有效/)).toBeVisible();
    await button(parent, "複製配對碼").click();
    await expect(parent.getByText(/無法自動複製/)).toBeVisible();
    await choose(parent, "zh-Hans");
    await button(parent, "重新生成配对码").click();
    await expect(button(parent, "重新生成配对码")).toBeEnabled();
    await expect(parent.getByText(/10 分钟内有效/)).toBeVisible();
    await learner
      .getByLabel("一次性配对码")
      .fill(await parent.locator("code").innerText());
    await button(learner, "配对这台设备").click();
    await expect(button(learner, "开始答题")).toBeVisible();
    await expect(parent.getByText(/孩子的设备已配对/)).toBeVisible({
      timeout: 8000,
    });
    await button(parent, "解除配对并取消配对码").click();
    await expect(parent.getByText(/之前的配对码已失效/)).toBeVisible();
    await expect(learner.getByRole("main").getByRole("alert")).toContainText(
      "这台设备需要重新配对",
      {
        timeout: 8000,
      },
    );
    await choose(learner, "zh-Hant");
    await expect(learner.getByRole("main").getByRole("alert")).toContainText(
      "這台裝置需要重新配對",
    );
  } finally {
    await context.close();
  }
});

test("family service errors stay localized and never refer to the demo", async ({
  page,
}) => {
  await page.route("**/api/family", (route) =>
    route.fulfill({
      status: 503,
      json: { error: "Family access is unavailable." },
    }),
  );
  await page.goto("/parent");
  await choose(page, "zh-Hans");
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "暂时无法使用家庭账号",
  );
  await page.route("**/api/family", (route) => route.abort());
  await page.goto("/learner");
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "无法连接到家庭账号",
  );
  await choose(page, "zh-Hant");
  await expect(page.getByRole("main").getByRole("alert")).toContainText(
    "無法連上家庭帳號",
  );
});
