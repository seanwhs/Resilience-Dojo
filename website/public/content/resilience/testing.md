# Testing and governance

An untested plan is a document; a tested plan is a capability. This unit is the exercise ladder — from reading the plan aloud to breaking production on purpose — and the review discipline that turns every exercise into funded improvements.

## The exercise ladder

From safest to most realistic:

1. **Walkthrough** — the team reads the plan and challenges it. Cost: one hour. Catches stale contacts and missing triggers.
2. **Tabletop** — a facilitated scenario with injects; decisions are exercised, systems are not. This is the highest value-per-hour exercise that exists.
3. **Component restore** — restore one database, one VM, one file set. Timed. Proves the backup layer.
4. **Parallel test** — run the recovery environment alongside production; compare outputs. Proves the pattern.
5. **Full interruption** — fail over for real, serve from the recovery site, fail back. Proves the organisation.

Escalate only when the previous rung passed. A full-interruption test over an unverified backup is a self-inflicted outage.

## The blameless review

After *every* exercise, hold the review while the log is fresh. Structure it around five questions:

- **Actual vs target**: achieved restore time and data loss against the tier's RTO/RPO — measured, not remembered.
- **Decision timeline**: when did we know, decide, act, communicate? (The scribe's log.)
- **What helped**: the pre-agreed trigger, the printed card, the deputy who stepped in.
- **What hindered**: the missing credential, the stale runbook step, the trigger nobody wanted to pull.
- **Actions**: each with an owner and a date — a review without owners is a conversation, not a finding.

Blameless is not soft; it is *accurate*. People hide information when reviews punish them, and hidden information is what kills the next response.

## Governance and cadence

A sensible default rhythm: quarterly plan checks, annual BIA refresh, failover tests twice a year, one full scenario drill per quarter. Your regulator may require more — MAS expects financial institutions to test and audit their arrangements on a defined cycle; DORA requires digital operational resilience testing including threat-led penetration testing for significant entities; the UK regime expects firms to remain within impact tolerances under severe-but-plausible scenarios.

Standards worth knowing by name: **ISO 22301** (certifiable BC management system), **NIST SP 800-34** (IT contingency planning), **ISO 27031** (ICT readiness), plus the sector rules above.

<div class="deep">

### Deeper: designing a tabletop that finds real gaps

The facilitator's craft:

- **Injects should force choices the plan didn't cover**: the failover worked but the vendor is rate-limiting; the deputy is on leave; the press calls at hour two.
- **Give people roles, not scripts.** The value is watching the actual decision-makers navigate ambiguity, not reciting the binder.
- **Record confidence, not just decisions.** "We'd be 60% sure of this answer on a Saturday" is a finding.
- **End on three actions maximum.** Ten actions are a wish list; three get funded and closed.

Pair the tabletop with one *physical* action each quarter (a timed restore, a printed-card retrieval from the go-bag, a go-home-and-VPN drill) — discussion proves thinking, artifacts prove readiness.

</div>

## Kata

1. Schedule the next rung of the ladder for your team — name the date, the scenario, and the scribe.
2. Write three injects that would genuinely discomfort your current plan.
3. Turn last exercise's findings into actions with owners and dates; check whether any are still open.
