import { createElement, type ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import AgenciesPage from "@/app/agencies/page";
import sitemap from "@/app/sitemap";
import Footer from "@/components/landing/Footer";
import Nav from "@/components/landing/Nav";
import { StudioFlagProvider } from "@/components/landing/StudioFlag";
import { studioEnabled } from "./studioStatus";

const answer = (body: unknown, status = 200) => (async () => new Response(JSON.stringify(body), { status })) as typeof fetch;

afterEach(() => vi.unstubAllGlobals());

describe("studioEnabled", () => {
  it("is on only when the API says true", async () => {
    expect(await studioEnabled(answer({ data: { enabled: true } }))).toBe(true);
    expect(await studioEnabled(answer({ data: { enabled: false } }))).toBe(false);
    expect(await studioEnabled(answer({ data: { enabled: "true" } }))).toBe(false);
    expect(await studioEnabled(answer({}, 500))).toBe(false);
    expect(
      await studioEnabled((async () => {
        throw new Error("down");
      }) as typeof fetch),
    ).toBe(false);
  });

  it("keeps /agencies out of the sitemap when off", async () => {
    for (const enabled of [true, false]) {
      vi.stubGlobal("fetch", answer({ data: { enabled } }));
      expect((await sitemap()).some((e) => e.url.endsWith("/agencies"))).toBe(enabled);
    }
  });

  it("answers /agencies with not-found when off", async () => {
    vi.stubGlobal("fetch", answer({ data: { enabled: false } }));
    await expect(AgenciesPage()).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });

  it("links to /agencies from the header and footer only when on", () => {
    for (const value of [true, false]) {
      for (const part of [Nav, Footer]) {
        const html = renderToStaticMarkup(createElement(StudioFlagProvider, { value } as ComponentProps<typeof StudioFlagProvider>, createElement(part)));
        expect(html.includes('href="/agencies"')).toBe(value);
      }
    }
  });
});
