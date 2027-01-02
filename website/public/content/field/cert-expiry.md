# Field card — Certificate & domain expiry incidents

> The most predictable outage in technology, and still one of the commonest. Monday 09:00, a cert nobody inventoryed hits its notAfter date.

## Certificate expired right now

1. **Confirm the scope:** which hostnames, which services, which clients fail? (Browsers fail visibly; API clients and integrations fail silently — check those first.)
2. **Emergency renew on the issuing platform** (ACME re-run, managed-cert service, or your CA's emergency path). If automation exists but broke, fix the automation, not just the cert.
3. **Deploy + verify:** new cert installed, service reloaded, **and external checks confirm** — internal "it works" misses the SNI chain clients see.
4. **If you can't renew fast:** fail over to a redundant endpoint with a valid cert, or temporarily serve the affected route via a proxy that has one. Note the security tradeoff and time-box it.
5. **Check the blast-radius cousins:** same automation, same owner, same cert-store — renew their expiring neighbours in the same window, not next week.

## Domain lapsed / nameservers gone

6. **This is the registrar's incident, not yours:** contact their emergency line, pay the redemption/renewal if that is the path, escalate with account-verified identity (treat email verification as hostile).
7. **Assume capture risk if downtime was long:** hijacked DNS serves lookalike pages — force sign-outs, rotate secrets tied to the domain.
8. **After recovery: locks on.** Registry transfer lock, registrar lock, auto-renew on, multi-year registration, and expiry alerts at 90/60/30 days to *two* people.

## The standing fixes (do them the same week)

- **Inventory:** every cert and domain in one register with owner, issuer, expiry, automation status. The inventory that missed this cert is the incident.
- **Automate renewals** (ACME everywhere possible); alert at 30/14/7 days on everything else.
- **Alerts to two owners,** calendar events, and a "who renews when the owner is on holiday" rule.
- **Rehearse:** the tabletop *The registrar hijack* in the [tabletop simulator](/tools/tabletop) covers the malicious version of this morning.

**Trap checklist:** SAN list drift (cert renews but the new subdomain isn't in it) · chain not updated (leaf renewed, intermediate old) · automation running as a service account whose creds expired · "the cert on the LB is fine" while the API gateway serves its own.
