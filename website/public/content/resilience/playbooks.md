# Crisis playbooks

Playbooks are pre-decided crises. Adapt each with your own names, contacts, approvals and thresholds — then rehearse them until the first three moves are reflex. Each playbook below fits on one page on purpose; long playbooks are read by nobody at 3 AM.

## Ransomware

1. **Isolate** affected systems; keep them powered for evidence.
2. **Switch to out-of-band comms** — assume email and chat are watched.
3. **Call IR, counsel and the insurer** before any negotiation contact.
4. **Find the point of compromise**; restore into a clean room and scan.
5. **Start the notification assessment** with counsel (the 72-hour rule may apply to exfiltrated personal data even if you never pay).

Kill-switch criteria written in advance: what spreads fastest, what is isolated first, who can authorise powering down a region.

## Cloud region outage

1. **Confirm from your own monitoring** — never declare from social media.
2. **Declare against the agreed trigger** (e.g. "region dark 15 min + no vendor ETA").
3. **Fail over per runbook**, allowing for dependencies on the failed region — including the console you'd use to fail over.
4. **Publish status with next-update time.**
5. **Plan failback separately**: reconcile data, schedule the window, guard against two writers.

## Critical supplier down

1. **Start the fallback or manual process** — the one that was designed and stocked, not improvised.
2. **Tell customers what still works**; silence feeds churn.
3. **Track every manual transaction** for re-entry and reconciliation.
4. **Reconcile before draining backlogs**; verify with the supplier's own records where possible.
5. **Feed the evidence into the BIA** — the supplier's real recovery is now measured, not marketed.

## Office unavailable

1. **Account for people first** — safety check, then transport, then work.
2. **Activate the remote/alternate-site rota**; distribute the go-bags.
3. **Move the critical roles first** (Tier 0/1), then the rest.
4. **Re-route the paper**: mail, signatures, and anything that lives only in a drawer.

## Data corruption / bad deploy

1. **Stop the writer** — pause the pipeline or the deploy channel.
2. **Scope with point-in-time queries**: how far back is clean?
3. **Restore to PIT** in an isolated environment; verify with data owners.
4. **Reconcile the delta** since the corruption point (the replica copied it too).

## Insider data exfiltration

1. **Preserve, don't confront** — device image with hashes, chain of custody, involve counsel and HR before interviews. (The DFIR school covers the evidence craft.)
2. **Contain access**: revoke, rotate, watch for copy-at-home paths.
3. **Assess notification duties** with counsel if personal data left.
4. **Keep it confidential** — process integrity protects everyone, including the innocent.

<div class="deep">

### Deeper: writing your own in one afternoon

The template is four fields per playbook:

- **Trigger** (objective, observable)
- **First 3 moves** (each with an owner and a way to verify it happened)
- **Comms** (internal, customer, regulator/insurer — who says what, when)
- **Re-entry** (how the workaround state gets reconciled into systems)

Print them, put them in the go-bags and the off-site folder, and rehearse one per quarter. A playbook earns its page only after it has survived a tabletop where the injects attacked it.

</div>

## Kata

1. Adapt the ransomware playbook: fill in the four real names for step 3, and set the kill-switch criteria.
2. Check each playbook's comms field against the four-part message rule (know / don't know / doing / next update).
3. Rehearse one playbook end-to-end in the [tabletop](#/tools/tabletop) this month.
