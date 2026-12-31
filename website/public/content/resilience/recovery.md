# Disaster recovery patterns

DR is where continuity meets infrastructure. The decision that matters is which recovery pattern you buy for each tier — and the decision people skip is verifying that it works.

## The backup rule: 3-2-1-1-0

Three copies, two media, one offsite, **one immutable or air-gapped**, zero unverified restores. Each digit answers a specific death:

- **3 copies** — the first copy dies of ordinary failure.
- **2 media** — one platform bug or firmware fault can't reach both.
- **1 offsite** — fire, flood and theft are local events.
- **1 immutable/air-gapped** — ransomware with domain-admin credentials cannot delete what it cannot alter.
- **0 unverified** — a restore is real only when it was timed and the application verified it.

Keep backup credentials out of production identity. The most common ransomware kill-chain is: steal domain/SSO credentials → delete or encrypt the backups the same account protects. An immutable copy outside that blast radius is what turns "ransomware" into "incident".

## The strategy ladder

| Strategy | RTO | RPO | Cost | Pattern |
|---|---|---|---|---|
| Backup and restore | Hours to days | Hours | $ | Rebuild from backups |
| Pilot light | Tens of minutes | Minutes | $$ | Data replicated, minimal core running |
| Warm standby | Minutes | Seconds–minutes | $$$ | Scaled-down copy always running |
| Active-active | Near zero | Near zero | $$$$ | Multiple live regions sharing load |

Climb the ladder only as the tier demands. Paying active-active money for a Tier-3 wiki is the mirror-image error of running payroll on backup-and-restore.

## Failover

1. **Declare**, and rule out an active intrusion — failing over into a compromised recovery site hands the attacker your warm copy.
2. **Scale the recovery site and promote data** to the latest point you can verify.
3. **Redirect traffic**, allowing for DNS TTL — cached records outlast promises. Lower TTLs *before* the incident and fail over at the traffic-manager/edge layer, not in DNS.
4. **Smoke test, then let the business verify data** — the tier's MBCO, not engineering's console, decides when service is "back".

## Failback

The riskiest moment of a successful failover is the return. Plan it as its own operation: rebuild the primary, replicate new data *back*, switch in a scheduled window, verify. Guard against **two writers** — split-brain corruption is how a textbook failover ends with a data-forensics engagement.

## Shared responsibility

Zones cover a data-centre failure; regions cover wider ones; and under the shared-responsibility model your data, configuration and access are **yours to protect in every model, including SaaS**. The vendor's uptime SLA is not a backup policy.

<div class="deep">

### Deeper: why restore tests fail silently

Teams that "test restores" often test the *storage* layer (can we read the backup?) not the *service* layer (can payroll run from it?). The gap hides in three places:

1. **Orphans.** The restore succeeds but the app can't reach its key vault, identity provider, or the printer driver the workflow needs.
2. **Point-in-time blindness.** The backup is Tuesday; the transaction you need was Wednesday 10:04. Without transaction-level PIT or replayable logs, the RPO number was fiction.
3. **Untimed paths.** The restore worked once, in a lab, with nobody timing it. Achieved-restore-time is a measured number; until you measure it, your RTO is an aspiration.

Run at least one annual *service-level* restore: full application, timed, business-verified, findings logged against targets.

</div>

## Kata

1. Run the [3-2-1-1-0 audit](#/tools/backup) for your estate. Close the top gap before the next backup cycle.
2. Use the [cost ladder](#/tools/cost) to sanity-check the pattern you run for one Tier-1 service.
3. Find out when the last *timed, application-verified* restore happened. If the answer is "never", that is your first finding.
