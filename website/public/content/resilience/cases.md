# Case studies

Five events that shaped modern practice. Summaries are brief by design — read the primary reports before relying on details, and use each "ask yourself" as a workshop question.

## NotPetya at Maersk (2017)

Destructive malware spread through the corporate network in hours, encrypting 45,000 PCs and 4,000 servers. Recovery leaned on a **single surviving domain controller in Ghana** that had been offline during the wave — identity was rebuilt from it. Operations moved to WhatsApp, Outlook Web on personal laptops, and manual processes for weeks; losses ran into hundreds of millions.

**Ask yourself:** Is identity recoverable offline? NotPetya deleted domain controllers faster than IT could react — the survivor was luck, not design. Also: can the business *serve customers* while the corporate estate is dark? Maersk kept ships sailing with manual booking because terminals were segmented — segmentation is a continuity control, not just a security one.

## GitLab (2017)

A support engineer, under pressure and multitiered fatigue, ran a database wipe against the wrong host during a suspected outage — and the replication and six backup mechanisms failed in sequence, some for weeks. GitLab recovered by publishing a live stream of the restore and reconstructing from a 6-hour-old snapshot plus user-submitted data.

**Ask yourself:** When did a restore last *succeed*? Every mechanism had silently failed. Also: what does "no unverified restores" cost you compared to this?

## OVHcloud fire (2021)

A data-centre fire in Strasbourg destroyed servers and — for some customers — the backups held **in the same building group**. Backups are not offsite if they share a fire zone; the same is true of cloud regions and availability zones for the events that matter to you.

**Ask yourself:** Are backups far enough away — and is "far enough" measured in blast radius, not kilometres?

## CrowdStrike (2024)

A faulty content update crashed millions of Windows endpoints worldwide. There was no data loss; the disruption was **operational**: machines needed manual remediation, technician by technician, while airlines, hospitals and banks halted. A third-party trust channel became a global availability event.

**Ask yourself:** Who can change your fleet without staging? Is there a kill switch, a canary ring, and a manual-recovery plan whose arithmetic (machines ÷ technicians × hours) has been checked against a real weekday?

## AWS us-east-1 (2025)

A DNS automation fault in the region that underpins much of the internet cascaded into dependent services — including ones built on other regions whose control-plane operations quietly depended on us-east-1. The outage was a reminder that the recovery tools live somewhere too.

**Ask yourself:** What secretly needs one region — including the control plane you would use to recover? What do your vendors depend on that they did not put in the sales deck?

<div class="deep">

## Change Healthcare (2024)

Attackers used stolen credentials on a remote access portal without multi-factor authentication, then deployed ransomware. Claims and pharmacy processing across much of US healthcare stalled for weeks, and paying a ransom did not end the exposure.

**Drill:** name the one supplier whose outage would stop your cash flow. What do you do on day 10?

## Iberian blackout (2025)

On 28 April, Spain and Portugal lost power almost entirely after a cascade linked to voltage control. Mobile networks, payments and transport degraded with it.

**Drill:** which of your workarounds still work with no mains power, mobile data or card payments?

## Marks & Spencer (2025)

Social engineering through a third party led to ransomware. Online clothing orders stopped for about seven weeks.

**Drill:** how does your help desk verify a caller before resetting a privileged account?

## Cloudflare (2025)

On 18 November, a database permissions change made an automatically generated configuration file grow past a size limit, and core traffic failed worldwide. It first looked like an attack.

**Drill:** can you roll back generated configuration as quickly as code?

### Deeper: the pattern behind the patterns

Every case above is a failure of a *backup for the backup*: identity with no offline root, restores never verified, distance measured wrong, content channels treated as safe, recovery tools sharing a fate with what they recover. The extractable rule: **for each critical capability, name the thing that would survive the same event that kills the primary.** If the answer is "nothing survived, we got lucky", you have a finding, not a story.

Use these cases in workshops as decision drills: pause the narrative at the first line of each and ask the room what they would do next — then compare with the report. Decision-making under incomplete information is the skill; the cases are the simulator.

</div>

## Kata

1. For your own estate, answer each "ask yourself" question with evidence, not reassurance.
2. Pick one case and run it as a 45-minute workshop with the pause-and-decide method above.
3. Add one finding from this unit to the readiness check follow-ups and assign an owner.
