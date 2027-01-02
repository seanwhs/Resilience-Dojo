# Field card — Key-person & bus-factor incidents

> The only person who knows the payment integration is unreachable during the outage. This card is for the day that happens — and for making sure it only happens once.

## During the incident

1. **Reconstruct from artifacts, not memory:** runbooks, tickets, wikis, code comments, the decision log, chat history. Assign one person to be the archaeologist so responders stay responders.
2. **Read the config, then test in staging** — undocumented systems fail differently than you assume. No blind changes to the mystery system.
3. **Contact protocol:** emergency contacts for named experts (personal phone, next of kin protocol agreed in advance with HR). If travel/sickness, is there a time-boxed remote consult?
4. **Manual mode first:** if the undocumented integration can't be fixed today, what keeps the service running around it? Queue and reconcile rather than freeze.
5. **Time-box the archaeology,** then make the "stop trying to fix, switch to workaround" decision consciously — in the decision log.

## The week after (kill the single point)

6. **Write the runbook from the incident** — the archaeologist just learned the system; the cheapest time to document it is now.
7. **Pair and cross-train:** two people, two locations/teams, rotation on every Tier-1 integration. The bus factor target is ≥2, always.
8. **Blast-radius the knowledge too:** who else holds production credentials? Shared credentials are key-person risk wearing a different hat.
9. **Succession triggers:** leaver process includes a knowledge-handover gate (runbook exists, deputy did one supervised run) before the last day.

## Structural fixes

- "Only we know this" is an [audit finding](/tools/readiness). Track bus factor per Tier-1 system like an SLO.
- Vendor-facing knowledge: keep the support contacts, case history and escalation paths in the register, not in one engineer's inbox.
- Make documentation part of the definition of done for change work on critical systems.

**Memory hook:** *Artifacts → archaeologist → manual mode → time-box → runbook from the incident → bus factor ≥2.*
