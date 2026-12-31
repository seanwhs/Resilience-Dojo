# Cyber resilience and ransomware

Cyber incidents are continuity events with an adversary attached. Three functions share the work: **incident response contains**, **business continuity sustains**, **disaster recovery rebuilds**. When they rehearse separately, the seams between them are where incidents go wrong.

## The first hour

1. **Isolate affected systems; keep them powered.** Isolation stops spread; RAM and disk hold the evidence the responders need. Wiping in panic destroys your own case.
2. **Move to out-of-band communication.** Assume the attacker reads your email and watches your chat. The alternate channel you *tested* is the one that exists.
3. **Call the response team, counsel and the insurer.** Early calls protect cover and legal position; sanctions checks and negotiation decisions are not DIY.
4. **Find the point of compromise before restoring anything.** Restore into a clean, scanned environment. Restoring into a compromised estate re-encrypts your week.

## Clean room, not straight back

The clean-room rule deserves its own line in the plan: rebuild from known-good images, patch the entry point, scan the restored data, and only then reconnect. The point of compromise determines whether your backups themselves are trustworthy — if the attacker held domain admin for weeks, your backup platform may be in the blast radius. That is why the immutable copy lives outside production identity.

## The regulator clock

GDPR generally gives **72 hours from awareness** to notify the regulator of a reportable personal-data breach. Other regimes differ — sector rules, contracts and jurisdictions all add clocks. You don't decide *if* to notify in the first hour; you decide to *start the assessment* in the first hour, with counsel. Confirm every deadline against current official text.

## Ransomware specifics

- **Paying is a business decision made with counsel, the insurer and law enforcement** — not an engineering shortcut. Payment carries sanctions risk, funds the next attack, and buys no guarantee of working keys.
- **Decrypters fail silently.** Organisations that paid often still restored from backups: corrupted keys, broken folder structures, re-infection during decryption.
- **The real negotiation is with your own posture.** Insurers increasingly require MFA, offline/immutable backups and tested restores before quoting — the controls are the premium.

## HA is not DR

Replication copies deletions and ransomware too. Availability architecture answers hardware failure; backup architecture answers *logical* failure. A service can be 99.99% available and still one `DROP TABLE` from disaster. That is why the BIA asks for both an RPO against corruption and an RTO against failure.

<div class="deep">

### Deeper: the double-extortion era

Modern ransomware is a business model: encrypt for leverage, **exfiltrate for leverage**, then extort customers and regulators with the stolen data. The consequence for resilience planning: *backups alone no longer close the incident.* A perfect restore does not un-leak data, so:

- The breach-notification clock can run even when you never touch the decrypter.
- Evidence preservation matters more — you may need to prove what was and was not taken.
- The comms plan needs a data-theft track separate from the outage track.

This is why the DFIR school exists inside a resilience dojo: the same incident needs responders who preserve evidence and continuity managers who keep the business running, and the handover between them is rehearsed, not improvised.

</div>

## Kata

1. Walk the first-hour list for your organisation: which of the four calls has no name attached yet?
2. Check the immutable copy: who can delete it, from where, and how long is the retention window?
3. Rehearse one clean-room restore path this quarter — timed, scanned, and with the re-entry plan used for real.
