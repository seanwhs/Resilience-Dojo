# Business continuity and workarounds

Disaster recovery restores systems. Business continuity keeps the business *serving* while they are broken — orders taken on paper, approvals by phone, payroll run from the alternate site. The craft is designing those workarounds before you need them, because improvisation collapses under stress.

## Assess the risks honestly

Continuity planning starts from a likelihood × severity view of the scenarios that actually threaten you: cyber attack, regional cloud outage, flood, pandemic absence, supplier failure, key-person loss. You are not predicting which one arrives; you are noticing that the same few capabilities answer all of them: **people who know the workarounds, money that moves, decisions that get made, and customers who stay informed.**

## Design the workarounds

For each critical service, write the degraded-mode plan while everyone is calm:

- **Offline order forms** — printed, stocked, and *known*: a form nobody can find is not a plan.
- **Manual approvals** — who can approve what, with what limit, and how the decision is recorded.
- **Remote work** — who takes laptops home, and what the VPN fallback is when the VPN is the thing that failed.
- **Alternate sites** — cold (space), warm (equipped), hot (running). Distance counts: a second site on the same flood plain is one site.
- **Second suppliers** — with contracts that actually let you switch, not just an email address of a salesperson.
- **Safety stock** — components, packaging, and the one USB stick with the recovery images.

The part everyone forgets is **re-entry**: how manual records get back into systems without corrupting them. Assign an owner, a format, and a reconciliation step. Half of continuity failures are actually re-entry failures.

## Roles and triggers

Crisis roles are chosen in advance: incident commander (coordinates, does not fix), operations lead, communications lead, legal/HR, and a scribe whose decision log becomes the backbone of the after-action review and the insurance claim.

Triggers must be objective and pre-agreed: *"ERP down 45 minutes with no vendor estimate"* — not *"when things feel bad."* A trigger that requires judgement you don't have at 3 AM is a wish.

## Messages that hold up

Every crisis message says four things: **what we know, what we don't know yet, what we are doing, and when we will update next.** The last one is the one that buys trust — a promise of "update at 4 PM" honoured even with no news beats silence.

Keep templates and contact lists **reachable without company sign-in**: printed in go-bags, mirrored in personal cloud folders, in the phones. If your plan lives behind the SSO that just failed, you have a plan-shaped object.

<div class="deep">

### Deeper: the decision log as an asset

The scribe's log — time, decision, who made it, on what information — does triple duty in the aftermath: it is the skeleton of the blameless review, the evidence trail for insurers and regulators, and the legal record if litigation follows. Two rules keep it honest:

1. Record **decisions and their information state**, not blame. "14:10 — declined to fail over; vendor reported 15-min ETA" is data; "ops was too slow" is noise.
2. Timestamp everything from one clock. Correlating three people's phone clocks is the first tax on every review.

</div>

## Kata

1. Write the one-page quick-action card for your service: roles, trigger, first three moves, war-room channel + backup.
2. Find where your plan is reachable without SSO. If nowhere, fix that today.
3. Draft the four-part holding statement and set its next-update discipline with your comms lead.
