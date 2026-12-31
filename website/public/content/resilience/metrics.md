# Metrics and maturity

Resilience programmes die of vagueness: "we are getting better", reported in colours, with no evidence. This unit picks the few numbers that change behaviour, the arithmetic that funds them, and the maturity model that stays a to-do list instead of becoming a badge.

## Indicators that change behaviour

Measure reality against targets, over time:

| Indicator | Why it moves people |
|---|---|
| **Achieved restore time vs RTO** (per tier, per test) | The gap is a budget line, not an opinion |
| **Verified data loss vs RPO** | Exposes the replication-is-not-backup fallacy |
| **Exercise findings closed by due date** | Governance you can audit |
| **Time to declare** (alert → crisis declared) | Triggers that work vs triggers that feel bad |
| **Recovery-environment dependency count** | Concentration risk made visible |
| **Backup posture score (3-2-1-1-0)** | Turns an audit checklist into a trend |

Report five of these honestly rather than fifty decorated ones. Every number needs a trend arrow and an owner; a number without an owner is trivia.

## The funding arithmetic

**ALE = SLE × annual rate of occurrence.** An outage costing $50k that happens twice a year has an ALE of $100k — the ceiling for cost-justified controls. The [cost ladder tool](#/tools/cost) does this per pattern: warm standby's premium is justified when expected-loss reduction exceeds the running-cost delta. Peaks multiply SLE; a Black Friday outage is not a January outage.

Use the arithmetic in both directions: it justifies the DR spend, and it stops vanity resilience — nobody funds active-active for the wiki because the ALE is lunch money.

## Maturity as a to-do list

Five levels, each defined by evidence rather than adjectives:

1. **Unaware** — no BIA; recovery is folklore.
2. **Documented** — plans exist, targets unowned, exercises rare.
3. **Tested** — restores timed, tabletops run, findings tracked.
4. **Integrated** — dependencies mapped, suppliers assessed, targets funded and signed.
5. **Adaptive** — chaos experiments, failback rehearsed, metrics trended to the board.

The useful move is always "what gets us to the next level, with what evidence". A maturity score without a next action is a coat of paint.

<div class="deep">

### Deeper: reporting to the board

Boards act on evidence plus a named owner plus a date. A one-page quarterly pack that works:

- **Two trend charts**: achieved-vs-target restore time, findings closed.
- **Three numbers**: services within tolerance, backup posture %, drills run vs plan.
- **One page of gaps**: each with owner, date, and the risk it retires.
- **One ask**: the funded decision you need this quarter.

Skip the traffic lights without commentary; they communicate compliance anxiety, not risk. If the board asks one question, make sure your pack has already answered it: *"If the primary region failed during peak, what would our customers actually experience, for how long — and when did we last prove that?"*

</div>

## Kata

1. Pick three indicators from the table and produce their current value from real evidence (last test, last review).
2. Compute the ALE for your most likely outage and compare it to the current DR spend.
3. Draft the one-page board pack above with your real numbers; fill the gaps honestly.
