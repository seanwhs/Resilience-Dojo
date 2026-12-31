# Part 6 — IOC Scanner (indicators & watchlists)

> **Status:** Completed Part 0–8 | **Active:** Part 6 | **Next:** Part 7 — UI Assembly

## The Target

`app/src/core/ioc.ts` — extract candidate indicators (IPv4, domains, emails, hex digests) from evidence text, validate them, match a case watchlist, and rank findings by severity.

## The Concept

The scanner practises the discipline it teaches: **never report an indicator you have not sanity-checked**. Each family has validation:

- **IPv4** — four octets, each ≤ 255; `0.0.0.0` and `255.255.255.255` are excluded as useless indicators. Note the regex `(\d{1,3}\.){3}\d{1,3}` happily matches `999.1.1.1` — the *validator*, not the regex, rejects it.
- **Domains** — a TLD allow-list (com, net, io, top, sg, …) with a length floor, so `198.51.100.23` is never misread as a domain.
- **Emails** — the pragmatic RFC-5322-lite pattern.
- **Digests** — whole hex runs of exactly 32/40/64 characters. The boundary regex uses a **negative lookbehind and lookahead** for hex characters, so a 65-character hex run is never reported as a "SHA-256 plus a bit" — the test suite pins that exact case (and, as the reference implementation's git history would show if this were a repo with one, the lookahead-only first draft could never match anything at all: a bug the known-answer test caught immediately).

Watchlist matching is case-insensitive on `type|value` keys, and ranking puts watchlisted severities (critical → high → medium → low) ahead of unlisted findings, then frequency.

## The Implementation

```ts
export type IocType = 'ipv4' | 'domain' | 'email' | 'sha256' | 'sha1' | 'md5';

export interface IocFinding {
  type: IocType; value: string; count: number; context: string | null;
  watchlistLabel?: string; severity?: WatchSeverity;
}

export function extractIocs(text: string): IocFinding[];
export function matchWatchlist(findings: IocFinding[], watchlist: WatchlistEntry[]): IocFinding[];
export function rankFindings(findings: IocFinding[]): IocFinding[];
```

Every finding carries a short `context` snippet (± 24 characters around the first hit) — the difference between a list of strings and something an analyst can verify against the raw evidence line.

## The Verification

`app/src/tests/ioc.test.ts` asserts the validator grid: invalid octets and broadcast addresses rejected; domains and emails counted; the 65-hex-run trap; context capture; watchlist annotation; severity-first ranking; case-insensitive matching. `fixtures.test.ts` closes the loop — the sample notes text (`soc@corp.example`, `mirror-svc.top`, `198.51.100.23`) lights up three watchlist entries, with the attacker IP landing at severity `high`.

Run `npm test -- ioc` (five tests pass).

Next: [Part 7 — UI Assembly](./part-07-ui-assembly.md).
