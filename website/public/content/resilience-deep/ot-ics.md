# Deep dive — OT, ICS and the resilience of physical process

Operational technology — industrial control systems, SCADA, PLCs, building management, and the safety systems that keep them honest — is where resilience stops being an IT metric and becomes a *physics* problem. The attacks that shape this field are not after your data; they are after the pressure in a pipeline, the chlorine dosing in a water plant, the torque of a turbine. This deep dive is the field guide to why OT breaks the IT playbook, and what actually works instead.

## IT and OT have different physics

IT resilience optimises data: RTO/RPO, failover, eventual consistency. OT optimises **safety and availability of process**, and the ranking of goals inverts:

- **Availability beats confidentiality, and safety beats both.** A plant may tolerate broken reporting for a week; it cannot tolerate a safety-instrumented system that fails to trip.
- **You cannot patch a running refinery.** Windows servers get monthly reboots; a blast-furnace control loop runs for years between interventions. Lifecycles are measured in decades — decades-old protocols (Modbus, DNP3) with no authentication are still the native language of the plant.
- **Stoppages are graded in physics, not dollars alone.** Colonially: shutting the pipeline was the *safe* choice; the cost was still ~45% of US East Coast fuel supply disrupted for days.
- **Off-nominal is the hazard.** An untested "recovery" change to a live process can be the incident. The Purdue model's levels 0–2 (sensors, controllers, process) do not forgive experimentation.

## The incident record that wrote the rules

- **Maroochy, Australia (2000).** A disgruntled contractor with radio equipment and stolen software issued false sewage-pump commands for months, spilling hundreds of thousands of litres. The first landmark case of deliberate ICS sabotage — insider knowledge as the attack surface.
- **Stuxnet (disclosed 2010).** Malware that spun uranium-enrichment centrifuges to destruction while reporting nominal readings to operators — proof that **a compromised sensor is worse than a broken one**, and that air-gapped networks are crossable.
- **Ukraine, 23 December 2015.** BlackEnergy spear-phishing → credentials → KillDisk + manual breaker operations left ~225,000 customers dark for hours. 2016's **Industroyer/CrashOverride** went further: automated, protocol-native switching of circuit breakers. 2022's **Industroyer2** and the attempted **PPT/Incontroller** wave showed the capability returning with the war.
- **TRITON/TRISIS (2017).** Attackers targeted a Schneider **Triconex safety-instrumented system** at a Saudi petrochemical plant — aiming not to disrupt production but to *remove the system designed to prevent an explosion*. Mandiant's investigation of the incident effectively created the discipline of SIS-focused defence.
- **Oldsmar, Florida water utility (February 2021).** Remote-access software, shared passwords, and a brief change to sodium-hydroxide dosing (caught by an operator, publicly reported, and later argued by analysts to be plausibly operator mis-reporting rather than a live intrusion) — disputed details aside, it remains the canonical teaching case for **remote access design and change validation on OT**.
- **Colonial Pipeline (May 2021).** DarkSide ransomware hit the **IT** side; Colonial shut the **OT** side for six days as a safety precaution — 5,500 miles of pipeline dark, East Coast fuel emergency, ~75 BTC (~$4.4M) ransom paid, most later recovered by the DOJ. The core OT lesson: **your cyber plan must be able to say "run or stop" safely, because a compromised IT estate can force an OT shutdown even without any OT compromise.**

## What actually works

1. **Segment like the Purdue model intends.** Levels 3.5/3/2.5 demilitarised zones, no flat networks between enterprise and process, data diodes or unidirectional gateways where the flow only ever leaves the plant. The IEC 62443 series is the standard language for zones-and-conduits here.
2. **Control remote access like it is the front door — it is.** Brokered, recorded, MFA-gated, per-vendor accounts, no shared passwords, no always-on tunnels. Most of the incidents above began or pivoted through legitimate remote access.
3. **Map the process, not just the network.** OT asset inventories fail when they list boxes instead of loops. Know which PLC programs and instrument loops make up each safety function, and which vendor laptop can reprogram them.
4. **Recovery for OT is configuration, not backups.** Golden images, versioned PLC/HMI/DCS configurations, offline copies of engineering workstations, **cold-standby controllers** and firmware on the shelf, and a tested sequence for re-downloading programs to devices that cannot simply be "restored from backup" while the process runs.
5. **Test the trip, then test the recover.** Safety functions are proof-tested on schedule; resilience should follow the same discipline: offline validation of recovery procedures, tabletop the "IT is ransomwared — does the plant keep running?" decision before the board asks it live.
6. **Assume the operator's view can lie.** Stuxnet's lesson is governance: independent verification of critical readings, alarm integrity, and an engineering culture where "the number looks right but the tank is wrong" gets escalated.

## The regulation catch-up

NIS2 pulls energy, transport, water, health and digital-infrastructure operators into explicit risk-management and incident-reporting duties with management accountability. The EU's sector rules (and DORA for financial market infrastructure) push the same direction: **incident reporting in hours, risk assessments owned by the board, and evidence that recovery plans exist for the process, not just the data centre**. The [regulation-wave deep dive](regulation-wave) maps how these overlap.

## Practise it

- Add your OT estate to the [dependency mapper](/tools/dependencies) — Tier-1 the *process*, not just the servers, and find the single engineering workstation that can reprogram every controller.
- Walk the *National grid failure* scenario in the [tabletop simulator](/tools/tabletop), then the [Crisis Command sims](/sim) with the question "what makes it safe to stop?" in mind.
- Run the [BIA tool](/tools/bia-tool) for a process function: MAO is measured in *avoided physical harm*, not lost revenue.

## Sources

- ESET, *Industroyer: A new threat for industrial control systems* (2016); ESET, *Industroyer2* (2022); Mandiant, *TRITON actor targeting safety controllers* (2017).
- CISA advisories: #StopRansomware Colonial Pipeline (2021), TRITON, Industroyer2/Incontroller (AA22-103A); CISA & FBI advisories on ICS remote access.
- Wikipedia and contemporaneous reporting: Ukraine 2015 BlackEnergy outage (~225,000 customers), Maroochy Shire case (Slay & Miller, *Lessons Learned from the Maroochy Incident*).
- NCSC/CPNI OT security guidance and the IEC 62443 series; NIST SP 800-82 Rev. 3, *Guide to OT Security*.
- Dragos, *ICS/OT Cybersecurity Year in Review* (2021–2025 editions) — threat-group activity against industrial targets.
