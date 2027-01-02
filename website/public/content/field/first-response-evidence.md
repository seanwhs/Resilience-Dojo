# Field card — DFIR first response: preserve before you fix

> The restore team's biggest enemy is the evidence. Sequence your first hour so both can win.

## Order of volatility (capture in this order)

1. **Memory** of live hosts (the malware, keys and network state live here and nowhere else).
2. **Cloud/SaaS audit logs** — export before retention rolls them (sign-ins, token grants, admin actions).
3. **Network** — flows, proxy/firewall logs, PCAP if you have taps.
4. **EDR telemetry** export for the affected estate.
5. **Disk** — hypervisor snapshot or forensic image **before any restore or rebuild**.
6. **Backups** — freeze jobs; the last clean backup is both evidence and lifeline.

## Rules that hold up in court

- **Touch less, log more:** every action on evidence gets a [chain-of-custody](/tools/custody) entry — who, what, when, hash.
- **Hash on acquisition** (SHA-256) and verify on every transfer. An unverified copy is an opinion.
- **Work on copies.** The original gets sealed and stored.
- **Isolate, don't power off** — unless the risk of continued operation outweighs evidence loss (active destruction, safety). Note the reason either way; that note is evidence.
- **One evidence custodian** per incident; transfers are signed entries, not hallway hand-offs.
- **Passwords, keys, IP and personnel data in evidence need restricted handling** — your evidence store is itself a data-protection surface.

## The first 10 triage questions

Which accounts? Which hosts? What times (UTC!)? Initial access vector? Lateral movement paths? Data staged/exfiltrated? Persistence mechanisms? Backup state? Containment actions taken (and by whom)? What does the clock say (72h/24h/4 business days)?

**Trap checklist:** rebuild first, image later · shared admin doing both IR and restoration · timezone soup in the timeline · evidence on the compromised domain · "we deleted it so it can't hurt us" (that is spoliation).
