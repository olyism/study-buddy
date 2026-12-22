import { it, expect, vi, afterEach } from "vitest";
import { GET, POST } from "./route";
const code = "test-access-code-123";
function post(body: object) {
  return POST(
    new Request("https://example.org/api/coach", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ code, consent: true, ...body }),
    }),
  );
}
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});
it("fails closed without configuration, consent, access or student confirmation", async () => {
  const provider = vi.fn();
  vi.stubGlobal("fetch", provider);
  vi.stubEnv("STUDY_BUDDY_AI_CODE", "");
  expect((await GET().json()).enabled).toBe(false);
  expect((await post({})).status).toBe(503);
  vi.stubEnv("STUDY_BUDDY_AI_CODE", code);
  vi.stubEnv("AI_GATEWAY_API_KEY", "mock");
  expect((await post({ code: "wrong" })).status).toBe(403);
  expect((await post({ consent: false })).status).toBe(403);
  expect(
    (await post({ task: "mark", work: "1+1=2", year: 7, interest: "Art" }))
      .status,
  ).toBe(400);
  expect(
    (await post({ task: "read", image: "https://example.com" })).status,
  ).toBe(400);
  expect(
    (await post({ task: "advice", scores: [], locale: "en-AU" })).status,
  ).toBe(400);
  expect(provider).not.toHaveBeenCalled();
});
it("forwards only task-specific fields", async () => {
  vi.stubEnv("STUDY_BUDDY_AI_CODE", code);
  vi.stubEnv("AI_GATEWAY_API_KEY", "mock");
  const provider = vi.fn(async () =>
    Response.json({ choices: [{ message: { content: "Try again" } }] }),
  );
  vi.stubGlobal("fetch", provider);
  for (const task of ["read", "mark", "advice"]) {
    const r = await post({
      task,
      image: "data:image/jpeg;base64,/9j/aaaa",
      confirmed: true,
      year: 7,
      interest: "Art",
      work: "1+1=3",
      scores: Array(6).fill([1, 2]),
      locale: "zh-Hant",
    });
    expect(await r.json()).toEqual({ message: "Try again" });
    const sent = JSON.stringify(provider.mock.calls.at(-1));
    expect(sent).not.toContain(code);
    expect(sent.includes("1+1=3")).toBe(task === "mark");
    expect(sent.includes("data:image")).toBe(task === "read");
  }
});
it("limits the pilot verifier to Study Buddy production and allows disabling it", async () => {
  vi.stubEnv("AI_GATEWAY_API_KEY", undefined);
  vi.stubEnv("STUDY_BUDDY_AI_CODE", undefined);
  vi.stubEnv("VERCEL_OIDC_TOKEN", "test-token");
  vi.stubEnv(
    "VERCEL_PROJECT_PRODUCTION_URL",
    "study-buddy-ruddy-sigma.vercel.app",
  );
  vi.stubEnv("VERCEL_ENV", "preview");
  expect((await GET().json()).enabled).toBe(false);
  vi.stubEnv("VERCEL_ENV", "production");
  expect((await GET().json()).enabled).toBe(true);
  expect((await post({ task: "mark" })).status).toBe(403);
  vi.stubEnv("STUDY_BUDDY_AI_CODE", "disabled");
  expect((await GET().json()).enabled).toBe(false);
  vi.stubEnv("STUDY_BUDDY_AI_CODE", undefined);
  vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "other.vercel.app");
  expect((await GET().json()).enabled).toBe(false);
});
it("reports billing errors without forwarding provider messages", async () => {
  vi.stubEnv("STUDY_BUDDY_AI_CODE", code);
  vi.stubEnv("AI_GATEWAY_API_KEY", "mock");
  vi.stubGlobal("fetch", async () =>
    Response.json(
      { error: { message: "Insufficient credits for private data" } },
      { status: 402 },
    ),
  );
  const r = await post({
    task: "mark",
    confirmed: true,
    year: 7,
    interest: "Art",
    work: "1+1=2",
  });
  expect(await r.json()).toEqual({
    error: true,
    gatewayStatus: 402,
    reason: "billing",
  });
});
