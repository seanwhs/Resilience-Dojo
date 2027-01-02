# Field card — Ransomware: the first hour

> Print this. Laminate it. The first hour decides the next six days.

## Immediately (minute 0–15)

1. **Declare** a major incident; open the bridge; start the decision log. Hesitation is the only free variable.
2. **Isolate, don't power off.** Disconnect affected hosts from the network (EDR isolate, switch port, VLAN) — keep them running so memory and logs survive.
3. **Protect the backups.** Freeze all backup jobs; take the immutable/offline copies out of the blast radius; lock the backup console.
4. **Call the cavalry per the contact card:** IR retainer, insurer (before anything payment-related), counsel, management duty officer.

## Assess (minute 15–60)

5. **Bound the blast radius:** which sites, which shares, which hypervisors? One estate or many?
6. **Capture evidence while it lives:** EDR telemetry export, memory captures of live hosts, hypervisor snapshots — **before** any restore touches disk.
7. **Find the patient zero window:** last known-good sign-in on the first host; edge-device logs; help-desk reset requests. Assume days-to-weeks dwell.
8. **Check the kill switches:** `vssadmin delete shadows`, backup-agent stops, safe-mode reboots — if you see these, assume recovery destruction started.

## Do not

- Do not pay, reply to, or "test" the attacker without counsel + insurer.
- Do not restore into the production network — clean room first, scan everything.
- Do not let a vendor "rebuild" anything until evidence is preserved.
- Do not speculate to staff, customers or media — one holding statement, one owner.

## Clocks to watch

- GDPR 72h from awareness · NIS2 24h early warning · DORA staged reporting · SEC 8-K 4 business days (material). Run the [deadline planner](/tools/deadlines).

**Definition of done for hour one:** declared, isolated, backups frozen, evidence captured, calls made, clocks assessed, decision log live.
