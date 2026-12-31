# Part 7 — UI Assembly (the DFIR Lab console)

> **Status:** Completed Part 0–8 | **Active:** Part 7 | **Next:** Part 8 — Build, Embed & Ship

## The Target

`app/src/ui/` — the dark forensic-console shell: a dropzone, a sample-case loader, five tool tabs (Hash & Verify, Carve Files, Parse Logs, Timeline, IOC Scan), and a sandbox banner. This is the exact UI embedded in the portal at `/lab`.

## The Concept

The UI is a thin, disciplined layer over the pure core: state lives in one `CaseState` object, every tool tab is a render function `renderX(panel)` taking that state, and a `RENDERERS` map connects tab clicks to panels. Three rules define the layer:

1. **Evidence content never becomes HTML.** All dynamic values enter the DOM through `textContent` (see `dom.ts`) — the DOM equivalent of evidence handling discipline: untrusted input that can render is untrusted input that can exploit.
2. **Load once, render everywhere.** `loadBytes()` runs the full pipeline (hash → carve → parse) the moment evidence arrives; switching tabs is instant because results are already computed and stored.
3. **The sandbox is explicit.** The banner ("Client-side sandbox mode — files never leave your browser") is the first element, and the sample case is labelled synthetic at the source (`SAMPLE_CASE_LABEL` in `fixtures.ts`).

The `loadSampleCase` routine is worth reading in the source: it concatenates the USB blob and the auth log into one combined artifact so a single drop exercises hashing, carving, parsing, timeline, and IOC scanning together — the tutorial's own integration test, runnable by a learner in two clicks.

## The Implementation

Key wiring, abridged from `app/src/ui/main.ts`:

```ts
const state: CaseState = { name: '— no evidence loaded —', bytes: null, text: null, events: [], carves: [], hashes: new Map() };

function selectTool(id: ToolId): void {
  active = id;
  const panel = document.getElementById('tool-panel')!;
  clear(panel);
  panel.appendChild(el('p', 'hint', 'Loading…'));
  setTimeout(renderActivePanel, 0);          // let the hint paint before async work
  document.querySelectorAll('.tabs button').forEach((b) =>
    b.setAttribute('aria-selected', String(b.dataset.tool === id)));
}

async function loadSampleCase(): Promise<void> {
  const text = sampleAuthLog();
  const bytes = sampleUsbBlob();
  const combined = new Uint8Array(bytes.byteLength + text.length);
  combined.set(new Uint8Array(bytes), 0);
  combined.set(new TextEncoder().encode(text), bytes.byteLength);
  await loadBytes(`${SAMPLE_CASE_LABEL} — combined artifact`, combined.buffer, text);
}
```

The dropzone is keyboard-accessible (`tabIndex`, Enter/Space handling, `role="button"`, an aria-label) and validates nothing itself — validation lives in the core where it is tested. The Timeline tab's **Download timeline CSV** button goes through `timelineToCsv` from Part 4, and **Reset sandbox state** re-initializes `CaseState` in place — the same control the portal exposes to learners.

## The Verification

- `npm run dev`, open `http://localhost:5175`, click **Load sample case**:
  - *Hash & Verify* shows the combined artifact's SHA-256;
  - *Carve Files* lists four segments (three complete, one truncated);
  - *Parse Logs* reports the failed/success/sudo counts;
  - *Timeline* sorts the story and exports a CSV;
  - *IOC Scan* surfaces `198.51.100.23` at severity **high** and `mirror-svc.top` at **critical**.
- The portal's Playwright smoke suite (`website/e2e/smoke.spec.ts`) verifies the same flow inside the sandboxed iframe: banner visible, sample-case button present, `sandbox` attribute **without** `allow-same-origin`.

Next: [Part 8 — Build, Embed & Ship](./part-08-build-embed-ci.md).
