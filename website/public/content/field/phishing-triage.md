# Field card — Phishing triage & the help-desk fraud call

> Two defences live on this card: what to do with a suspicious email, and what to do when "a senior colleague" phones support.

## Suspicious email — 6 checks

1. **Reply-to vs From** mismatch; display-name impersonation of executives.
2. **Headers:** failed SPF/DKIM/DMARC, or a first-seen sending domain.
3. **Links:** hover to compare display vs target; look-alike domains (rn for m).
4. **Urgency + authority + secrecy** — the three levers every phish pulls.
5. **Attachment truth:** check the file signature, not the icon; sandbox before opening.
6. **The internal angle:** does it reference a real internal process or a plausible-but-wrong one? (Invoice process, MFA reset, payroll change.)

## The help-desk fraud call (Scattered Spider playbook)

Attackers ring support impersonating staff — researched names, employee numbers, urgency, "I'm in a meeting". The defence is procedural, not technical:

1. **Verify through a separate, known channel** — call back on the number in the directory, video-verify for privileged resets, or in-person for executives. Never verify through the channel the caller offered.
2. **Shared knowledge is not proof:** employee numbers, office addresses and manager names are researchable. "They knew everything" is the trap, not an exception.
3. **Cooling-off rule:** no MFA resets, token re-enrolments or password changes for *privileged* accounts without a second approval within a time window. Urgency is the attacker's tool; the queue is your friend.
4. **Log and alert:** every reset request gets a ticket with the verification method; a second request for the same account inside 24h pages security.
5. **Broadcast during incidents:** outages and breaches are prime fraud time — one message: "support will never ask for codes; all resets go through the verified process."

## After any confirmed phish

- Purge/retro-hunt the campaign across all mailboxes; block the infrastructure; check who *did* enter credentials (that's an incident, not a click); update the awareness drill with the real example.
