# Field card — Silent data corruption

> The nastiest incident class: nothing alerts, everything works, and the numbers are wrong. Discovered a week late, corrupted a week deeper.

## Recognise it

- A customer says "my statement is wrong" instead of a dashboard going red.
- Reconciliation diffs grow slowly; counts drift; totals disagree between systems that used to agree.
- A bug fix ships, and *the fix* reveals how long the corruption ran.

## First hour — stop the spread

1. **Quarantine the writer:** pause the job/service/feature that writes the affected records. Every hour it runs, the blast radius grows.
2. **Freeze what proves the truth:** DB snapshots, binlog/WAL/transaction logs, audit tables, object versions. Do NOT run "fixes" against live data yet.
3. **Bound the window:** first bad record's timestamp → last known-good checkpoint. The window is the RPO you actually had.
4. **Classify the damage:** which entities (orders, balances, ledger entries), which fields, which customers. Sample properly — the first bad record you found is rarely the earliest.

## Recover in the right order

5. **Restore to a clean room** from the last pre-corruption checkpoint; replay only *verified good* writes forward — a straight replay re-corrupts.
6. **Reconcile before switching:** run old and new in parallel, diff the outputs, agree the truth with the business owner. Split-brain is worse than downtime.
7. **Compensate downstream:** everything that consumed the bad data (emails sent, reports filed, payments processed) needs its own correction list. The corruption travelled; your corrections must too.
8. **Regulatory check:** corrupted financial records, patient records or customer data may trigger reporting — start the assessment with counsel.

## The honest aftermath

- The review question is not "who typed the bug" but "why did reconciliation not catch it for N days?" — the detection gap is the real finding.
- Add an integrity invariant: checksums, ledger-style append, cross-system reconciliation alarms. Correctness you can alert on is a resilience control.
- Update the [backup audit](/tools/backup) reading: backups protect against loss; integrity monitoring protects against quiet lies. You need both.

**Memory hook:** *Quarantine the writer → freeze proof → bound the window → clean-room replay → parallel reconcile → compensate downstream → close the detection gap.*
