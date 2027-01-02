# Deep dive — Chaos engineering: testing resilience the way SRE does

Business continuity tests *plans*; chaos engineering tests *systems*. Born at Netflix out of the wreckage of a 2008 database corruption, the discipline's bet is simple: in distributed systems, failures you did not rehearse will happen at the worst time, so you should inject failures deliberately, in production, with a blast radius you control — and turn what you learn into engineering. This deep dive explains the discipline, its vocabulary, and how it complements (not replaces) your exercise year.

## The origin: monkeys in production

Netflix moved its streaming estate to AWS after a major database corruption in 2008 left them unable to ship DVDs for three days. Their conclusion was not "add redundancy" but "**assume everything fails, all the time**" — and prove it. **Chaos Monkey** (blogged 2010, open-sourced 2011) randomly terminated production instances during working hours; the **Simian Army** grew Janitor, Latency Monkey, Conformity Monkey and Chaos Gorilla (whole-AZ loss) around it. The cultural trick that made it survivable: engineers *expected* instances to die, so they built services that didn't mind. Resilience became a property of the architecture, not of a runbook binder.

## The discipline, formally

The [Principles of Chaos](http://principlesofchaos.org) (2016) define it in four commitments:

1. **Steady-state hypothesis.** Define what "normal" means in measurable terms (throughput, error rate, latency percentiles). If you cannot state normal, you cannot recognise broken — and you cannot experiment.
2. **Real-world events, varied in type and scope.** Inject what actually happens: instance death, disk failure, AZ loss, clock skew, certificate expiry, dependency brownout, network partition.
3. **Experiments in production.** Staging proves the happy path; production proves the system. Start in staging, but the discipline's value comes from running in production once the abort controls are real.
4. **Automated, continuous experiments.** A one-off GameDay is theatre; scheduled and continuously-running experiments make resilience a regression test, not a memory.

Plus the two governing constraints: **minimise blast radius** (one instance, one region, one customer cohort at a time) and **abort fast** (a one-button rollback that is tested more often than the experiment itself).

## GameDays and the BC exercise ladder

A **GameDay** is the chaos-engineering ceremony nearest to a BC tabletop: pick a failure, predict system behaviour, inject it, watch, and write down where prediction met reality. The differences from the [exercise ladder](/learn/resilience/testing) are instructive:

| | BC exercise | Chaos experiment |
| --- | --- | --- |
| Object | Plans, people, decisions | Systems, code, architecture |
| Trigger | Scheduled, scenario-driven | Scheduled or continuous, hypothesis-driven |
| Success | Plan followed | Steady state held **without human intervention** |
| Cost | Days of people-time | Minutes of machine-time, ongoing |
| Output | After-action review | Bug backlog + architecture change |

The strongest programmes run both: chaos proves the *technical* tolerances (does the replica actually take over? does the queue backpressure?), while BC exercises prove the *human* tolerances (does the team declare early enough? does comms hold?). An impact-tolerance statement you can defend to a regulator needs both kinds of evidence.

## When NOT to run chaos

The discipline has an honest failure mode: chaos on a system without observability, without runbooks, and without abort paths is just uncontrolled sabotage. Gate experiments on:

- **Steady-state metrics exist** — dashboards with percentiles and error budgets, not vanity graphs.
- **Rollback is one action and tested** — if the abort switch itself is an untested runbook, you are injecting failure into your response capability.
- **On-call knows and owns it** — experiments run by one team against another's service without warning are how you lose trust in the programme.
- **The blast radius is real but small** — one instance, one region, a canary cohort. Scale only after the smaller radius taught you something.

If most of these fail, your first experiments are not fault injection — they are building the observability and abort paths. That *is* chaos-engineering work.

## The modern toolkit

Netflix's monkeys seeded an ecosystem: Gremlin, Chaos Toolkit, LitmusChaos, Chaos Mesh, AWS FIS and Azure Chaos Studio provide fault injection as a service, from CPU stress to AZ outage. Kubernetes made the pattern mainstream: kill pods at random, drain nodes, cut network partitions. The practice has matured into **resilience engineering** broadly — error budgets, congestion collapse testing, and postmortem culture (the blameless review this dojo teaches in [testing & governance](/learn/resilience/testing)).

## The 2020s proofs

The best argument for chaos is the incidents it pre-empted. Facebook's 2021 BGP withdrawal showed how one configuration change cascaded through an entire platform — the exact class of experiment (control-plane isolation) chaos teams now rehearse. The 2024 CrowdStrike outage taught the same lesson from the inside: organisations that had rehearsed "many endpoints down at once" recovered in hours, not days. And SRE practice shows the compound interest: teams that run continuous fault injection stop fearing failure because they have *met* it in daylight.

## Practise it

- Pick one Tier-1 service, write its steady-state hypothesis, then tabletop "what breaks first?" in the [tabletop simulator](/tools/tabletop).
- Add "chaos experiment approved?" to your [readiness check](/tools/readiness) self-assessment — it is a maturity signal.
- Map the blast radius of your first experiment with the [dependency mapper](/tools/dependencies) before you inject anything.

## Sources

- Netflix Tech Blog, *Chaos Monkey released into the wild* (2011) and the Simian Army series (2011–2016).
- Principles of Chaos (principlesofchaos.org, 2016).
- Rosenthal, Jones, et al., *Chaos Engineering: System Resiliency through Controlled Chaos* (O'Reilly, 2020); Basiri et al., *Chaos Engineering* (IEEE Software, 2016).
- Netflix, *Four Reasons We Run Chaos Experiments in Production* / ChAP (2016); Gremlin State of Chaos Engineering surveys (2019–2024).
- Meta Engineering, *More details about the October 4 outage* (2021); Wikipedia, *2024 CrowdStrike-related IT outages*.
- AWS Fault Injection Service and Azure Chaos Studio documentation; CNCF Chaos Engineering landscape (LitmusChaos, Chaos Mesh).
