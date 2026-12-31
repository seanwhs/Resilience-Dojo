# Deep dive — The regulation wave

Between 2024 and 2026, the compliance ground moved more than in the previous decade. If your resilience programme is still organised around one standard and one auditor, the map is out of date. The practical answer is one **control map** from which every regime draws — not a binder per regulator.

## The regimes in play

| Regime | Who it reaches | What it demands | Live since |
|---|---|---|---|
| **NIS2** (EU directive) | Essential & important entities: energy, transport, health, digital infrastructure, public administration… | Risk management measures, management accountability, incident notification (early warning 24h; full report within a month), registration | Transposition deadline Oct 2024; enforcement rolling |
| **DORA** (EU regulation) | EU financial entities + their ICT providers | Five pillars: ICT risk, incident reporting, TLPT, third-party risk, information sharing; register of information | 17 January 2025 |
| **CPS 230** (APRA, Australia) | APRA-regulated banks, insurers, superannuation | Critical operations must survive disruptions within tolerance levels; manage material service providers; manage operational risk as a portfolio | **1 July 2025** (transition for pre-existing contracts to July 2026) |
| **UK Cyber Security & Resilience Bill** | UK essential/digital services + managed service providers | Modernises the NIS Regulations: expanded scope, incident reporting duties (24h/72h model), regulator powers, supply-chain duties | Draft published 12 November 2025; passage expected 2026 |
| **SEC cyber rules** (US) | US-listed companies | Material incident disclosure on **Form 8-K within 4 business days** of materiality determination; annual risk-management/governance disclosure | Effective Dec 2023 |
| **GDPR** | Anyone processing EU personal data | Breach notification to supervisory authority within **72 hours** of awareness (where risk requires) | 2018 — the clock everyone already knows |

The pattern across all six: **incidents must be notified fast**, **critical operations must run within stated tolerances**, **third parties are inside the perimeter**, and **management is personally accountable** (NIS2 makes management body approval and training explicit; CPS 230 ties tolerances to the board).

## One map, many clocks

The engineering answer is a control matrix:

1. **Rows = controls** you actually run (BIA reviewed annually; immutable backups; timed restores; dependency register; exercise programme; incident classification criteria; notification runbook; supplier exit plans).
2. **Columns = regimes.** For each cell: the clause/ article, the evidence artefact, the owner.
3. **One incident notification runbook** parameterised per regime — the [deadline planner](/tools/deadlines) exists because one real incident triggers several clocks at once (GDPR 72h, DORA initial notice within hours of classification, NIS2 early warning in 24h, SEC materiality in 4 business days, and contract-driven notifications to partners).
4. **One tolerance statement per critical service** — the CPS 230 concept (set tolerance levels for critical operations) maps almost directly onto UK operational-resilience impact tolerances and DORA's risk-management expectations. Write it once; cite it everywhere.

## The 2025-26 lesson: evidence beats intention

Supervisors in 2025 did not ask "do you have a BC plan?" They asked "show me the register is current, show me the last timed restore, show me the exercise report, show me the classification decision on your last Sev-1." The artefacts that answer those questions are produced by doing the work — the same artefacts this dojo's tools generate in teaching form.

## Practise it

- [Deadline planner](/tools/deadlines): stack the clocks for one cross-border incident.
- [Readiness check](/tools/readiness): twelve questions that map cleanly onto NIS2/DORA/CPS 230 evidence asks.
- [Crisis Command: *The 72-hour clock*](/sim): multi-regime notification under time pressure.

## Sources

- DORA text (Reg. (EU) 2022/2554) and TLPT RTS (Del. Reg. (EU) 2025/1190); DORA applied 17 Jan 2025.
- APRA CPS 230 (commenced 1 July 2025) — apra.gov.au standard + Deloitte overview.
- UK CSRB: draft Bill published 12 Nov 2025 (gov.uk factsheet; Skadden/ISC²/Clifford Chance analyses).
- NIS2 Directive (EU) 2022/2555; SEC 8-K item 1.05 rules; GDPR Art. 33.
