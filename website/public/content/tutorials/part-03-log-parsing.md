# Part 3 — Log Parsing (auth.log → structured events)

> **Status:** Completed Part 0–8 | **Active:** Part 3 | **Next:** Part 4 — Super Timeline

## The Target

`app/src/core/logParser.ts` — turn classic syslog lines into typed `LogEvent` objects: timestamps, host, process, PID, event type, user, source IP, and port.

## The Concept

Two evidence realities drive the design. First, **syslog headers carry no year and no timezone** (`Mar 14 09:21:07`). The parser takes a `yearHint` parameter and emits case-local ISO strings like `2026-03-14T09:21:07`. That assumption is documented in the module docblock and in the UI, because silent clock assumptions are how hour-off timelines happen. Second, **unparseable lines are evidence too**: a corrupted or tampered line must surface, not vanish. So `parseSyslogLine` returns `null` only for blank lines, and returns a `ts: null`, `eventType: 'other'` event for malformed input — the timeline builder later routes those into an explicit "undated" bucket.

Classification is a layered regex pass: the syslog header pattern (`MONTH day HH:MM:SS host proc[pid]: message`) first, then message-level patterns for SSH failures (including the `invalid user` variant), SSH successes, and sudo command lines:

```text
Mar 14 09:21:07 srv01 sshd[3412]: Failed password for invalid user backup from 198.51.100.23 port 51001 ssh2
└─ month/day/time ─┘└host┘ └proc┘└pid┘ └── message classification ──────────────────────────┘
   → eventType: ssh-auth-failure   user: backup   ip: 198.51.100.23   port: 51001
```

## The Implementation

```ts
export interface LogEvent {
  raw: string; ts: string | null; host: string; process: string; pid: number | null;
  eventType: 'ssh-auth-success' | 'ssh-auth-failure' | 'sudo-command' | 'other';
  user: string | null; ip: string | null; port: number | null; message: string;
}

export function parseSyslogLine(line: string, yearHint: number): LogEvent | null;
export function parseSyslog(text: string, yearHint: number): LogEvent[];
```

The header regex is worth studying in the source (`HEADER`), especially two choices: `(\d{1,2})` plus `\s+` handles syslog's single-digit days with double spaces (`Mar  4`), and `[^\s[:]+` for the process name tolerates names without PIDs (like `sudo:`). The month map is a plain record; unknown months degrade to January rather than throwing — parse failures belong to the *message* layer where they are visible, not to exceptions that stop the whole ingest.

## The Verification

`app/src/tests/logParser.test.ts` covers the grid of cases that matter in real evidence:

- SSH failure **with** `invalid user` and **without** it — user field differs, IP/port extraction does not.
- Accepted logins for both `password` and `publickey` methods.
- A sudo line: `USER=root ; COMMAND=/usr/bin/id` classifies as `sudo-command` with `user: root`.
- A garbage line stays in the result set with `ts: null` (not dropped).
- Blank lines return `null`.
- Single-digit day formatting (`Mar  4` → `2026-03-04T01:02:03`).
- The `yearHint` applies (`Dec 31` with hint 2025 → `2025-12-31T23:59:59`).

Run `npm test -- logParser` — eight tests should pass. The fixtures test (`fixtures.test.ts`) then proves the parser recovers the whole sample-case story: 12 spray failures, the analyst's benign login, the attacker's successful login from `198.51.100.23`, and the two sudo events — the kill chain in four assertions.

Next: [Part 4 — Super Timeline](./part-04-timeline.md).
