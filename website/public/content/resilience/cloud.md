# Cloud resilience patterns

The cloud made high availability cheap and made hidden single points of failure cheap too. This unit is the map: what zones and regions actually buy, why replicas are not backups, and how chaos experiments earn their keep.

## The failure domains

| Domain | Covers | Does not cover |
|---|---|---|
| Availability zone | One data-centre failure (power, cooling, flood-in-one-place) | Regional control-plane or network failure |
| Region | Wider geographic events, zonal outages | A bad deploy, a deleted table, your own outage |
| Multi-cloud | One provider's control plane | Your integration glue, data gravity, skills |

One region is a choice — often the right one — but make it a recorded decision in the BIA, not an accident. If a service sits on one region, its tier inherits the region's worst day.

## Replication is not backup

Three failure classes, three answers:

- **Hardware dies** → replication (synchronous, async, replicas) is exactly right.
- **Region fails** → cross-region replication or warm standby.
- **You did something wrong** (`DROP TABLE`, bad migration, ransomware with credentials) → replication copies the mistake at the speed of light. You need **point-in-time backup**: PIT snapshots, replayable logs, immutable copies.

The corollary: a replica of a corrupted database is two corrupted databases. Restore drills must include the logical-corruption path, not just the server-dies path.

## Shared responsibility in practice

The provider runs the platform; you own data, configuration, and access. Concretely, in SaaS you still need exports, an access-review rhythm, and a tested path to rebuild the tenant. In IaaS/PaaS, add IaC to the backup scope: if your VPC, pipelines and Kubernetes manifests live only in a console, your "infrastructure restore" is archaeology.

## Chaos experiments, honestly

Chaos engineering is not breaking production for glory. It is the discipline of **proving graceful degradation**:

1. Define steady state (what "fine" measures).
2. Hypothesize the control works (auto-scaling catches it, circuit-breaker trips, the standby takes traffic).
3. Run the smallest experiment that tests it, with a blast radius you can abort.
4. Automate what passed; fix what failed before expanding.

A chaos game-day doubles as your failover test when the scenario is "region dark on peak day" — the only difference from the real thing is the scheduling.

<div class="deep">

### Deeper: the concentration map

Draw the map once a year. For each critical service, list: which region(s), which managed services (identity, queue, DNS), which third-party SaaS, and which single accounts hold admin rights. Then answer three questions:

- What silently depends on **one region** — including control-plane operations like "spinning up the recovery environment"? (A recovery plan that needs a console which lives in the failed region is a plan-shaped object.)
- What depends on **one account or one engineer's laptop**?
- What does the **recovery environment itself** depend on? Recovery systems inherit their own dependencies.

Concentration findings go straight into the BIA — they are tier bounders, exactly like the SSO dependency.

</div>

## Kata

1. List one service per failure-domain row above: what would each layer of redundancy actually cover?
2. Check your database PIT window and backup schedule against the tier's RPO. Corruption is the RPO that matters.
3. Book one chaos game-day this quarter: region-dark, peak-window, with the dependency map in hand.
