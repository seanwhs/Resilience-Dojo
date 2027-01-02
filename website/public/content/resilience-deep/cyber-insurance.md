# Deep dive — Cyber insurance and the war-exclusion problem

Insurance is the least-practised control in most resilience programmes — bought annually, read never. Then a systemic event happens, a lawyer points at a war clause, and a decade of premiums turns out not to have bought the cover the board assumed. This deep dive follows the money: what cyber policies actually pay, the court fights that redrew the exclusions, and how underwriting has responded to the CrowdStrike-class, war-adjacent systemic risk.

## The policy is a product, not a promise

A cyber policy is a stack of smaller covers — incident response, forensics, notification, business interruption, extortion, liability, system failure — each with its own sub-limit, waiting period and definitions. The gaps matter more than the headline limit:

- **Non-damage BI.** Business interruption from a *system failure* at your own or a dependent supplier's systems is often carved out of property policies and needs the cyber policy's "contingent/non-damage BI" wording to include **named** and/or **any** dependent suppliers. Read which.
- **Waiting periods.** Contingent BI commonly carries an 8–12 hour deductible in *hours of downtime*, not money — which quietly decides which incidents are worth claiming.
- **Ransomware conditions.** Extortion cover usually requires pre-approval of payments, sanctions screening, and cooperation clauses. Deciding to pay outside the process can void the very reimbursement you assumed.
- **Systemic/widespread-event exclusions.** Post-2021, most policies exclude or sub-limit losses from a "widespread event" affecting many insureds — the exact shape of a hyperscaler or security-vendor outage.

## The court fights that rewrote the map

**Merck v ACE American (NotPetya, 2017 → settled January 2024).** NotPetya encrypted ~40,000 Merck machines, and Merck claimed over **$1.4 billion** under its all-risk property policy. Insurers invoked a "hostile or warlike action" exclusion. New Jersey's trial and appellate courts ruled the exclusion did not apply — war exclusions in property policies were drafted for kinetic war, and NotPetya's attribution to Russian military actors did not make it "war". The New Jersey Supreme Court agreed to hear the insurers' appeal; the parties **settled in January 2024** on undisclosed terms shortly before argument. The legal lesson survived the settlement: ambiguous war clauses get read against the drafter, but *insurers have since redrafted the clauses*.

**Mondelez v Zurich (NotPetya → settled 2022).** A $100M+ claim under a policy whose war exclusion contained wording ("in a state of war") arguably not met by NotPetya. Settled before the courts could build the precedent everyone wanted.

**Lloyd's state-backed exclusion mandate (2023).** Rather than leave it to litigation, Lloyd's market bulletin Y5381 (August 2022, effective March 2023) required member syndicates to exclude **state-orchestrated cyberattacks** from standalone cyber policies — losses must be excluded where the attack is backed by a state actor with devastating impact, while ordinary cybercrime remains covered. The industry replaced uncertainty with explicit exclusion.

## The CrowdStrike stress test

The July 2024 outage was the first systemic event where insured-loss arithmetic ran live at scale: Parametrix put Fortune 500 direct losses at **$5.4 billion** against **$540M–$1.08B** insured — 10–20% recovery. Why so low? Most losses were *non-damage business interruption* with no attacker at all: no "malicious act", so cyber policies' system-failure covers were thin or excluded; property policies needed physical damage; contingent BI depended on whether the *insured* had cover for a dependent supplier outage — and CrowdStrike was rarely a named dependent supplier of anyone's policy. Guy Carpenter's $300M–$1B insured range matched. The event established that **the market's assumption of cyber insurance as catastrophic-loss backstop was wrong by an order of magnitude** for vendor-outage scenarios.

## What underwriters now ask (and what it means for you)

Modern cyber underwriting is an evidence exercise. Expect questionnaires on: MFA coverage (privileged and remote access first), EDR deployment, immutable/offline backups **with tested restores**, patching SLAs for internet-facing systems, segmentation, logging retention, IR plan and exercise cadence, and third-party/dependency management. Two consequences:

1. **The controls are the premium.** A funded restore-assurance programme is not just resilience — it is the difference between an insurable risk and an declined renewal. Your [restore assurance](restore-reality) work is underwriting evidence.
2. **War/systemic exclusions moved the risk back to you.** For state-orchestrated and systemic-vendor scenarios, the policy answer is now often "no" — which is why parametric alternatives, captive insurance and simply *engineering for fast recovery* have re-entered board conversations.

## Reading your policy like a resilience practitioner

- Extract the **definitions** of "malicious attack", "system failure", "war", and "widespread event" — your IR plan's ransom decision tree must sit inside them.
- List every **sub-limit and waiting period** against your own incident economics: can contingent BI actually pay for a supplier outage longer than 12 hours?
- Rehearse the **claims process** in a tabletop: who calls the broker in the first hour, what the policy says about approved forensics panels, and how payment pre-approval works under time pressure.
- Test whether your **dependent-supplier list** (the [dependency mapper](/tools/dependencies) output) matches the policy's named-supplier list. Mismatches are silent gaps.

## Practise it

- Tabletop *Ransomware at 2 AM* in the [tabletop simulator](/tools/tabletop) and add "call the broker" to the first hour.
- Run the [risk quantifier](/tools/risk) with the *uninsured* residual ALE — the honest number for war-excluded and systemic scenarios.
- Score your organisation in the [readiness check](/tools/readiness) and keep the evidence pack underwriting-ready.

## Sources

- Merck & Co. v. ACE American Insurance Co. — New Jersey appellate opinion (A-1879-21/A-1882-21, njcourts.gov); settlement coverage: Pro Policyholder / McGuireWoods analyses (January 2024, $1.4B dispute).
- Mondelez v Zurich reporting — Reuters (2022 settlement).
- Lloyd's, *Market Bulletin Y5381: State-backed cyber-attack exclusion* (August 2022, effective March 2023).
- Parametrix, *CrowdStrike's Impact on the Fortune 500* (2024); Reuters and Fortune coverage of insured vs uninsured loss; Guy Carpenter estimate.
- Marsh McLennan/Gallagher cyber-market reporting on underwriting evidence requirements and systemic exclusions (2023–2025).
