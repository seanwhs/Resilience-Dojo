# Part 0 — Introduction & Setup

> **Status:** Completed Part 0–8 | **Active:** — | **Next:** Build along with the Companion Workbook labs; the app you build here is the embedded live demo of the portal.

Welcome to the build-along series for **DFIR Academy**. Over nine short parts you will construct the **DFIR Lab** — a browser-based evidence triage toolkit — from an empty folder to a production bundle embedded inside the React portal. Every line you type here exists in the repository under `app/`, so you can always diff your work against the reference implementation.

## The Target

By Part 8 you will have a TypeScript application that can, entirely offline in a learner's browser:

1. **Hash & verify** evidence with SHA-256/SHA-1 (Chapter 3 of the book).
2. **Carve** JPEG and PNG files out of raw bytes (Chapter 5).
3. **Parse** auth.log style evidence into structured events (Chapter 8).
4. **Correlate** events into a super timeline with CSV export (Chapter 8).
5. **Scan** for IOCs — IPs, domains, emails, digests — against a watchlist (Chapter 9).

All evidence handling is synthetic and labeled *sample data*; IP addresses use RFC 5737 documentation ranges so nothing real is ever routed.

## The Concept — architecture in one page

The app separates **pure forensics logic** from **UI wiring**, which is what makes it teachable and testable:

```text
app/
├── index.html              # shell page
├── src/
│   ├── core/               # PURE functions - no DOM, 100% unit-tested
│   │   ├── hash.ts         #   WebCrypto digests
│   │   ├── carver.ts       #   signature carving
│   │   ├── logParser.ts    #   syslog/auth.log parsing
│   │   ├── timeline.ts     #   merge + sort + CSV export
│   │   ├── ioc.ts          #   indicator extraction + watchlist
│   │   └── fixtures.ts     #   deterministic sample case
│   ├── ui/                 # thin DOM layer over the core
│   │   ├── dom.ts          #   safe element helpers (textContent only)
│   │   ├── main.ts         #   tabs, dropzone, panels
│   │   └── styles.css
│   └── tests/              # Vitest suites mirroring every core module
├── vite.config.ts          # base "./" so the bundle embeds under /app
└── vitest.config.ts
```

Two rules govern the design. First, **core modules never touch the DOM** — they take bytes or text in and return plain data out, so Vitest can verify them in a Node environment without a browser. Second, **the UI never builds markup from evidence strings** — every dynamic value is inserted with `textContent`, which is the DOM equivalent of not trusting evidence: in real forensics tooling, untrusted input that can render is untrusted input that can exploit.

## The Implementation — environment setup

You need Node.js 22 or newer (the repo's `engines` field enforces it) and any editor with TypeScript support. Verify your toolchain:

```bash
node --version    # v22.x or newer
npm --version     # 11.x works
```

Create the project exactly as the repository has it (or clone the repo and `cd app`). Then install and run the test suite to confirm the baseline:

```bash
npm install
npm test
```

You should see six test files pass — `hash`, `carver`, `logParser`, `timeline`, `ioc`, and `fixtures` — thirty-six tests in total. Green here means your machine reproduces the reference behavior byte-for-byte; the deterministic fixtures guarantee it.

## The Verification

- `npm test` exits 0 with all suites passing.
- `npm run build` typechecks (`tsc --noEmit`) and produces a `dist/` bundle with **relative** asset paths (`./assets/...`), which is what allows the portal to embed it under `/app` on GitHub Pages.
- `npm run dev` serves the lab at `http://localhost:5175`; click **Load sample case** and each tab should fill with the synthetic Case 2026-DFIR-0042.

When all three checks pass you are ready for [Part 1 — Scaffolding the Project](./part-01-scaffold-project.md).
