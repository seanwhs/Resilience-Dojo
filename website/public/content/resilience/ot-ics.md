# OT, ICS & physical process

Not every critical service lives in a browser tab. Power, water, fuel, trains, lifts, clean rooms and cold chains run on **operational technology** — industrial control systems (ICS), SCADA, PLCs and the safety systems that watch over them. This unit is your bridge from IT continuity into the world where availability is measured in amps and pressures, where you cannot patch a running plant, and where the first question of any incident is not "how fast can we restore?" but "**is it safe to keep running?**"

## IT and OT speak different first languages

Everything you have learned about BIA, RTO/RPO and recovery patterns transfers — but the values invert:

| Question | IT answer | OT answer |
| --- | --- | --- |
| Top priority | Confidentiality → integrity → availability | **Safety → availability → integrity → confidentiality** |
| Patch cadence | Monthly | Years — downtime is the hazard |
| Failure cost | Revenue, reputation | Physical harm, environment, asset destruction |
| Recovery unit | Files and VMs | **Process states** — valves, setpoints, batch recipes |
| Change control | Review + deploy | Engineered change with safety re-validation |

Two structural reasons: OT systems run **decades** between replacements and speak legacy protocols (Modbus, DNP3, OPC) that were designed with no authentication at all; and the process itself does not pause while you experiment — an untested command to a live controller is not a test, it is an incident.

## The Purdue model: the map that keeps you honest

The reference architecture for OT segmentation stacks the estate into levels: **Level 0–1** sensors and controllers, **Level 2** local supervision (HMIs), **Level 3** site operations, **Level 3.5** the demilitarised zone, **Level 4–5** the enterprise network. The security discipline — and the resilience discipline — is that data crosses levels through controlled **conduits**, never flat network paths. When someone tells you "the plant network is air-gapped", the useful question is: *then how does the historian get its data?* That conduit is always the design problem. [IEC 62443](/glossary) is the standards language for zones and conduits; NIST SP 800-82 Rev. 3 is the practical guide.

## Cases that wrote the playbook

- **Maroochy (2000):** a contractor with stolen software issued false sewage commands for months. Insider knowledge is the attack surface.
- **Stuxnet (2010):** sabotaged centrifuges *while reporting nominal values* — assume the operator's dashboard can lie.
- **Ukraine 2015/2016:** spear-phishing then manual, then **automated** breaker operations left ~225,000 customers dark — grid operations are attacker-scriptable.
- **TRITON (2017):** targeted a petrochemical **safety-instrumented system** itself — attackers aim to remove the thing that prevents the explosion.
- **Oldsmar (2021):** remote access + weak controls at a water utility; disputed details, canonical teaching case for remote-access design.
- **Colonial Pipeline (2021):** ransomware on the **IT** side forced a six-day **OT** shutdown as a safety precaution. Your cyber plan must be able to answer "does the plant keep running while corporate is dark?" — the answer must be engineered, not improvised.

The full [OT deep dive](resilience-deep/ot-ics) walks each incident and its artifact trail.

## The OT BIA: tiering the process, not the server

Run your [BIA](/learn/resilience/bia) differently here:

1. **Tier the safety functions first.** Which loops, if lost or mis-commanded, can hurt people? These are above Tier-1; their *integrity* outranks everything, and their recovery path is an engineering decision with the process owner, not an IT decision.
2. **Map the minimum safe run state.** Not "restore the ERP" but "keep the inflow below X, maintain pressure Y, log everything to paper". The MAO for a process is a physical envelope, not a revenue number.
3. **Inventory by loop, not by box.** Which controllers, HMIs, engineering workstations and vendor laptops make up each function? The single most valuable OT artifact is the **versioned controller configuration**.
4. **Find the shared choke points.** One engineering workstation that can reprogram every PLC; one brokered remote-access account every vendor uses; one flat link between plant and enterprise. Run the [dependency mapper](/tools/dependencies) with the process as Tier-1.

## Recovery for OT: configurations, spares and sequences

Backups in the IT sense solve half the problem. The OT recovery kit is:

- **Golden images and versioned configurations** for PLCs, HMIs, DCS and safety controllers — stored offline, with an engineering-change history, restorable *without* internet access.
- **Cold spares:** spare controllers, I/O cards and firmware on the shelf — lead time is the RTO killer in industrial worlds.
- **A rehearsed re-commissioning sequence:** which devices come back in which order, what must be validated before each step, and who has the authority to say "the process is safe to resume". That authority is a named role in your crisis plan.
- **Paper fallbacks:** log sheets, manual operating modes, and printed emergency procedures — the plant equivalent of out-of-band comms.

## Regulation reaches the plant too

NIS2 names energy, transport, water, health and digital infrastructure as essential entities with risk-management and reporting duties — management personally accountable. DORA does the same for financial market infrastructures. The evidence supervisors want is the same discipline as IT: risk assessment, incident reporting within hours, **tested recovery plans** — and "tested" means the process, not just the data centre. See the [regulation deep dive](resilience-deep/regulation-wave) for the full map.

## Practise

- Sketch your (or an imaginary) plant in the [dependency mapper](/tools/dependencies): process functions as Tier-1, the engineering workstation as a single point of failure.
- Run *National grid failure* and *Flood hits the office* in the [tabletop simulator](/tools/tabletop) with an OT lens: who decides "safe to stop"?
- Read the [OT deep dive](resilience-deep/ot-ics), then score your site in the [readiness check](/tools/readiness).
