# Deep dive — Anatomy of a help-desk intrusion

In April–May 2025, UK retailers learned the most expensive lesson in identity security: attackers do not need to break your authentication when your own people will reset it for them. The intrusions on **Marks & Spencer and Co-op** — widely attributed to **Scattered Spider** (UNC3944/Octo Tempest) — ran a playbook that skips exploits almost entirely. M&S reported a hit of roughly **£300 million** to operating profit; Co-op shut down parts of its estate and worked from paper for days. The same playbook had already hit MGM Resorts (2023), Caesars, and a 2025 wave of US and UK enterprises.

## The playbook, step by step

1. **Reconnaissance on people, not ports.** LinkedIn, breach dumps, phone-number lookup, and social media identify a named employee with privileged access — often an IT help-desk agent or an admin. The group is known for fluent, patient, English-native social engineering.
2. **The convincing reset story.** The attacker calls the service desk, sometimes impersonating the target (sometimes the target themselves, recruited or extorted), with enough personal detail to sound internal: employee number, department, "I'm in the airport and my phone died". They ask for a password reset and **MFA enrolment or a push-approval**. Under time pressure and plausibility, agents approve.
3. **MFA fatigue / push bombing.** Where enrolment fails, repeated push notifications exhaust the target into approving one. Newer variants use **AiTM (adversary-in-the-middle) phishing kits** that steal session tokens — stealing the *session* sidesteps MFA entirely, because MFA already happened.
4. **SIM swaps and OTP interception** where accounts rely on SMS.
5. **Fleet access, then the vSphere console.** Once inside, the crew moves to identity infrastructure and virtualisation management — controlling the console means controlling every guest and the backups behind it. Ransomware (DragonForce affiliate tooling) follows, with data theft and extortion.
6. **Extortion tuned for retail.** Timing over peak trading periods maximises pressure; the data-theft claim doubles the leverage.

## The defences that actually stop this

Every control below attacks a specific step — map them and notice none is exotic:

- **Help-desk verification that cannot be social-engineered:** a hard rule that password/MFA resets require a **video call with an established employee, an in-person visit, or a verified manager callback on a known channel** — never "personal details", which are researched or stolen. Written scripts, audited quarterly.
- **Phishing-resistant MFA (FIDO2/passkeys).** Token binding defeats AiTM session theft and push bombing in one move. Organisations that had already moved help-desk and admin accounts to hardware-bound passkeys report exactly the drop in reset-based intrusions you would expect.
- **Session hardening:** short session lifetimes for privileged roles, device compliance conditions, reauth on sensitive actions, and revocation tooling the help desk can trigger.
- **Reset monitoring:** alert on every privileged reset/MFA re-enrolment, with an out-of-band confirmation to the account owner ("was this you?") through a *different* channel.
- **Agnostic service desks.** Assume the caller knows employee numbers; make identity proof *procedural*, not informational.
- **Virtualisation and backup isolation** (the clean-room rule's cousin): management consoles behind separate identity and MFA, backups isolated from the domain.

## The investigator's angle

When this playbook lands, the forensic story is told in **identity logs**: sign-in logs (novel IP/ASN, impossible-travel patterns), help-desk ticket records with call recordings, IdP audit logs for enrolment events, and the session-token issuance trail. The chain-of-custody discipline from the [custody builder](/tools/custody) applies to call recordings and ticket exports as much as to disks. The timeline you build from the IdP usually shows the exact minute the help desk approved the intruder — evidence that reshapes the after-action conversation from "patch faster" to "process change now".

## Practise it

- [Crisis Command: *Sixty hours*](/sim) — the initial access in the scenario is a help-desk reset.
- [The convincing caller tabletop](/tools/tabletop) — rehearse the reset call before it happens.
- [Readiness check](/tools/readiness) — item "you can rebuild sign-in without production" is the identity-resilience question.

## Sources

- ReliaQuest, *Scattered Spider service-desk attacks* threat report (2025); The Hacker News, *Scattered Spider: Understanding Help Desk Scams* (June 2025).
- Press and analyses of the M&S/Co-op attacks (April–May 2025): ~£300M M&S impact (supplychaindigital, BBC reporting); Infosecurity Magazine on the retailer playbook.
- SpecOps and CyberLeaf analyses of Scattered Spider TTP evolution (AiTM kits, MFA fatigue, SIM swaps) — Jan–Jul 2025.
- MGM/Caesars 2023 incidents as the playbook's origin story (Wynn 2024 reporting).
