import { lookup } from "node:dns/promises";
import { isPrivateAddress, validateExternalUrl } from "./url-safety";

export type LinkStatus = "VERIFIED" | "NEEDS_REVIEW" | "BROKEN_LINK";
export type LinkResult = { status: LinkStatus; httpStatus: number | null; finalUrl: string | null; note: string };

type Deps = {
  fetch: typeof fetch;
  resolve: (host: string) => Promise<string[]>;
  timeoutMs?: number;
  maxRedirects?: number;
};

const defaultDeps: Deps = {
  fetch: (...args) => fetch(...args),
  resolve: async (host) => (await lookup(host, { all: true })).map((a) => a.address),
};

/** Map an HTTP status to a verification status. 401/403/429/5xx are not proof a link is dead. */
export function classifyStatus(code: number): LinkStatus {
  if (code >= 200 && code < 300) return "VERIFIED";
  if (code === 404 || code === 410) return "BROKEN_LINK";
  return "NEEDS_REVIEW";
}

/**
 * Check that a resource URL is reachable. Follows redirects by hand so that every hop
 * is re-validated (no redirect into a private network), tries HEAD then GET.
 */
export async function checkLink(rawUrl: string, deps: Partial<Deps> = {}): Promise<LinkResult> {
  const d = { ...defaultDeps, ...deps };
  const maxRedirects = d.maxRedirects ?? 5;
  let current = rawUrl;

  for (let hop = 0; hop <= maxRedirects; hop++) {
    const check = validateExternalUrl(current);
    if (!check.ok) return { status: hop === 0 ? "BROKEN_LINK" : "NEEDS_REVIEW", httpStatus: null, finalUrl: current, note: check.reason };

    let addresses: string[];
    try {
      addresses = await d.resolve(check.url.hostname);
    } catch {
      return { status: "BROKEN_LINK", httpStatus: null, finalUrl: current, note: "Domain does not resolve" };
    }
    if (addresses.length === 0 || addresses.some(isPrivateAddress))
      return { status: "NEEDS_REVIEW", httpStatus: null, finalUrl: current, note: "Domain resolves to a private address" };

    let res: Response | null = null;
    for (const method of ["HEAD", "GET"] as const) {
      try {
        res = await d.fetch(check.url, {
          method,
          redirect: "manual",
          signal: AbortSignal.timeout(d.timeoutMs ?? 10_000),
          headers: { "user-agent": "QAverseLinkChecker/1.0", accept: "text/html,*/*" },
        });
        await res.body?.cancel();
      } catch {
        res = null;
      }
      // Some servers reject HEAD; retry with GET
      if (res && res.status !== 405 && res.status !== 501 && !(method === "HEAD" && res.status === 403)) break;
    }
    if (!res) return { status: "NEEDS_REVIEW", httpStatus: null, finalUrl: current, note: "Network error or timeout" };

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) return { status: "NEEDS_REVIEW", httpStatus: res.status, finalUrl: current, note: "Redirect without location" };
      current = new URL(location, check.url).toString();
      continue;
    }
    const status = classifyStatus(res.status);
    return { status, httpStatus: res.status, finalUrl: current, note: hop > 0 ? `Redirected ${hop} time(s)` : "OK" };
  }
  return { status: "NEEDS_REVIEW", httpStatus: null, finalUrl: current, note: "Too many redirects" };
}
