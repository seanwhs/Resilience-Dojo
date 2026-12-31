# Business impact analysis

The BIA is where resilience stops being abstract. Done well, it is a short list of services, ranked by what their failure costs over time, with the dependencies that would drag them down. Done badly, it is a spreadsheet where everything is critical.

## Ask outcome questions

Start with time, not technology. For a service you know:

- What breaks first if nobody can log in at 9 AM?
- What work has a legal deadline (payroll, filings, safety reports)?
- When are the peaks — month-end, Black Friday, enrolment week?
- What is lost at 1 hour, 4 hours, 24 hours, 72 hours, one week?

Then score **financial, operational, legal/regulatory and human** impact, each 1–5, at each horizon. The score that matters is the *earliest* horizon where impact becomes unacceptable — that is your MTPD, and everything else on the card follows from it.

## Challenge "critical"

Every owner calls their service critical. Make them concrete:

| Ask this | Instead of this |
|---|---|
| What exactly is lost at 4 hours? At 48? | "It's critical." |
| Who signs the RTO, and who funds it? | "IT sets the targets." |
| What is the manual workaround, and is it stocked? | "We'd figure it out." |
| What did the last restore actually achieve? | "We have backups." |

## Map the dependencies

List **people, applications, data, infrastructure, facilities and vendors** for each service. Then invert the question: does anything this service depends on have a *worse* recovery than the service itself?

A checkout cannot recover faster than its sign-in. A payroll run cannot beat the payment gateway. Dependencies bound recovery — and a Tier-1 service resting on a Tier-3 component is a finding, not a footnote.

| Tier | RTO | RPO | Example |
|---|---|---|---|
| 0 Foundational | Minutes | Near zero | Identity, DNS |
| 1 Critical | Under 4h | Under 15 min | Payments |
| 2 Essential | 4 to 24h | 1 to 4h | Payroll |
| 3 Deferrable | 24 to 72h | 24h | Wiki |
| 4 Non-essential | Over a week | Weekly | Sandbox |

## Peaks change everything

Score the peak window separately. An outage that costs $5k/hour in January can cost $50k/hour during the November peak — same service, different arithmetic. Regulators increasingly ask for peak-aware BIAs; your insurer will too, when the claim lands.

<div class="deep">

### Deeper: the interview craft

A good BIA interview is 45 minutes with the process owner, not a form. Open with "walk me through a normal peak day" — the dependencies surface themselves. Probe three blind spots:

- **Shadow systems.** The spreadsheet one analyst maintains by hand, the laptop with the only copy of the pricing model.
- **Fourth parties.** Your supplier's supplier. Cloud concentration makes one region failure a multi-vendor event.
- **Seasonal staff.** The workaround plan that assumes experienced staff who left two quarters ago.

Record evidence, not opinions: the last restore log, the signed target from the owner, the vendor's tested-recovery letter. An evidence-backed BIA survives audit; a survey does not.

</div>

## Kata

1. Run the [Mini BIA tool](#/tools/bia-tool) on a real process: name it, score it, tick its dependencies.
2. For one dependency the tool flags, find out its own RTO. Who owns it?
3. Book one BIA interview this week. Ask the four "challenge" questions and record the evidence.
