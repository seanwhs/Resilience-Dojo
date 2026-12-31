# Supply chain and third parties

Your resilience is the weakest recovery of everything you depend on — including things you did not know you depended on. Third-party risk is not a procurement checkbox; it is dependency analysis with contracts attached.

## Judge evidence, not promises

SLA credits refund money, not service. When a critical supplier claims strong recovery, ask for:

- **Tested recovery evidence**: when was their last failover, what did it achieve, and can they share the shape of the result (not the secrets)?
- **Architecture truth**: which region(s), what redundancy, where are *their* dependencies?
- **Exit plan**: data export formats, transition assistance, escrow where it matters. A supplier you cannot leave is a supplier you do not really choose.
- **Notification terms**: how fast they must tell you when *they* are breached.

Then record what you find in the BIA like any other dependency — a Tier-1 service on an untested supplier is a Tier-1 service with an untested leg.

## Fourth parties and concentration

Your supplier's supplier is your fourth party, and it is where concentration hides: several vendors running on the same hyperscaler region, the same auth provider, the same logistics network. Ask suppliers "who do you depend on for this service?" and map the overlaps. Two vendors on one region are one vendor on one region.

## The CrowdStrike lesson

In July 2024 a faulty content update crashed millions of Windows machines, and many had to be fixed **by hand** — safe mode, manual file deletion, machine by machine. The teaching points are uncomfortable:

- **Content channels are production systems.** Who can change your fleet without staging, canaries, or a kill switch?
- **Recovery can be manual.** Plan for the scenario where remote remediation fails and staff time is the constraint. Count the machines per technician per hour and check the arithmetic against your fleet.
- **The blast radius is trust.** The outage cascaded through airlines, hospitals, banks — third parties whose resilience you also depend on.

## The AWS us-east-1 lesson

The 2025 us-east-1 event cascaded through a DNS automation fault into services that were "obviously distributed". The questions it forces: what secretly needs one region; what depends on the control plane that would let you *recover*; and how many of your vendors answered "us-east-1" without knowing it.

<div class="deep">

### Deeper: contract clauses that matter

Procurement sleeps through these; resilience should not. The short list to review for critical suppliers:

1. **RTO/RPO commitments** stated per service, with the supplier's duty to *test and evidence* them annually.
2. **Incident notification windows** — hours, not "promptly".
3. **Audit and evidence rights** — the right to see test results, SOC 2/ISO reports, or attend an exercise for Tier-1 services.
4. **Exit and transition assistance** — defined data formats, a transition period, and fees agreed in advance.
5. **Sub-processor change notice** — so your concentration map stays current when they switch regions or vendors.

None of this replaces testing your own integration against their failure: run at least one "supplier down" drill a year (the tabletop has one ready).

</div>

## Kata

1. Pick one critical supplier and send the evidence list above. Record the answers in your BIA.
2. Extend the map: name two fourth parties you depend on indirectly. What happens to you if each fails?
3. Run the "SaaS vendor breach" scenario in the [tabletop](#/tools/tabletop) with procurement in the room.
