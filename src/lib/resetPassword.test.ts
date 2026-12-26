import { describe, expect, it, vi } from "vitest";
import { looksLikeResetToken, passwordProblem, submitPasswordReset } from "./resetPassword";

const token = "A".repeat(43);
const answer = (status: number, body: unknown = {}) => vi.fn(async () => new Response(JSON.stringify(body), { status })) as unknown as typeof fetch;

describe("reset password page helpers", () => {
  it("accepts only token-shaped values", () => {
    expect(looksLikeResetToken(token)).toBe(true);
    for (const bad of [undefined, null, "", "short", `${token}?x=1`, "<script>".repeat(8)]) expect(looksLikeResetToken(bad)).toBe(false);
  });

  it("checks length before the match", () => {
    expect(passwordProblem("short", "short")).toMatch(/8 or more/);
    expect(passwordProblem("longenough1", "different11")).toMatch(/do not match/);
    expect(passwordProblem("longenough1", "longenough1")).toBeNull();
  });

  it("sends the token in the body only, without cookies or a referrer", async () => {
    const fetcher = answer(200);
    expect(await submitPasswordReset(token, "longenough1", fetcher)).toEqual({ ok: true });
    const [url, init] = (fetcher as unknown as { mock: { calls: [string, RequestInit][] } }).mock.calls[0];
    expect(url).toMatch(/\/auth\/reset-password-with-token$/);
    expect(url).not.toContain(token);
    expect(init.credentials).toBe("omit");
    expect(init.referrerPolicy).toBe("no-referrer");
    expect(JSON.parse(init.body as string)).toEqual({ token, password: "longenough1" });
  });

  it("tells an expired link from a password the API refuses and from a failure", async () => {
    expect(await submitPasswordReset(token, "longenough1", answer(400, { message: "x" }))).toMatchObject({ ok: false, expired: true });
    const refused = await submitPasswordReset(token, "longenough1", answer(400, { errorSources: [{ path: "password", message: "Too long." }] }));
    expect(refused).toEqual({ ok: false, expired: false, message: "Too long." });
    expect(await submitPasswordReset(token, "longenough1", answer(429))).toMatchObject({ ok: false, expired: false });
    expect(await submitPasswordReset(token, "longenough1", answer(500))).toMatchObject({ ok: false, expired: false });
    const offline = vi.fn(async () => { throw new Error("offline"); }) as unknown as typeof fetch;
    expect(await submitPasswordReset(token, "longenough1", offline)).toMatchObject({ ok: false, expired: false });
  });
});
