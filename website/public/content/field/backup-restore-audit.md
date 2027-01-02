# Field card — Backup & restore assurance audit

> Backups you have never restored are hopes, not backups. Run this quarterly; it is the checklist version of the 3-2-1-1-0 audit.

## The 3-2-1-1-0 in five questions

1. **3 copies?** Production + 2 backups, at least one in a different failure domain (region, site, provider).
2. **2 media?** Disk + object storage/tape — not two folders on the same array.
3. **1 copy offline/immutable?** Object-lock, immutability window, or tape out of the reach of stolen admin credentials. Can a domain-compromised attacker delete it? Then it isn't it.
4. **1 copy tested?** Not "backups ran green" — **a restore actually completed and the app opened**.
5. **0 errors?** Backup job error logs reviewed and dispositioned, not auto-archived.

## The restore assurance drill (quarterly)

- Pick one Tier-1 system **at random** (random finds the untested ones).
- Restore to a clean room from the **oldest** protected copy — the young copy always works; the 6-month-old archive is where the truth lives.
- Verify with the app owner: does the data reconcile, do users log in, does the report balance?
- Time it. Compare to RTO. Write the delta down where the board can see it.
- Also restore one **file-level** request from a normal user ticket — the everyday path matters more than the disaster path.

## The gaps that predict a bad day

- Backup console shares the domain/identity that ransomware steals first.
- Immutable copy's immutability window < ransomware dwell time.
- The person who can restore is the person who can delete (no separation).
- Restore documentation lives in the wiki… on the system you are restoring.
- Dependencies on the restored system (secrets, service accounts, integrations) are not in the backup at all.

**Output of every drill:** one measured restore time, one list of broken dependencies, one plan change. Three data points a year beats a dashboard of green ticks.
