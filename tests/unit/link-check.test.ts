import { describe, expect, it, vi } from "vitest";
import { checkLink, classifyStatus } from "@/lib/link-check";

const publicDns = async () => ["93.184.216.34"];
const respond = (status: number, headers: Record<string, string> = {}) => new Response(null, { status, headers });

describe("classifyStatus", () => {
  it("maps codes", () => {
    expect(classifyStatus(200)).toBe("VERIFIED");
    expect(classifyStatus(404)).toBe("BROKEN_LINK");
    expect(classifyStatus(410)).toBe("BROKEN_LINK");
    for (const c of [401, 403, 429, 500, 503]) expect(classifyStatus(c)).toBe("NEEDS_REVIEW");
  });
});

describe("checkLink", () => {
  it("verifies a 200 response", async () => {
    const fetch = vi.fn(async () => respond(200));
    const r = await checkLink("https://example.com/", { fetch, resolve: publicDns });
    expect(r).toMatchObject({ status: "VERIFIED", httpStatus: 200 });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("falls back to GET when HEAD is not allowed", async () => {
    const fetch = vi.fn(async (_u: unknown, init?: RequestInit) => respond(init?.method === "HEAD" ? 405 : 200));
    const r = await checkLink("https://example.com/", { fetch: fetch as typeof globalThis.fetch, resolve: publicDns });
    expect(r.status).toBe("VERIFIED");
    expect(fetch).toHaveBeenCalledTimes(2);
  });

  it("marks 404 as a broken link", async () => {
    const r = await checkLink("https://example.com/gone", { fetch: async () => respond(404), resolve: publicDns });
    expect(r.status).toBe("BROKEN_LINK");
  });

  it("follows safe redirects and reports the final URL", async () => {
    const fetch = vi.fn(async (u: URL | RequestInfo) =>
      String(u).endsWith("/old") ? respond(301, { location: "/new" }) : respond(200),
    );
    const r = await checkLink("https://example.com/old", { fetch: fetch as typeof globalThis.fetch, resolve: publicDns });
    expect(r).toMatchObject({ status: "VERIFIED", finalUrl: "https://example.com/new" });
  });

  it("refuses a redirect into a private network", async () => {
    const r = await checkLink("https://example.com/", {
      fetch: async () => respond(302, { location: "http://169.254.169.254/" }),
      resolve: publicDns,
    });
    expect(r.status).toBe("NEEDS_REVIEW");
    expect(r.note).toMatch(/https/);
  });

  it("refuses a domain that resolves to a private address (DNS rebinding)", async () => {
    const fetch = vi.fn();
    const r = await checkLink("https://evil.example/", { fetch, resolve: async () => ["127.0.0.1"] });
    expect(r.status).toBe("NEEDS_REVIEW");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("stops after too many redirects", async () => {
    const r = await checkLink("https://example.com/", {
      fetch: async () => respond(302, { location: "/loop" }),
      resolve: publicDns,
      maxRedirects: 3,
    });
    expect(r).toMatchObject({ status: "NEEDS_REVIEW", note: "Too many redirects" });
  });

  it("treats a network error as needs review, not broken", async () => {
    const r = await checkLink("https://example.com/", { fetch: async () => { throw new Error("ECONNRESET"); }, resolve: publicDns });
    expect(r.status).toBe("NEEDS_REVIEW");
  });

  it("marks an unresolvable domain as broken", async () => {
    const r = await checkLink("https://no-such-domain.example/", { fetch: vi.fn(), resolve: async () => { throw new Error("ENOTFOUND"); } });
    expect(r.status).toBe("BROKEN_LINK");
  });

  it("rejects an invalid URL without fetching", async () => {
    const fetch = vi.fn();
    const r = await checkLink("http://example.com", { fetch, resolve: publicDns });
    expect(r.status).toBe("BROKEN_LINK");
    expect(fetch).not.toHaveBeenCalled();
  });
});
