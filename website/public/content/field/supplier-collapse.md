# Field card — Supplier collapse

> When a critical supplier fails (ransomware, insolvency, sudden shutdown), your systems are fine — your service is not.

## First hour

1. **Sever or contain the connections** to the failed supplier — integrations, credentials, data feeds. You cannot see how far their incident reaches; disconnecting is cheap, cleaning up after a bridge attack is not.
2. **Invoke the supplier playbook** — the one you wrote with exit contacts, contract clauses and the alternate route. If there is no playbook, open the bridge and assign: what do we serve customers with *today*?
3. **Freeze the blast surface:** rotate credentials the supplier held, revoke their API keys, preserve their last known-good data exports.
4. **Ask for evidence, not promises:** what was affected, when, what was restored and how verified. "It's fixed" is a claim; a restore log is evidence.

## Work the workaround

5. **Manual mode with limits:** pre-approved manual trading/processing rules with caps, so losses stay bounded and treatment is consistent.
6. **Alternate route, tested small:** onboard the backup provider/processor and run a **small reconciled batch** before moving volume — an untested route duplicates and loses transactions while you can least afford it.
7. **Plan for weeks, not days:** recovery from ransomware routinely outlasts first estimates. Plan against *your* tolerance, not their optimism.

## Comms & obligations

8. **Staff script:** what changed, what they tell customers, where questions go. Rumour is the second incident.
9. **Check the contract:** notification duties, service credits, audit rights, step-in rights. Tell legal what happened *today*, not at renewal.
10. **Regulator check:** does a critical third-party failure become a reportable incident under DORA/NIS2/CPS 230? Start the assessment early.

## After

- Reconnect in stages with independent assurance; update the supplier register; if there was no alternate route yesterday, there must be one tomorrow.

**Memory hook:** *Sever → invoke → freeze → evidence → manual mode → alternate tested small → plan weeks.*
