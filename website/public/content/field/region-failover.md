# Field card — Region failover

> For cloud-region loss. Assumes the runbook exists — this card is the memory for the moment you cannot think.

## Declare & decide

1. **Trigger check:** provider status page + *your own* telemetry (status pages lag and lie). If your error budget math says region-level, declare.
2. **Announce the failover decision** with a named owner and a clock-check time ("re-evaluate at T+30"). Indecision is the expensive option.
3. **Traffic first, data second:** DNS/TTL realities, load balancer pool shifts, CDN controls. If TTLs are 24h, edge controls are the only fast lever — tell customers anyway.

## Failover sequence

4. Bring up the standby per the runbook **in dependency order**: identity → network → storage → data tier → applications → integrations.
5. **Data-tier reconciliation:** note the divergence window (RPO), queue writes if the pattern allows, check write conflict policy *before* enabling writes.
6. **Verify with synthetic checks + one real transaction** end-to-end before flipping customer traffic.
7. **Fail back later, on purpose:** reconcile, then plan the failback as its own change window. Rushed failbacks cause split-brain.

## While it runs

- Status page update every 30 min, even when there is nothing new — "next update at HH:MM" is the message.
- Log every manual action (who, what, when) — the after-action review needs it.
- Watch the stragglers: one Tier-1 integration still pointing at the dead region is the classic 90%-recovered trap.

## After

- Blameless review; failback in a window; test the runbook changes; update TTLs/limits that hurt.

**Trap checklist:** cached DNS · standby at capacity limits · data divergence · third-party callbacks pinned to the dead region · dashboards themselves region-local.
