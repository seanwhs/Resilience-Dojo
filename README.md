# Resilience Dojo

**When it breaks, know what to do.** Business continuity, disaster recovery and operational resilience — plus a complete DFIR school — learned by doing: short lessons, live tools, crisis drills, and a working forensics lab in the browser.

A FOSS, static, client-side learning site. No accounts, no backend, no telemetry — progress lives in your browser's localStorage and can be exported anytime.

```text
resilience-dojo/
├── README.md                     ← you are here
├── LICENSE                       MIT (code) + CC BY-SA 4.0 (docs) dual notice
├── THIRD_PARTY_NOTICES.md        dependency catalogue (inherited from DFIR Academy)
├── .github/workflows/deploy.yml  build → test → verify → GitHub Pages
└── website/
    ├── src/
    │   ├── data/       tracks (+ deep-dive extras), belts/XP rules, tools, tabletop scenarios, Crisis Command sims, merged quiz banks + glossary
    │   ├── state/      unified progress store (XP, belts, awards, export, legacy migration)
    │   ├── lib/        pure engines: sim, risk, deps, strategy, ioc, custody, stats (unit-tested)
    │   ├── tools/      interactive tools backed by the lib engines
    │   ├── pages/      Home, Crisis Command (/sim), Track, Lesson reader, Quiz, Flashcards, Glossary, Lab, Downloads, Progress, About
    │   └── components/ design system, layout, ⌘K search overlay, markdown/mermaid renderer
    ├── scripts/
    │   ├── build-library.mjs   content → manifest, search index, downloads manifest
    │   └── verify.mjs          release gate: schema, integrity, artifacts, budget
    ├── test/                   node:test suites (belts, tools logic, sims, quiz schema, content, stats)
    └── public/
        ├── content/            16 resilience units · 12 DFIR modules · 9 tutorials · 2 guides · 6+3 researched deep dives
        ├── app/                DFIR Lab — the tutorial series' reference app (sandboxed iframe)
        └── downloads/          books, workbook, slide deck, trainer/student guides, template pack
```

## Quick start

```bash
cd website
npm ci          # Node >= 22 (24 recommended)
npm test        # unit gates
npm run build   # build-library → tsc → vite build → verify
npm run dev     # local dev server
```

## The two schools

| School | Contents |
| --- | --- |
| **Resilience** | 16 units in four parts — *Ground* (foundations, BIA, continuity) · *Build* (DR patterns, cloud, cyber/ransomware, supply chain) · *Prove* (testing, metrics, playbooks, cases, templates) · *Lead* (crisis leadership, regulation, modern resilience, the exercise year) |
| **DFIR** | 12 modules from the DFIR Academy curriculum (landscape → storage → acquisition → Windows artifacts → carving → Autopsy → memory → network → malware/ATT&CK → phishing/mobile → EDR/SOC → reporting & law), plus the build-along tutorial series and trainer/student guides |

## Practice everywhere

- **Crisis Command** — six playable, phase-based incident simulations (ransomware, region loss, the 72-hour breach clock, supplier collapse, a global bad-update outage, insider exfiltration). Every decision moves the clock, trust, budget and data integrity; every run ends with the reference play and a debrief.
- **13 tools** — reporting deadline planner, recovery timeline, mini BIA, DR cost ladder, 3-2-1-1-0 backup audit, incident severity triage, tabletop simulator (16 scenarios), readiness check, **risk & ALE quantifier**, **dependency & concentration mapper**, **recovery strategy selector**, **IOC validator**, **chain-of-custody builder**. All engines are pure functions with pinned unit tests.
- **Quiz** — 235 questions (117 resilience + 118 DFIR) across 20+ topics, every item with answer + rationale; weak-topic practice, per-topic mastery.
- **Flashcards** — the merged 100+ term glossary with known/again tracking.
- **Belts & XP** — White → Black ladder (+ Sensei), idempotent awards, unified dashboard with JSON/CSV export.
- **⌘K search** — lessons, glossary, tools, quiz topics, simulations.
- **DFIR Lab** — hash, carve, parse, correlate and scan synthetic evidence entirely client-side, embedded in a sandboxed iframe.

## Deep dives (researched, sourced)

Nine long-form lessons grounded in 2024–2026 evidence, each with a sources section:

- **Resilience**: DORA in depth (five pillars, register of information, TLPT under RTS 2025/1190) · ransomware economics (Chainalysis 2025/26, IBM 2025) · concentration risk (CrowdStrike 2024, JLR/M&S 2025) · the regulation wave (NIS2, DORA, CPS 230, UK CSRB, SEC) · the restore gap (Apricorn/Unitrends recovery research) · AI & operational resilience.
- **DFIR**: cloud & container forensics · memory forensics with Volatility 3 · the Scattered Spider help-desk intrusion playbook.

## Progress store

| Key | Purpose |
| --- | --- |
| `res.dojo.v2` | unified XP/lesson/quiz/drill/flash/readiness state |
| `res.dojo.theme` | day/night preference |
| `res.dojo.rigor` | deep-dive toggle for lesson hidden sections |
| `res-quiz`, `res-ready` | legacy keys — migrated automatically on first load |

## Release gate (all must pass; CI runs the same)

| Check | Command | Pass condition |
| --- | --- | --- |
| Unit gates | `npm test` | belt thresholds, tool engines, quiz schema (answer + rationale on every item), content ↔ curriculum integrity, scenario + glossary integrity |
| Build + verify | `npm run build` | `build-library.mjs` → `tsc --noEmit` clean → vite bundle → `verify.mjs`: quiz/glossary schema, 404.html, relative-base sanity, DFIR Lab bundle present, app-bundle budget ≤ 3.5 MB |

## Publishing to GitHub Pages

Push to `main` with **Settings → Pages → Build and deployment → Source: GitHub Actions**. The workflow builds with `VITE_BASE=/<repo-name>/` (hash routing keeps every URL working), uploads the artifact, and deploys. It also runs the unit tests and the verify gate on every push.

## Licences

- **Code** (site, tools, DFIR Lab): MIT — © 2026 Sean Wong.
- **Docs & content** (lessons, books, guides, slides): CC BY-SA 4.0.
- This site merges the Resilience Dojo curriculum with [DFIR Academy](https://github.com/seanwong/DFIR-Academy) (same author). Dependency licences are catalogued in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Educational material, not legal, audit or professional advice. Tool thresholds and costs are invented for practice — check obligations against the current official text.
