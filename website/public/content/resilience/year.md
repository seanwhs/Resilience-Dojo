# The exercise year

Resilience is not an event; it is a rhythm. This unit turns everything in the school into a twelve-month operating cadence that a small team can actually run — and that scales up for a regulated estate.

## The rhythm

| Month | Focus | Output |
|---|---|---|
| 1 | **Foundations check** — contacts, go-bags, plan reachability without SSO | Updated quick-action cards |
| 2 | **Tabletop** — ransomware, with IR/BC/DR on one bridge | 3 actions, owners, dates |
| 3 | **Component restore** — one timed, verified restore per tier | Achieved RTO/RPO recorded |
| 4 | **BIA refresh** — new services, dependency changes, peak windows | Revised BIA + target sign-offs |
| 5 | **Supplier drill** — "critical supplier down" tabletop with procurement | Supplier evidence filed |
| 6 | **Failover test** — parallel or full, per tier maturity | Within-tolerance verdict |
| 7 | **Cyber-continuity drill** — restore-into-clean-room path exercised | Clean-room runbook proven |
| 8 | **Board pack** — trends, gaps, the ask | Funded decisions |
| 9 | **Failback rehearsal** — reconcile, window, two-writer guard | Failback runbook validated |
| 10 | **Region-outage tabletop** — peak-window scenario | Concentration findings |
| 11 | **Audit self-check** — MAS/ISO/DORA spine reviewed | Gap list into next year's plan |
| 12 | **Full review** — metrics vs targets; pick next year's three moves | Annual report + new plan |

## Sizing the rhythm

- **One-person team:** keep months 2, 3, 6 and 8; fold the rest into quarterly checklists.
- **Small team:** the full rhythm is ~2 focused hours per month plus one half-day per quarter.
- **Regulated estate:** map the rhythm onto the regulator's cycle (e.g. MAS test-and-audit every three years; annual critical-service reviews) so one calendar satisfies both.

## Rules that keep it honest

1. **Evidence over attendance.** An exercise counts when it produced a decision log and closed actions, not when the room was full.
2. **Escalate only on green.** The ladder from walkthrough to full interruption advances when the current rung passes cleanly.
3. **Three actions max** per exercise, each with owner and date — tracked in the same list all year.
4. **Rehearse failback by name.** It is the half everyone skips, and the half that bites.
5. **Refresh the boring artifacts quarterly** — contacts, templates, go-bags. They are the first things a real incident needs and the first things that rot.

<div class="deep">

### Deeper: adapting the rhythm to your regulator

Map, don't multiply. The MAS spine (identify → set SRTO → test → audit), the UK spine (important services → tolerances → severe-but-plausible testing) and DORA's pillars (risk management → incident reporting → testing → third-party register → sharing) all fit on the same twelve months: month 4 covers "identify", months 2/6/7/9 cover "test", month 5 covers third-party risk, month 8 is governance evidence, month 11 is the audit preparation. One calendar, multiple frameworks — and a single evidence folder (logs, decision records, achieved-vs-target numbers) that answers every auditor's first question: *show me the last time you proved it.*

</div>

## Kata

1. Take the table, strike the months you cannot run this year, and commit to the rest in the team calendar.
2. Create the evidence folder now; file this month's artifact whatever it is.
3. Put "failback rehearsal" in month 9 — even if failover has never been tested yet, the slot is the reminder.
