import { isIP } from "node:net";

export const MAX_URL_LENGTH = 2048;

export type UrlCheck = { ok: true; url: URL } | { ok: false; reason: string };

/** True for loopback, private, link-local, CGNAT, multicast and other non-public addresses. */
export function isPrivateAddress(ip: string): boolean {
  const v = isIP(ip);
  if (v === 4) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 198 && (b === 18 || b === 19))
    );
  }
  if (v === 6) {
    const x = ip.toLowerCase().replace(/^\[|\]$/g, "");
    if (x === "::" || x === "::1") return true;
    if (x.startsWith("::ffff:")) return isPrivateAddress(x.slice(7));
    return /^(fc|fd|fe8|fe9|fea|feb|ff)/.test(x);
  }
  return false;
}

/**
 * Static checks for an external resource URL, before anything is fetched or stored:
 * https only, no credentials, default port, a public-looking hostname.
 */
export function validateExternalUrl(raw: string): UrlCheck {
  const value = raw.trim();
  if (!value) return { ok: false, reason: "URL is empty" };
  if (value.length > MAX_URL_LENGTH) return { ok: false, reason: "URL is too long" };
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return { ok: false, reason: "Not a valid URL" };
  }
  if (url.protocol !== "https:") return { ok: false, reason: "Only https:// links are allowed" };
  if (url.username || url.password) return { ok: false, reason: "Links must not contain credentials" };
  if (url.port && url.port !== "443") return { ok: false, reason: "Links must use the default https port" };
  const host = url.hostname.replace(/^\[|\]$/g, "");
  if (isIP(host)) {
    return isPrivateAddress(host)
      ? { ok: false, reason: "Private or local addresses are not allowed" }
      : { ok: false, reason: "Use a domain name, not an IP address" };
  }
  if (!host.includes(".") || host.endsWith(".local") || host.endsWith(".internal") || host === "localhost" || host.endsWith(".localhost"))
    return { ok: false, reason: "Private or local addresses are not allowed" };
  url.hash = "";
  return { ok: true, url };
}
