# Deep dive — DORA in depth

The Digital Operational Resilience Act (Regulation (EU) 2022/2554) is the most consequential resilience regulation most teams have never read. Unlike directives that member states translate into national law, DORA is a **regulation**: it applied directly, uniformly, to financial entities across the EU from **17 January 2025**. If your organisation sits anywhere in an EU financial supply chain — banking, insurance, payments, investment services, crypto-assets, and critically their ICT **third-party providers** — DORA reaches you.

## The five pillars

DORA is organised around five requirements. Every programme should be able to state its status against each in one page:

1. **ICT risk management (Articles 5–16).** A documented framework owned at management level, with a sound ICT risk-management culture "as an integral part of the overall business strategy". Article 8 mandates an ICT risk assessment at least yearly — and whenever a major change lands. Article 10 requires **backup policies and procedures**, restoration and recovery methods, and — the part that trips organisations — annual **testing of the plans themselves**, not just the backups.
2. **ICT-related incident management (Articles 17–23).** Detection, logging, classification and reporting of incidents. Major incidents are reported to competent authorities in stages: an initial notification within hours of classification, an intermediate report, and a final report — the exact cadence the [deadline planner](/tools/deadlines) models for the DORA clock.
3. **Digital operational resilience testing (Articles 24–27).** A testing programme mixing internal assessments and, at least every three years, **Threat-Led Penetration Testing (TLPT)** for entities designated by their authority. Under the RTS in Delegated Regulation (EU) 2025/1190, a TLPT is a real red-team engagement built on current threat intelligence, run against production-like systems, with a minimum engagement length and strict scoping, crediting and disclosure rules.
4. **ICT third-party risk management (Articles 28–44).** Key register and contractual requirements: exit strategies, audit and inspection rights, full ICT-service concentration analysis, and mandatory notification of major supplier incidents.
5. **Information sharing (Article 45).** Voluntary exchange of cyber-threat intelligence among trusted financial entities.

## The register of information: the sleeper requirement

Article 28 requires every financial entity to maintain a **register of information** about all contractual arrangements for the use of ICT services — their own and, notably, an entity-level view aggregated by their financial sector authority. This is not paperwork: it is the first time EU supervisors get a **system-wide dependency map**. Subcontracting chains must be identified to the "fourth party" level in many cases — the same dependency discipline the [dependency mapper](/tools/dependencies) exercises.

> If your contract register cannot answer "which critical services stand on this provider?", DORA's third-party pillar cannot be evidenced — and neither can your resilience programme.

## TLPT: what "testing like the adversary" means in practice

Under Delegated Regulation (EU) 2025/1190, TLPT runs in phases: threat-intelligence gathering that justifies the scenario, scoping and crediting of targets, the red-team execution (with a minimum engagement period and controls to protect real operations), and a post-engagement review shared with the authority. Entities designated for TLPT should expect it **at least every three years**, and should budget for it as a programme, not a project: the CREST whitepaper on DORA TLPT sets out the planning, cost and attestation expectations in detail.

## What DORA changes for non-EU providers

DORA's third-party provisions apply the obligations to **ICT third-party service providers** that serve EU financial entities, wherever the provider sits. A SaaS firm in Singapore or a data-centre operator in the US becomes, in effect, a regulated counterpart: contractual audit rights, incident notification duties, and possible EU-level oversight for critical providers (Articles 51–56). Expect these clauses to appear in procurement papers — they are worth reading before legal sends them.

## The 2025 reality check

First-year enforcement has been about evidence, not intention. Supervisors asked entities to show: the register is complete and current; incident classification criteria are defined and exercised; third-party exit strategies exist as documents with owners and dates. The commonest failure is not missing a deadline — it is a **register that cannot be reconciled with reality**, or a "testing" programme that never tested a plan end-to-end.

## Practise it

- Run the [reporting deadline planner](/tools/deadlines) for a DORA + GDPR + NIS2 stack on one incident.
- Walk the [Crisis Command *Supplier collapse* simulation](/sim) — it is a third-party pillar failure with your name on it.
- Sketch your ICT estate in the [dependency mapper](/tools/dependencies) and find which critical services share a provider.

## Sources

- Regulation (EU) 2022/2554 (DORA), full text — EUR-Lex.
- Delegated Regulation (EU) 2025/1190 on TLPT (RTS), Articles 26–27 basis — regulation-dora.eu TLPT summary; CREST, *Threat-Led Penetration Testing under DORA* (2025).
- EIOPA DORA overview (eiopa.europa.eu); article-by-article compliance guides (dotfile.com, 2025).
