# Disaster recovery
**3-2-1-1-0:** three copies, two media, one offsite, one immutable or air-gapped, zero unverified restores. Keep backup keys apart from production.

| Strategy | RTO | RPO | Cost |
|---|---|---|---|
| Backup and restore | Hours to days | Hours | $ |
| Pilot light | Tens of minutes to hours | Minutes | $$ |
| Warm standby | Minutes | Seconds to minutes | $$$ |
| Active-active | Near zero | Near zero | $$$$ |

## Failover
1. Declare, and rule out an active intrusion.
2. Scale the recovery site and promote data.
3. Redirect traffic, allowing for DNS TTL.
4. Smoke test, then let the business verify data.

## Failback
Rebuild the primary, replicate new data back, switch in a planned window and verify. Guard against two writers.

Zones cover a data centre failure; regions cover wider ones. Under shared responsibility your data is yours to protect, including in SaaS.
