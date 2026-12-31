# Templates and canvases

Copy, adapt, print. Each template fits one page and is designed for the worst conditions: no laptop, no sign-in, one person who just joined the team.

## Quick-action card

```text
SERVICE: ______________________          TIER: ____
Incident commander: ____________  Deputy: ____________
War room: ____________  Backup channel: ____________
Life safety first. Activate when: ____________________
1) ______________  2) ______________  3) ______________
Do NOT: ______________________________________________
Contacts: IR ____  Legal ____  Insurer ____  Comms ____
```

## BIA interview sheet

- Process and owner?
- What breaks at 1h, 4h, 24h, 72h?
- Legal deadlines and peak windows?
- Manual workaround — designed and stocked?
- Key people, systems, vendors (and *their* fallbacks)?
- Evidence seen: last restore log, signed targets, vendor letters?

## Failover runbook skeleton

```text
TRIGGER: ______________________  APPROVER: ____________
PRECHECKS: 1) _____ 2) _____ 3) _____
STEP | OWNER | EXPECTED TIME | VERIFIED BY
 1) ________ | ______ | ______ | ______
 2) ________ | ______ | ______ | ______
VALIDATION: ______________________ (business confirms MBCO)
ROLLBACK: ______________________
FAILBACK: window __________  two-writer guard __________
```

## After-action review

- Timeline (from the decision log): knew → decided → acted → communicated
- Actual vs target: RTO ____/____, RPO ____/____
- What helped / what hindered
- Actions: owner + date (max three)
- Confidence score: how sure were the calls, 1–5?

## Holding statement

> At (time) we became aware of (issue). We know ____. We are checking ____. We are doing ____. Next update by ____.

Rules: never speculate on cause, never estimate recovery you cannot verify, always give the next-update time — and then honour it even when there is no news.

## Decision log (scribe sheet)

```text
TIME | DECISION | WHO | ON WHAT INFO | CONFIDENCE
```

One clock, one scribe, entries live. This sheet becomes the review skeleton, the insurance evidence and the legal record.

## Supplier resilience evidence request

1. Last tested failover: date + achieved numbers (shape, not secrets)
2. Architecture: regions, redundancy, *their* dependencies
3. Incident notification window (hours, not "promptly")
4. Exit: data export formats, transition assistance
5. Test access: SOC 2 / ISO reports; attend an exercise for Tier-1

<div class="deep">

### Deeper: making templates survive contact

Templates decay because nobody owns the fields. Three fixes that work:

1. **Named owners per field** on the template itself — the phone tree lists the person responsible for updating the phone tree.
2. **Quarterly field checks** built into the exercise calendar (10 minutes: call two numbers, open the runbook, print the card).
3. **Version + date on every page** — an undated runbook is a rumour. Stale versions get marked OBSOLETE and removed, not archived in the same folder where someone will find them.

When a real incident corrects a template, update it the same week while the pain is specific.

</div>

## Kata

1. Fill the quick-action card for your most critical service and put a copy in the go-bag.
2. Send the supplier evidence request to one critical vendor; record the answer in the BIA.
3. Put version + date + owner on every template your team uses.
