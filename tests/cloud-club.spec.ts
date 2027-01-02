import packs from "../src/content/ratios/weeks.json";
import { test, expect } from "@playwright/test";
import { audit } from "./accessibility";
import { start, move, parentView } from "../src/learning/pilot";

test("local Cloud Club from crew pass to poster", async ({ page }) => {
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  let calls = 0;
  page.on("request", (r) => {
    if (r.url().includes("/api/family")) calls++;
  });
  await page.goto("/learner/cloud-club?mode=show");
  await expect(page.getByText("The debut show")).toBeVisible();
  await audit(page, "club-home");
  await click("Start the show");
  await page.getByRole("radio", { name: /Moon/ }).focus();
  await page.keyboard.press("Space");
  await audit(page, "club-pass");
  await click("Save pass");
  await audit(page, "club-tour");
  await page.getByRole("button", { name: /Merch desk/ }).click();
  await click("Check answer");
  const input = page.locator("#club-answer");
  await expect(input).toBeFocused();
  await click("Get a hint");
  await click("Type instead");
  await page.getByLabel("Type your working").fill("42 / 7");
  await audit(page, "club-hint");
  await input.fill("12");
  await input.press("Enter");
  await click("Try again");
  await input.fill("30");
  await click("Check answer");
  await expect(page.getByText("With a hint")).toBeVisible();
  await click("Preview rehearsal · Day 5");
  await click("Give it a go");
  await expect(page.getByRole("status")).toHaveCount(0);
  await input.fill("12");
  await click("Check answer");
  await expect(page.getByText("That’s right!")).toBeVisible();
  await click("Finish show");
  await click("Open collection");
  await audit(page, "club-collection");
  await click("View poster");
  await expect(page.getByText(/☾ The debut show/)).toBeVisible();
  await click("Back to collection");
  await click("Encore · 3 bonus tracks");
  await audit(page, "encore");
  for (const n of ["20", "32", "15"]) {
    await input.fill(n);
    await click("Check answer");
    await expect(page.getByText("That’s right!")).toBeVisible();
    await click(n === "15" ? "View poster" : "Next track");
  }
  expect(calls).toBe(0);
});

test("family opt-in uses the same activity and honours withdrawal and revocation", async ({
  page,
  browser,
  baseURL,
}) => {
  const parent = await browser.newPage({ baseURL });
  let state = move(
    move(
      move(
        move(
          move(move(move(start(), "choose"), { answer: 30 }), "later"),
          "accept",
        ),
        { answer: 12 },
      ),
      "review",
    ),
    { plan: "Leave space" },
  );
  let revoked = false;
  for (const tab of [parent, page]) {
    await tab.route("**/api/family", async (route) => {
      const { op, event, role } = route.request().postDataJSON();
      if (revoked || role !== (tab === parent ? "parent" : "learner"))
        return route.fulfill({ status: 401, json: {} });
      if (op === "move") state = move(state, event);
      return route.fulfill({
        json: {
          version: "sample",
          view: tab === parent ? parentView(state) : state,
        },
      });
    });
  }
  await parent.goto("/parent");
  await page.goto("/learner");
  await page.getByRole("button", { name: "Cloud Club" }).click();
  await expect(parent.getByText(/They found/)).toHaveCount(0);
  await page.getByRole("button", { name: "Share this note" }).click();
  await expect(parent.getByText(/They found/)).toBeVisible({ timeout: 10000 });
  await page.getByRole("button", { name: "Withdraw sharing" }).click();
  await expect(parent.getByText(/They found/)).toHaveCount(0, {
    timeout: 10000,
  });
  revoked = true;
  await expect(page.getByText("Your parent note")).toHaveCount(0, {
    timeout: 10000,
  });
  await parent.close();
});

test("Cloud Club keeps questions still and honours reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/learner/cloud-club?mode=show");
  const loops = () =>
    page.evaluate(
      () =>
        document
          .getAnimations()
          .filter(
            (animation) =>
              animation.effect?.getTiming().iterations === Infinity,
          ).length,
    );
  await expect.poll(loops).toBeGreaterThan(0);
  await page.getByText("See this week’s setlist").click();
  await page.getByRole("button", { name: /Merch desk/ }).click();
  await expect(
    page.getByRole("heading", { name: "The merch desk" }),
  ).toBeVisible();
  expect(await loops()).toBe(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Home" }).click();
  await expect(
    page.getByRole("heading", { name: "The debut show" }),
  ).toBeVisible();
  expect(await loops()).toBe(0);
});

test("Mint hints and language changes keep the full-width working area and answer", async ({
  page,
}) => {
  await page.goto("/learner/cloud-club?mode=show");
  await page.getByText("See this week’s setlist").click();
  await page.getByRole("button", { name: /Merch desk/ }).click();
  const paper = page.getByRole("img", { name: "Draw your working here" });
  await expect(paper).toBeVisible();
  const box = (await paper.boundingBox())!;
  expect(box.width).toBeGreaterThan(page.viewportSize()!.width * 0.8);
  await page.mouse.move(box.x + 20, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + 80, box.y + 60, { steps: 4 });
  await page.mouse.up();
  const path = page.locator("svg[role=img] path");
  await expect(path).toHaveCount(1);
  const stroke = await path.getAttribute("d");
  await page.locator("#club-answer").fill("30");
  await page.getByRole("button", { name: "Get a hint" }).press("Enter");
  await expect(page.getByText("What does 42 count?")).toBeVisible();
  await page.getByRole("combobox").selectOption("zh-Hans");
  await expect(page.getByText("周边摊位")).toBeVisible();
  await page.getByRole("combobox").selectOption("zh-Hant");
  await expect(page.getByText("周邊商品攤位")).toBeVisible();
  await page.getByRole("button", { name: "收起提示" }).click();
  await expect(path).toHaveAttribute("d", stroke!);
  await expect(page.locator("#club-answer")).toHaveValue("30");
  await page.getByRole("combobox").selectOption("en-AU");
  await page.getByRole("button", { name: "Undo" }).click();
  await expect(path).toHaveCount(0);
  await page.locator("#club-answer").press("Enter");
  await expect(page.getByText("With a hint")).toBeVisible();
});

test("switching presentations preserves only unfinished work", async ({
  page,
}) => {
  let state = move(start(), "choose");
  await page.route("**/api/family", (route) => {
    const { event } = route.request().postDataJSON();
    if (event) state = move(state, event);
    return route.fulfill({ json: { view: state, version: "fixture" } });
  });
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.goto("/learner");
  const input = page.locator("#club-answer");
  await input.fill("30.0");
  await click("Type instead");
  const text = page.getByLabel("Type your working");
  await text.fill("42 ÷ 7");
  await click("Cloud Club");
  await expect(input).toHaveValue("30.0");
  await expect(text).toHaveValue("42 ÷ 7");
  await click("Home");
  await click("Continue session");
  await click("Classic view");
  await expect(text).toHaveValue("42 ÷ 7");
  await expect(input).toHaveValue("30.0");
  await click("Check answer");
  await expect(page.getByText("That’s right!")).toBeVisible();
  await click("Reset");
  await click("Start question");
  await expect(input).toHaveValue("");
  await click("Type instead");
  await expect(text).toHaveValue("");
});

test("Plain and Cloud Club emit identical events, evidence and parent views", async ({
  page,
}) => {
  const runs = [];
  for (const themed of [false, true]) {
    let state = move(start(), { plan: "Offer help" });
    const events: Parameters<typeof move>[1][] = [];
    await page.route("**/api/family", (route) => {
      const { event } = route.request().postDataJSON();
      if (event) {
        events.push(event);
        state = move(state, event);
      }
      return route.fulfill({ json: { view: state, version: "fixture" } });
    });
    const click = (name: string) =>
      page.getByRole("button", { name, exact: true }).click();
    await page.goto("/learner");
    if (themed) {
      await click("Cloud Club");
      await click("See this week’s setlist");
      await page.getByRole("button", { name: /Merch desk/ }).click();
    } else await click("Start question");
    // Both views focus the new question heading after a scene change.
    // Wait for that handoff before sending keyboard input in WebKit.
    const question = page.locator("form h1");
    const input = page.locator("#club-answer");
    const answer = async (value: string, feedback: string) => {
      await input.fill(value);
      await expect(input).toHaveValue(value);
      await expect(input).toBeFocused();
      await input.press("Enter");
      await expect(page.getByRole("heading", { name: feedback })).toBeVisible();
    };
    await expect(question).toBeFocused();
    await click(themed ? "Get a hint" : "Hint");
    await click("Hide hint");
    await answer("0", "Want another try?");
    await click("Try again");
    await expect(question).toBeFocused();
    await answer("30.0", "That’s right!");
    await click(
      themed ? "Preview rehearsal · Day 5" : "Demo · Four days later",
    );
    await click("Give it a go");
    await expect(question).toBeFocused();
    await answer("12", "That’s right!");
    await click(themed ? "Review session" : "Review note");
    await click("Share this note");
    await expect(page.getByText("You shared this note.")).toBeVisible();
    expect(parentView(state).note).toContain("30 blue badges with a hint");
    runs.push({ events, state, parent: parentView(state) });
    await page.unroute("**/api/family");
  }
  expect(runs[0]).toEqual(runs[1]);
});

test("desktop preview works without artwork and never writes progress or contacts a provider", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  const unexpected: string[] = [];
  await page.route("**/*", (route) => {
    const req = route.request(),
      url = new URL(req.url());
    if (
      req.method() !== "GET" ||
      url.origin !== "http://127.0.0.1:3271" ||
      !/^\/(learner\/cloud-club$|_next\/|cloud-club\/|favicon.ico)/.test(
        url.pathname,
      )
    ) {
      unexpected.push(url.pathname);
      return route.abort();
    }
    if (url.pathname.startsWith("/cloud-club/")) return route.abort();
    return route.continue();
  });
  await page.goto("/learner/cloud-club?mode=show");
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("See this week’s setlist");
  await click("Pass");
  await click("Play again");
  await click("See this week’s setlist");
  await page.getByRole("button", { name: /Merch desk/ }).click();
  await click("Get a hint");
  await audit(page, "desktop-fallback");
  await page.locator("#club-answer").fill("30");
  await click("Check answer");
  await expect(page.getByText("That’s right!")).toBeVisible();
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
  expect(unexpected).toEqual([]);
  await page.reload();
  await expect(page.getByText("Start the show")).toBeVisible();
});

test("an artwork-free third style can run the shared flow", async ({
  page,
}) => {
  await page.goto(
    "/design-system-assets/iframe.html?id=learner-shared-flow--without-artwork&viewMode=story",
  );
  const answer = page.locator("#club-answer");
  await answer.fill("30");
  await answer.press("Enter");
  await expect(page.getByText("That’s right!")).toBeVisible();
  await page.getByRole("button", { name: "Demo · Four days later" }).click();
  await page.getByRole("button", { name: "Give it a go" }).click();
  await answer.fill("12");
  await answer.press("Enter");
  await page.getByRole("button", { name: "Review note" }).click();
  await expect(page.getByText(/12 minutes without a hint/)).toBeVisible();
});

test("Mint releases the canvas after context loss and remounts on return", async ({
  page,
}) => {
  await page.goto("/learner/cloud-club?mode=show");
  const webgl = await page.evaluate(
    () => !!document.createElement("canvas").getContext("webgl2"),
  );
  const rotate = page.getByRole("button", { name: "Rotate Mint" });
  if (!webgl) {
    await expect(rotate).toHaveCount(0);
    await expect(page.getByRole("img", { name: /Mint in her/ })).toBeVisible();
    return;
  }
  await rotate.click({ timeout: 10000 });
  await page.locator("canvas").dispatchEvent("webglcontextlost");
  await expect(page.locator("canvas")).toHaveCount(0);
  await page.getByRole("button", { name: "Tour", exact: true }).click();
  await page.getByRole("button", { name: "Home", exact: true }).click();
  await expect(rotate).toBeVisible();
  await expect(page.locator("canvas")).toHaveCount(1);
});

test("the whole world follows the learner language", async ({ page }) => {
  await page.goto("/learner/cloud-club?mode=show");
  await page.getByText("See this week’s setlist").click();
  await page.getByRole("button", { name: /Merch desk/ }).click();
  for (const [locale, title] of [
    ["zh-Hans", "首场演出"],
    ["zh-Hant", "首次公演"],
  ]) {
    await page.getByRole("combobox").selectOption(locale);
    await page.getByRole("banner").getByRole("button").first().click();
    await expect(page.getByRole("heading", { name: title })).toBeVisible();
    await audit(page, locale + "-home");
    await page.getByRole("button", { name: /继续练习|繼續練習/ }).click();
  }
  await page.locator("#club-answer").fill("30");
  await page.locator("#club-answer").press("Enter");
  await expect(page.getByText(/藍色徽章有/)).toBeVisible();
});

test("daily practice keeps drafts on pause and saves only a local completion date", async ({
  page,
  browserName,
}) => {
  if (browserName === "webkit")
    await page.setViewportSize({ width: 1180, height: 820 });
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  const requests: string[] = [];
  page.on("request", (r) => {
    if (r.method() !== "GET" || r.url().includes("/api/"))
      requests.push(r.url());
  });
  await page.goto("/learner/cloud-club");
  await expect(
    page.getByRole("heading", { name: "Today’s practice" }),
  ).toBeVisible();
  await audit(page, "daily-home");
  await click("Start practice");
  await click("7");
  await click("Next question");
  await click("3");
  await click("Hint");
  await audit(page, "daily-hint");
  await click("Pause");
  await click("Resume practice");
  await expect(page.getByLabel("Your answer")).toHaveValue("3");
  await click("0");
  await click("Check answer");
  await expect(page.getByText("With a hint")).toBeVisible();
  await click("Next question");
  await click("20");
  await click("Finish practice");
  await expect(page.getByText("Day one complete!")).toBeVisible();
  await audit(page, "daily-complete");
  await click("Done for today");
  await click("Collection");
  await expect(page.getByText("Sunshine")).toBeVisible();
  await page.reload();
  await expect(page.getByText("All done for today")).toBeVisible();
  await click("See my progress");
  await audit(page, "daily-progress");
  expect(
    await page.evaluate(() =>
      localStorage.getItem("study-buddy.daily-preview.v1"),
    ),
  ).toMatch(/^\["\d{4}-\d\d-\d\d"\]$/);
  expect(requests).toEqual([]);
});

test("weekly rollover and optional private practice history", async ({
  page,
}) => {
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  await page.goto("/learner/cloud-club");
  await page.evaluate(() =>
    localStorage.setItem(
      "study-buddy.daily-preview.v1",
      JSON.stringify(
        Array.from({ length: 7 }, (_, i) => "2020-01-0" + (i + 1)),
      ),
    ),
  );
  await page.reload();
  await click("Progress");
  await click("Practice history");
  await click("Save future answers on this device");
  await click("Today");
  await click("Start practice");
  await click("8");
  await click("Next question");
  await expect(page.getByText(/How many are red/)).toBeVisible();
  await click("3");
  await click("Check answer");
  await click("Try again");
  await click("Hint");
  await page.getByLabel("Your answer").fill("18");
  await click("Check answer");
  await click("Next question");
  await click("25");
  await click("Finish practice");
  await expect(page.getByText("Day one complete!")).toBeVisible();
  await page.reload();
  await click("Progress");
  await click("Practice history");
  await page.getByRole("button", { name: /^\d{4}-\d\d-\d\d/ }).click();
  await expect(
    page.getByText(/First try · 3 · Incorrect answer/),
  ).toBeVisible();
  await expect(
    page.getByText(/Retry · 18 · Correct answer · With a hint/),
  ).toBeVisible();
  await audit(page, "weekly-history");
  for (const [locale, title] of [
    ["zh-Hans", "练习记录"],
    ["zh-Hant", "練習紀錄"],
    ["en-AU", "Practice history"],
  ]) {
    await page.getByRole("combobox").selectOption(locale);
    await expect(page.getByRole("button", { name: title })).toBeVisible();
  }
  await click("Stop saving and delete answer history");
  expect(
    await page.evaluate(() =>
      localStorage.getItem("study-buddy.practice-history.v1"),
    ),
  ).toBeNull();
  await click("Today");
  await expect(page.getByText("All done for today")).toBeVisible();
});

test("extra review earns a date without skipping a future release", async ({
  page,
}) => {
  await page.goto("/learner/cloud-club");
  await page.evaluate(
    (length) =>
      localStorage.setItem(
        "study-buddy.daily-preview.v1",
        JSON.stringify(
          Array.from({ length }, (_, i) =>
            new Date(Date.UTC(2020, 0, i + 1)).toISOString().slice(0, 10),
          ),
        ),
      ),
    packs.length * 7,
  );
  await page.reload();
  const click = (name: string) =>
    page.getByRole("button", { name, exact: true }).click();
  for (const name of [
    "Start practice",
    "I’m unsure",
    "Next question",
    "1",
    "Check answer",
    "Next question",
    "I’m unsure",
    "Finish practice",
  ])
    await click(name);
  await expect(page.getByText("Day one complete!")).toBeVisible();
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("study-buddy.review-cursor.v1")!),
    ),
  ).toMatchObject({ index: (packs.length - 1) * 7, next: packs.length * 7 });
  expect(
    await page.evaluate(() =>
      localStorage.getItem("study-buddy.practice-history.v1"),
    ),
  ).toBeNull();
});
