# Deep dive — Concentration risk

Concentration risk is the gap between "we have backups and good vendors" and "one failure can reach everything at once". It is invisible in unit tests and visible on the news. Three recent events show the mechanism with unusual clarity.

## 19 July 2024: one content update

CrowdStrike shipped a Falcon content configuration update for Windows hosts. A malformed channel file reached ~**8.5 million machines**, which blue-screened on boot — not malware, not an intrusion: a logic error in validated-by-vendor code with no staged rollout. Consequences traced afterwards:

- **750+ US hospitals** suffered disruptions during the outage; more than 200 appear to have lost clinical technology entirely for a period (JAMA/Wired-reported study, 2025).
- Airlines grounded flights; banks and broadcasters failed; checkout systems worldwide froze.
- Delta Air Lines alone booked over **$500 million** in costs and drew a US DOT investigation.

The resilience lesson is precise: the failure was in a **single dependency every endpoint trusted automatically**. Nobody's runbook had a step for "our endpoint agent is the outage". Organisations that recovered fastest had three things: fleet-management tools able to script a fix *out-of-band*, staff with the ability to boot machines to safe mode at scale, and — most telling — **prioritisation lists of which services to restore first** written down before the day.

## 2025: one contract, one industry

Jaguar Land Rover's September 2025 intrusion began with a compromise of external systems (reported as involving stolen credentials and social engineering), escalated to a shutdown of JLR's entire global IT estate, and stopped production for roughly five weeks. The blast radius escaped the company:

- **5,000+ UK organisations** felt the disruption through the supply chain — JLR's suppliers, their suppliers, and logistics firms that feed both.
- The **Bank of England** cited the attack as a measurable economic drag in its November 2025 Monetary Policy Report.
- Restart was phased, and JLR's quarterly results carried **£196 million** of direct costs.

One company's outage became a national economic event through the arithmetic of concentration: **one customer × thousands of dependent businesses × zero substitution options in the short run.** The same arithmetic applies downward too — if your business depends on one portal, one processor, or one host, JLR is what your supplier's bad day looks like from inside your dependency.

## The mapping exercise

Concentration risk cannot be managed until it is drawn. The exercise, for your real estate:

1. **List Tier-1 services.** Anything with an impact tolerance or an existential revenue link.
2. **For each, list suppliers and platforms** — *including the invisible ones*: endpoint agents, identity providers, DNS registrars, certificate authorities, the SSO behind the backup console.
3. **Count who shares whom.** Any supplier or platform named by two or more Tier-1 services is a concentration. Any supplier that could fail for a *reason* (breach, insolvency, regulator action, acquisition) needs an exit plan with dates.
4. **Mark the fourth parties.** Your supplier's supplier is your outage in waiting — the register-of-information discipline in DORA formalises exactly this.
5. **Price substitution.** For each concentration: how long to switch to an alternate, what it costs, and who owns the switch.

## Practise it

- Build the map in the [dependency mapper](/tools/dependencies) — concentration surfaces automatically.
- Play [Crisis Command: *Friday 18:47*](/sim) — a single trusted update becomes a global event.
- Test the supplier story in [Crisis Command: *Supplier collapse*](/sim).

## Sources

- Wired/JAMA-reported study: ≥750 US hospitals disrupted, 200+ lost clinical tech (2025); InformationWeek and Forbes retrospectives on the one-year anniversary (July 2025); Euronews on CrowdStrike's changes.
- JLR: Wikipedia *Jaguar Land Rover cyberattack* (attack began 31 Aug 2025; £196M quarterly cost; £485M underlying loss; phased restart); netsecgroup.io and Bank of England Nov 2025 MPR citation (5,000+ organisations).
- Delta: ~$500M booked costs and DOT probe, 2024 press coverage.
