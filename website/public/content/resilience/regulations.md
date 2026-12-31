# Standards and regulation

Regulation is where resilience stops being optional. You do not need to be a lawyer; you need to know which regimes likely apply to you, what each one demands, and where the accountability lands. This unit maps the landscape in plain terms.

## Singapore: MAS BCM Guidelines (June 2022)

For financial institutions, applied in proportion to size and risk:

- Identify critical business services and map end-to-end dependencies, including third parties.
- Set a **Service Recovery Time Objective (SRTO)** for each — service-centric, not server-centric.
- Review critical services at least yearly and after material change.
- Test, fix the gaps, and audit at least once every three years.
- **The board and senior management are ultimately responsible.**

[Read the MAS guidelines](https://www.mas.gov.sg/regulation/guidelines/guidelines-on-business-continuity-management)

## UK: operational resilience (FCA/PRA/Bank of England)

The PS21/3 regime for financial firms: identify **important business services**, set **impact tolerances** for the maximum tolerable disruption, map and test to the tolerance, and — since the transition period ended on **31 March 2025** — be able to remain within tolerance under severe-but-plausible scenarios. The unit of analysis is the service end to end, suppliers included. [FCA operational resilience policy](https://www.fca.org.uk/publications/policy-statements/ps21-3-building-operational-resilience)

## EU: DORA (Regulation 2022/2554)

The Digital Operational Resilience Act applies to twenty categories of financial entity **since 17 January 2025**. Its five pillars:

1. **ICT risk management** — framework, policies, board accountability.
2. **Incident reporting** — classification and timelines for major ICT incidents.
3. **Digital operational resilience testing** — including **threat-led penetration testing** for significant entities.
4. **Third-party risk** — the **register of information** for all ICT third-party arrangements, key contractual provisions, and exit strategies; critical providers face EU-level oversight.
5. **Information sharing** — intelligence-sharing arrangements.

[DORA at EIOPA](https://www.eiopa.europa.eu/digital-operational-resilience-act-dora_en) · If you serve EU financial clients, DORA reaches you through their third-party register regardless of where you sit.

## Elsewhere — the standards family

| Reference | What it is | Use it for |
|---|---|---|
| ISO 22301 | Certifiable BC management system | Programme structure, certification, supplier assurance |
| ISO 27031 | ICT readiness for BC | Technology-side continuity |
| NIST SP 800-34 | IT contingency planning guide | Practical planning method, public sector |
| NIS2 (EU) | Cyber resilience for essential/important entities | Broader than finance; management accountability |
| GDPR / PDPA | Breach notification duties | The 72-hour clock (GDPR); assess per jurisdiction |

## The common spine

Different regimes, same skeleton — which is why a good programme satisfies most of them:

1. **Identify** critical/important services and their dependencies (BIA).
2. **Set** targets/tolerances, owned and funded at board level.
3. **Test** against severe-but-plausible scenarios, with evidence.
4. **Manage third parties** with contracts, registers and exit plans.
5. **Report incidents** on defined clocks.
6. **Account** — boards and senior management carry the responsibility personally.

<div class="deep">

### Deeper: the accountability shift

The decade's regulatory trend is unambiguous: resilience moved from IT departments to **executive accountability**. MAS says the board is ultimately responsible; the UK regime requires self-assessment against tolerances with board-level ownership; NIS2 gives management bodies personal liability for breaches of cyber-risk duties; DORA makes ICT risk a governance framework, not a tooling budget. The practical consequence for practitioners: your targets need **named owners, funding decisions and board-visible evidence** — and your exercises should be attended by the people who would be accountable on the day.

Always check obligations against the current official text and counsel — this unit is orientation, not legal advice.

</div>

## Kata

1. List which regimes plausibly apply to your organisation and the one obligation each would check first.
2. For one critical service, write its SRTO/impact tolerance and name the accountable executive.
3. Book the yearly review now: BIA refresh, tolerance re-test, supplier register update.
