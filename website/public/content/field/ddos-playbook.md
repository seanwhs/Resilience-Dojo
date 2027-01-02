# Field card — DDoS first response

> Attack and demand look alike in volume; they differ in shape. Diagnose before you scale.

## Diagnose (first 15 minutes)

1. **Shape, not size:** source distribution (geo, ASN, one subnet vs the planet), protocol mix (SYN vs HTTP), request patterns (valid-looking browsing vs junk). Demand is organic-shaped; attacks are synthetic-shaped.
2. **Recent-change check in parallel** — a bad deploy can look like an attack. Kill two hypotheses at once.
3. **Engage the scrubbing provider on the pre-agreed trigger** — the threshold you set when nobody was panicking. Engaging late means rerouting under fire.

## Respond

4. **Rehearsed reroute only:** the BGP/anycast/scrubbing change you drilled. An improvised routing change is its own outage.
5. **Protect the checkout, degrade the rest:** prioritise revenue-critical and safety-critical paths; serve static/deny pages for the rest. Graceful degradation is a designed feature — turn it on.
6. **Rate-limits with an allowlist for known-good** (payment providers, partners, your own health checks).
7. **Launch-day discipline:** hold comms until the reroute lands; don't announce the attack until the facts are yours.

## Comms

8. Status page + facts: what works, what doesn't. If checkout is unaffected, say so — attack-rumour is the second incident.
9. Expect fraud/phishing riding the news ("verify your card here"). Warn support with a script.

## After

- Review which runbooks were missing; rehearse the reroute quarterly; check whether the scrubbing contract's activation path actually matched what you did at 02:00.

**Trap checklist:** scaling up to absorb the attack (you fund it, they win) · TTL too long to reroute DNS fast · scrubbing provider unreachable because their onboarding was never done · health checks blackholed by your own mitigation.
