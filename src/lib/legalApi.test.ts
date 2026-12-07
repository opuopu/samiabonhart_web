import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { legalPages } from "@/content/legal";

describe("parseLegalMarkdown", () => {
  it("splits intro and ## sections, handles CRLF", async () => {
    const { parseLegalMarkdown } = await import("./legalApi");
    const page = parseLegalMarkdown("Terms", "Intro text\r\n\r\n## One\r\nBody one\r\n\r\n## Two\nBody two\n");
    expect(page.title).toBe("Terms");
    expect(page.intro).toBe("Intro text");
    expect(page.sections).toEqual([
      { heading: "One", body: "Body one" },
      { heading: "Two", body: "Body two" },
    ]);
  });
  it("returns no sections when there are no headings", async () => {
    const { parseLegalMarkdown } = await import("./legalApi");
    expect(parseLegalMarkdown("T", "Just text").sections).toEqual([]);
  });
});

describe("getLegalPage", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_API_URL", "http://api.test/api/v1");
  });
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("uses the API text when it answers", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { title: "New", body: "Hi\n## A\nB" } }) }));
    const { getLegalPage } = await import("./legalApi");
    const page = await getLegalPage("terms");
    expect(page?.title).toBe("New");
    expect(page?.sections[0]).toEqual({ heading: "A", body: "B" });
  });
  it("falls back to bundled text on a failed response, a network error or an empty body", async () => {
    const { getLegalPage } = await import("./legalApi");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    expect(await getLegalPage("terms")).toEqual(legalPages.terms);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    expect(await getLegalPage("privacy")).toEqual(legalPages.privacy);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => ({ data: { title: "x" } }) }));
    expect(await getLegalPage("refunds")).toEqual(legalPages.refunds);
  });
  it("returns null for an unknown slug when the API is down", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("down")));
    const { getLegalPage } = await import("./legalApi");
    expect(await getLegalPage("nope")).toBeNull();
  });
});
