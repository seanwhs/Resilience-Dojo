# Modern operational resilience

The craft has moved on from binders in a cupboard. This unit is the current state: where cyber and continuity merge, what regulators now expect, and the practices that separate mature programmes from paper ones.

## The cyber–BC–DR merger

Incident response **contains**, business continuity **sustains**, disaster recovery **rebuilds**. Modern programmes rehearse all three *together*: the ransomware playbook that isolates (IR), serves customers manually (BC) and rebuilds into a clean room (DR) is one operation with one bridge, one log, one comms lead. When the three functions plan separately, the seams show exactly when it matters.

**HA is not DR** bears repeating in the modern stack: replicas copy deletions, chaos tests graceful failure, and a 99.99% SLA says nothing about the Tuesday someone drops the table. Availability and recoverability are different axes; buy both deliberately.

## Suppliers, seriously

Operational resilience regimes put third parties inside the blast radius of the rules: the UK expects tolerances held *end to end including suppliers*; DORA requires the **register of information**, contractual minimums and exit strategies, with critical providers under EU oversight. Practice accordingly: evidence-based supplier assessment (not logo collection), fourth-party mapping, exit plans that have been read at least once.

## Operational resilience as a discipline

The shift from "plans" to "tolerances": instead of asking "is there a plan?", the question becomes "under severe-but-plausible scenarios, does the important business service stay within the impact tolerance — end to end?" That reframing changes the programme: mapping and testing target **services**, findings are measured against **tolerances**, and the board sees **stays-within / breaches** rather than completion percentages.

## People and place

- **Cross-train and rotate** — critical knowledge must not live in one head or one shift.
- **Out-of-band alerts** — tested channels that work when corporate systems are down or hostile.
- **Site separation** — alternate sites off the same grid, the same flood plain, the same landlord; cloud regions counted the same way.
- **Human factors** — fatigue makes the Friday-evening wipe plausible; staffing and shift design are continuity controls.

## Money

**ALE = SLE × annual rate of occurrence** — the arithmetic that funds controls and stops vanity resilience. GDPR generally gives **72 hours** to notify a reportable personal-data breach; other regimes and contracts add their own clocks — confirm every deadline with counsel. Insurers increasingly price posture: MFA, immutable backups and *tested restores* are what move the premium, because they are what actually contain the loss.

<div class="deep">

### Deeper: the emerging agenda

Three fronts where practice is still forming — worth tracking in your programme:

1. **AI dependencies.** Services increasingly sit on third-party models and data pipelines. When the model provider has an outage or a policy change, that is a supplier incident — treat model providers with the same evidence-based assessment as any critical vendor, and know what the manual fallback is.
2. **Control-plane realism.** The 2025 us-east-1 event made it mainstream: recovery tools share fate with what they recover. Mature programmes now map the control plane (consoles, pipelines, identity) as its own dependency row.
3. **Failback discipline.** As failover becomes routine, organisations discover failback is the hard half: reconciliation, two-writer guards, scheduled windows. Expect regulators and auditors to ask for it by name.

</div>

## Kata

1. Take one service and write its three-lane plan (IR contains / BC sustains / DR rebuilds) on one page.
2. Add your model and pipeline providers to the supplier register — with the same evidence bar.
3. Check the failback plan for one failover-tested service: window, reconciliation, two-writer guard.
