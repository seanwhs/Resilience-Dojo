# Part 4 — Super Timeline (correlate & export)

> **Status:** Completed Part 0–8 | **Active:** Part 4 | **Next:** Part 5 — File Carving

## The Target

`app/src/core/timeline.ts` — merge timestamped observations from any source into one chronologically sorted timeline, keep undated input visible, and export RFC 4180 CSV for the case report.

## The Concept

A super timeline is the narrative spine of an investigation: authentication events, carved artifacts, manual analyst notes — all in one chronology. Three rules make the module trustworthy:

1. **Sort by ISO string.** All timestamps share one format (`YYYY-MM-DDTHH:MM:SS`, case-local per Part 3's documented assumption), so lexicographic order *is* chronological order. `Array.prototype.sort` in JavaScript is stable, so equal timestamps keep input order — important when the auth log already reads top-to-bottom.
2. **Never drop undated evidence.** Carved files have acquisition-relative offsets, not clock timestamps. `buildTimeline` returns `{ entries, undated }`, and the UI renders the undated count next to the timeline instead of quietly losing rows.
3. **CSV that survives Excel.** Every field is quoted and embedded quotes are doubled (`"he said ""drop"""`), with CRLF line endings and a header row — the format LibreOffice and Excel open without mangling.

## The Implementation

```ts
export interface TimelineEntry {
  ts: string;                    // case-local ISO timestamp
  source: string;                // "auth-log" | "carved-file" | ...
  type: string;                  // "ssh-auth-failure" | ...
  summary: string;               // one line for the report
  detail?: string;               // raw evidence line
}

export function buildTimeline(inputs: TimelineEntry[]): TimelineResult;
export function timelineToCsv(entries: TimelineEntry[]): string;
```

Validation happens at the boundary: an entry with a missing or unparseable `ts` (`Number.isNaN(Date.parse(e.ts))`) is routed to `undated` before sorting, so garbage timestamps can never poison the sort.

## The Verification

`app/src/tests/timeline.test.ts` pins the three behaviors:

- **Chronology** — three out-of-order entries come back sorted.
- **Stability** — two entries at the same second keep their input order (the test asserts `['earlier', 'first', 'second']`).
- **Undated routing** — a `ts: ''` carved-file entry lands in `undated`, not in `entries`.
- **CSV integrity** — header row present, quotes escaped (`""drop""` visible in the output).

Run `npm test -- timeline` (five tests pass). The end-to-end assertion in `fixtures.test.ts` then builds the full sample-case timeline — every parsed log event dated, zero undated, CSV starting with `"timestamp"` and containing the attacker IP — which is exactly the export a learner produces in Workbook Lab 8's network investigation.

Next: [Part 5 — File Carving](./part-05-file-carving.md).
