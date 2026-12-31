# Foundations — BC, DR and the metrics that make it fundable

Every discipline has a gate you must pass before anything else makes sense. In resilience it is vocabulary: the small set of metrics that turn "we should be careful" into funded, testable, auditable targets. This unit gives you that vocabulary and the one rule that binds it together.

## The four functions

**BIA** (business impact analysis) finds what hurts and how fast. **BC** (business continuity) keeps the business serving while normal work is broken. **DR** (disaster recovery), a part of BC, restores systems and data. **Crisis management** leads above all of them when the situation is bigger than any plan.

```mermaid
flowchart LR
  Govern --> Risk --> BIA --> Strategy --> Plans --> Exercise --> Improve --> Govern
```

The wheel is the whole discipline: governance sets appetite, the BIA finds what matters, strategy chooses patterns, plans encode decisions, exercising proves them, and improvement feeds back. Every unit in this school sits somewhere on that wheel.

## The metrics

| Metric | Question | Classic pitfall |
|---|---|---|
| RTO | How long may it stay down? | "Zero for everything" — unfundable |
| RPO | How much recent data may we lose? | Assuming backup frequency equals achievable RPO |
| MTPD / MAO | When is the harm unacceptable? | No buffer between recovery and the limit |
| MBCO | What minimum service must continue? | Expecting 100% service while disrupted |
| WRT | How long to verify data and clear backlog? | Forgetting the work does not end at "restored" |

These are **business decisions**, not IT settings. The technical team proposes what is achievable at what cost; the business owner chooses, funds, and signs. An RTO that nobody funded is a wish, not a target.

## The buffer rule

**RTO + WRT must not exceed MTPD.** Restoration is not recovery: after the systems come back, someone must verify the data, re-enter what was done manually, and clear the backlog. If restoration runs right up to the maximum tolerable disruption, the backlog itself becomes the second incident.

> **Worked example** — Payroll: RTO 12h, WRT 8h, MTPD 24h. Buffer = 4h. The next pay run lands inside the buffer, so the gap funds an extra operator and a pre-written reconciliation checklist rather than a faster disk.

Try it yourself: open the [Recovery timeline tool](#/tools/timeline), set the four sliders to a service you know, and watch which breaks first — the buffer, or the assumption that backup frequency equals RPO.

## Where people go wrong

1. **Targets set by technicians.** The business never chose the risk, so it never funds the fix.
2. **MTPD ignored.** Teams optimise RTO and leave no buffer; a clean failover still becomes a crisis.
3. **RPO confusion.** Replication is not backup. If someone runs `DROP TABLE`, a synchronous replica copies the mistake at the speed of light.
4. **Everything Tier 1.** If nothing is allowed to be slow, nothing is actually fast — the BIA lost its power to rank.

<div class="deep">

### Deeper: why these five metrics survived thirty years

The metric set traces to early IT contingency planning (attach-era RTO/RPO in the 1970s mainframe world), formalised in standards like ISO 22301 and NIST SP 800-34, and extended by regulators: MAS added **SRTO** (service-level recovery targets), and the UK regime added **impact tolerances** — the same idea applied to important business services end to end. Modern practice adds:

- **Dependency-aware targets:** a service cannot recover faster than its slowest dependency. Regulators increasingly audit the dependency chain, not the plan.
- **Tolerance vs target:** RTO is what you aim for; impact tolerance is what must not be exceeded — the board-level line.

If you only remember one sentence: **targets are chosen by the business, proven by exercises, and bounded by dependencies.**

</div>

## Kata

1. Name one service you own and write its RTO, RPO, MTPD and WRT in a single sentence each.
2. Run the timeline tool with those numbers. Is the buffer positive?
3. Ask the business owner: "If this was down for 24 hours, what exactly would you lose?" Compare with your numbers.
