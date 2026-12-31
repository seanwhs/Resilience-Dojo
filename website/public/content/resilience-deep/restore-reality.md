# Deep dive — The restore gap

There are two kinds of backup programmes: those that restore, and those that believe. The 2025-26 survey data is unambiguous about which is more common.

## The numbers behind the gap

- **Only 41% of surveyed US organisations could fully recover all their data from backups** — down sharply from 73% a year earlier (Apricorn research, 2025-26 reporting). 54% could recover only some data.
- In the same research, **60% failed to fully restore data when they needed to** — roughly triple the previous year's failure share.
- **Testing cadence remains thin**: only ~15% of organisations test backups daily, ~25% weekly, ~24% monthly (Unitrends *State of Backup and Recovery Report 2025*). A large share test rarely or never — and a backup that has never been restored is a hypothesis.
- Meanwhile ransomware economics shifted: more victims refuse to pay (record-low payment rates per Chainalysis), which only works if **restore actually happens**.

## Why full restores fail

The failure modes repeat across post-mortems with boring regularity:

1. **Untested completeness.** The backup job covers databases; the applications live in code repositories, configuration, identity and certificates nobody included.
2. **Credential dead-ends.** The restore completes, but nobody can sign in — the SSO/domain that issued the backup platform's credentials died with production. This is why the [3-2-1-1-0 audit](/tools/backup) treats credential isolation as a top-weight check.
3. **Sequence ignorance.** Restore in the wrong order (apps before identity, databases before networks) and the result is a working-looking mess that corrupts data on first write. The dependency order matters as much as the data.
4. **Time blindness.** "Restore worked in the test" — the test was a single file, last spring, on a lab box, with nobody timing it against the RTO. Full-estate restore under incident pressure runs at a fraction of lab speed.
5. **Encryption drift.** The backup is fine; the keys are gone, or the encryption was tied to infrastructure that no longer exists.

## The restore assurance programme

The fix is a standing programme, not a resolution:

1. **Define restore tiers.** Use the same tiers as your BIA: Tier-0/1 services get full-estate timed restores; lower tiers get component restores.
2. **Schedule timed, application-verified restores.** Not "backup verified" — *restore* verified, with the application actually serving data, users actually signing in, and the achieved time recorded against the RTO. Quarterly for Tier-1 is the honest minimum.
3. **Rehearse the identity boot problem.** Can you rebuild sign-in without production? This single question decides most real recoveries.
4. **Reconcile coverage quarterly.** New SaaS, new repos, new certs — coverage drifts the moment the estate changes; the review catches it.
5. **Report honestly.** A restore programme that reports "restore success rate, achieved time vs RTO, coverage delta" is one a board can fund — and one an auditor (or a DORA/NIS2/CPS 230 supervisor) can trust.

## The arithmetic that funds it

If a full restore takes 12 hours against an 8-hour RTO, the gap is not a technicality: it is four hours of breach, per incident, with whatever the business loses per hour. Compare that cost with the cost of the quarterly timed restore and the case writes itself — the [recovery strategy selector](/tools/strategy) and [DR cost ladder](/tools/cost) do exactly this arithmetic.

## Practise it

- [3-2-1-1-0 backup audit](/tools/backup) — find your gaps in ten minutes.
- [Crisis Command: *Sixty hours*](/sim) and [*The restore fails* tabletop](/tools/tabletop) — feel the restore gap under pressure.
- [Recovery timeline](/tools/timeline) — put RTO, WRT and MTPD on one slide and test the buffer rule.

## Sources

- Apricorn 2025-26 research: 41% full-recovery rate (down from 73%), 54% partial-only, 60% failed to fully restore — continuityinsights.com, drj.com, f4n6.co.uk coverage.
- Unitrends, *State of Backup and Recovery Report 2025*: 15% daily / 25% weekly / 24% monthly backup testing.
- Chainalysis 2025/2026 Crypto Crime Reports: payment rate at record low as attacks rise.
