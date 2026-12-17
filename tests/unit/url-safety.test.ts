import { describe, expect, it } from "vitest";
import { isPrivateAddress, validateExternalUrl } from "@/lib/url-safety";

describe("validateExternalUrl", () => {
  it.each([
    "https://playwright.dev/docs/intro",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status",
    "https://example.com:443/a?b=c",
  ])("accepts %s", (u) => expect(validateExternalUrl(u).ok).toBe(true));

  it.each([
    ["", "empty"],
    ["not a url", "invalid"],
    ["http://example.com", "http"],
    ["javascript:alert(1)", "javascript scheme"],
    ["data:text/html,hi", "data scheme"],
    ["ftp://example.com/file", "ftp"],
    ["https://user:pass@example.com", "credentials"],
    ["https://example.com:8443/", "non-default port"],
    ["https://localhost/", "localhost"],
    ["https://127.0.0.1/", "loopback IP"],
    ["https://10.0.0.5/", "private IP"],
    ["https://169.254.169.254/latest/meta-data", "cloud metadata IP"],
    ["https://[::1]/", "IPv6 loopback"],
    ["https://8.8.8.8/", "public IP literal"],
    ["https://intranet/", "single-label host"],
    ["https://printer.local/", ".local"],
    ["https://example.com/" + "a".repeat(3000), "too long"],
  ])("rejects %s (%s)", (u) => expect(validateExternalUrl(u).ok).toBe(false));

  it("strips the fragment", () => {
    const r = validateExternalUrl("https://example.com/page#section");
    expect(r.ok && r.url.toString()).toBe("https://example.com/page");
  });
});

describe("isPrivateAddress", () => {
  it.each(["127.0.0.1", "10.1.2.3", "172.16.0.1", "172.31.255.255", "192.168.1.1", "169.254.1.1", "100.64.0.1", "0.0.0.0", "224.0.0.1", "::1", "fd00::1", "fe80::1", "::ffff:127.0.0.1"])(
    "%s is private",
    (ip) => expect(isPrivateAddress(ip)).toBe(true),
  );
  it.each(["8.8.8.8", "1.1.1.1", "172.32.0.1", "2606:4700::1111"])("%s is public", (ip) => expect(isPrivateAddress(ip)).toBe(false));
});
