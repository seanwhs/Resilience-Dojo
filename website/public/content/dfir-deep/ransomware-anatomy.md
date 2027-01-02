# Deep dive — Anatomy of a ransomware intrusion, told by its artifacts

Every ransomware incident leaves the same shape in the evidence — a story that starts days or weeks before encryption and is legible if you know where to look. This deep dive walks a modern double-extortion intrusion end to end and names, at every stage, the artifacts that prove it happened. Read it alongside the [Scattered Spider help-desk deep dive](scattered-spider) (initial access by voice) and the [resilience school's ransomware unit](/learn/resilience/cyber) (the business side).

## Stage 0 — Initial access, and why the first artifact is often an email

The 2024–2025 CISA advisories describe a stable set of entry paths: **phishing** (credential harvest or malicious attachment), **exploitation of internet-facing edge devices** — VPN and gateway CVEs from Fortinet, Ivanti, Citrix and SonicWall are perennial advisories — and **valid-account abuse**, bought from initial-access brokers or phished from a help desk.

Artifacts that prove it:

- **Phishing path:** message-trace logs, the email itself (headers, attachment), Outlook OST/PST data, browser history showing the credential-harvest site, then a **successful sign-in** from an unfamiliar ASN — Azure/Entra ID sign-in logs, or Windows Event IDs **4624 type 10 (RDP)** / **4625** failures that turned into successes.
- **Edge-exploit path:** the device's own access logs (often the only witness), then host artifacts on the first internal hop: **Web Server logs, W3C/IIS logs**, and the process that spawned from the web service — see [Windows artifacts](/learn/dfir/ch04) for the process-creation trail (Sysmon EID 1, Security 4688, Prefetch, AmCache).

## Stage 1 — Foothold and discovery: the quiet week

Modern operators are **hands-on-keyboard** and patient: CISA's ALPHV advisory documents dwell times from days to weeks before deployment. The quiet week is full of evidence:

- **Execution:** Prefetch and AmCache show `adfind.exe`, `nltest.exe`, `net.exe`, `qwinsta.exe`, `curl.exe`, `7z.exe` — the standard recon toolkit. LOLBins rule this stage; see the [LOLBin glossary entry](/glossary).
- **Persistence:** Run keys, services, scheduled tasks (Registry, `$MFT` clusters, event logs 7045/4698), and increasingly ** legitimate remote-management tools** — AnyDesk, RMM suites, even TeamViewer — installed to blend in.
- **Credential access:** LSASS access events (Sysmon 10), dumped `ntds.dit` on domain controllers, DPAPI blobs, and service-account abuse. This stage is why [memory forensics](memory-forensics) earns its keep — many of these touches never reach disk in a retrievable way.

## Stage 2 — Lateral movement: the log chorus

Movement to the domain controller and then to hypervisors/backups follows a choreography the Windows event log records faithfully:

- **4624/4635 type 3 (network) and type 10 (interactive/RDP)** — the pattern of accounts appearing where they never worked before.
- **4648 explicit-credential logons** — a signature of `runas` and stolen-service-account pivoting.
- **4672 special privileges** for newly-touched admin accounts; **4688** process lines with `psexec.exe`, `wmic.exe`, `wscript.exe`.
- **Share enumeration and staging:** 5140/5145 share-access events, then large archive files appearing on file servers — `.7z`, `.zip`, `.rar` with sequential names.

Map every stage to [MITRE ATT&CK](/learn/dfir/ch09): T1078 valid accounts, T1021 remote services, T1003 OS credential dumping, T1567.002 exfiltration to cloud storage. The ATT&CK mapping is not decoration — it is how you brief leadership, how [IOC validator](/tools/ioc) watchlists get built, and how you scope the compromise.

## Stage 3 — Exfiltration: the quiet upload before the loud encryption

Double extortion means the data leaves **before** encryption, because its value evaporates once you know. CISA advisories name the usual suspects: **rclone**, `curl`, `cobalt strike` beacon bandwidth, and direct uploads to MEGA/Google/cloud drives. Evidence: firewall/proxy logs showing multi-GB transfers to novel ASNs (the [network forensics](/learn/dfir/ch08) toolkit), Sysmon 3 network events, DNS for newly-registered storage domains, and — on the endpoint — the staging archives themselves in unallocated space even if deleted.

## Stage 4 — The kill switch: inhibit recovery first

Encryption is preceded by **recovery destruction**, and the commands are highly visible if telemetry survives:

- `vssadmin delete shadows /all` — Volume Shadow Copy deletion (T1490). [USN Journal](/glossary) and Sysmon 1 record it even if attackers clear Security logs.
- `wbadmin delete catalog`, `bcdedit /set recoveryenabled no`, `wmic shadowcopy delete`.
- Backup-agent service stops (Sysmon 13 registry, 7036 service events) — the [3-2-1-1-0 audit](/tools/backup) exists because attackers target exactly these copies.
- Safe-mode reboots and driver uninstalls for AV evasion.

If your EDR logged none of this, ask why — and log that answer as a finding.

## Stage 5 — Encryption: the bulk event that hides the timeline

Encryption touches tens of thousands of files in minutes, and the filesystem keeps the receipt: **$MFT bulk rename bursts** (extension changes, often `.lockbit`/`.alphv`/random), creation-time rewrites that make **[timestomping](/glossary)** visible as $STANDARD_INFORMATION vs $FILE_NAME mismatches (timestomping is [anti-forensics](/learn/dfir/ch05) 101), ransom notes dropped in every directory, and wallpaper/lockscreen changes. Super-timeline the window with [plaso](/glossary): the encryption burst brackets everything, and everything *before* it is the real investigation.

## Stage 6 — Response, and the artifacts of the response itself

Containment has evidence too: EDR isolation events, firewall drops, disabled accounts, session revocations. For the investigation, preserve first ([order of volatility](/glossary), [chain of custody](/tools/custody)): memory captures of anything still live, hypervisor snapshots rather than powered-off disks, and the **forensic image before any restore**, because the restore team will happily overwrite your evidence with a good day's data.

Two cases from the recent record sharpen the stakes: the **LockBit takedown (Operation Cronos, February 2024)** proved ransomware platforms are infrastructure you can seize — and that affiliates simply rebrand (ALPHV→BlackCat→RansomHub churn). The **2025 retail wave (M&S, Co-op)** proved voice-based initial access defeats every control aimed at attachments. The artifact trail is constant; the entry door keeps moving.

## Practise it

- Walk *Ransomware at 2 AM* and *The restore fails* in the [tabletop simulator](/tools/tabletop), then [Crisis Command *Sixty hours*](/sim).
- Build the watchlist this article implies in the [IOC validator](/tools/ioc); log the response in the [chain-of-custody builder](/tools/custody).
- Timeline exercise: in the [DFIR Lab](/lab), parse the auth log, super-timeline the events, and find the quiet week.

## Sources

- CISA #StopRansomware advisories: ALPHV/BlackCat (AA24-059A), LockBit 2.0 (AA23-165A), Royal, Akira; CISA/FBI joint Cybersecurity Advisories on edge-device exploitation (2023–2025).
- CISA & partners, *#StopRansomware Guide* (2023) — recovery-destruction TTPs and hardening.
- Mandiant/Google Threat Intelligence reporting on hands-on-keyboard dwell times; ANSSI, *Ransomware attack incidents* panorama (2024).
- NCA/Europol, *Operation Cronos* (LockBit disruption, February 2024).
- MITRE ATT&CK T1486, T1490, T1567.002, T1070.006 technique pages.
- Retail wave 2025 reporting (M&S/Co-op) — see [Scattered Spider deep dive](scattered-spider) for the sourced list.
