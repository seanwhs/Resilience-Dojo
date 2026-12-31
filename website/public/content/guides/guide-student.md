# Student Guide — DFIR Academy: The Complete Practitioner's Course

*Draft Edition note: this guide accompanies the Draft Edition of the course text, so wording and page numbers may shift between drafts — treat module and chapter titles as your anchors and check the course portal for the latest revision before each study session.*

Welcome to the course. Over the next six weeks and twelve modules you will move from curious newcomer to practitioner: someone who can acquire evidence soundly, read a suspect system like a diary, follow an intrusion across memory and networks, and write findings that survive scrutiny. Nothing here assumes prior forensics experience — if you can install software, use a command line without fear, and stay curious, you already have everything you need to start. The pace is deliberately steady, because working adults learn best in consistent, well-supported sessions rather than heroic all-nighters. Your guide through it all is Sean Wong — Enterprise Architect, AI-Native Full-Stack Developer, and ACTA-certified Technical Trainer based in Singapore, working at the intersection of agentic AI engineering and cybersecurity operations, helping engineers in Singapore and regulated industries move from experimental AI pilots to resilient production systems.

## 1. How this course works

Four components work together, each with a distinct job.

**The book** is the course text. Each module is a chapter that builds concepts from the ground up: what a thing is, why it exists, when it matters, and how you examine it. Read it before touching any tool for that module — ten minutes of reading saves an hour of blind clicking.

**The workbook** holds the twelve lab exercises, their objectives, rubrics, and Troubleshooting sections. It is deliberately not an answer key: labs tell you what to achieve and let you decide how, which is exactly what real casework feels like.

**The DFIR Lab app** is your practice and validation environment. It hosts guided versions of the labs, sample datasets, and a validation engine that checks your findings against ground truth. Use it after you have made your own attempt, as a second opinion — not as a walkthrough you read first.

**The portal** carries the assessment system and mastery tracker. Every module ends with a Chapter Checkpoint quiz, scored in the portal Assessment area with a rationale for every answer. The mastery tracker shows each module as Not started, In progress, or Mastered, based on your quiz scores and lab completions. Treat it as your dashboard, not your judge — it tells you what deserves your next hour.

### Rigor toggles

Every lab runs at one of three rigor levels, and you choose which to activate in the portal:

- **Applied / Simulation** — guided and scenario-driven. The lab tells you which artifacts to examine and what to look for, and the app confirms each step. Choose this for your first pass through an unfamiliar domain, when a tool is brand new to you, or when a week has gone badly and you still want momentum.
- **Analytical / Standard** — the default for most learners most of the time. You get objectives and sample data, but you choose the commands, filters, and interpretation. Run at least one lab per week at this level.
- **Deep-Dive / Formal** — adds full documentation requirements: a written case journal, hash verification at every step, and report-quality output graded like real casework. Choose this when consolidating at the end of a week, for your strongest domain, and always for Lab 6, Lab 7, and the Lab 12 capstone.

A good rhythm is Applied first, Analytical on the second pass, and Deep-Dive for the labs destined for your portfolio. Shift up as confidence grows; shifting down occasionally is normal, shifting down permanently is a signal to slow the pace rather than skip content.

### The Four-Question Framework

Every chapter is organized around four questions, and you can use them as a reading comprehension tool for anything you study:

- **What** — what is this artifact, technique, or tool, precisely? Name it in one sentence.
- **Why** — why does it exist on the system, and why does it matter to an investigator?
- **When** — when does it appear, and when do you reach for it during a case?
- **How** — how do you examine or use it? Which commands, which filters, which gotchas?

Before reading a chapter, skim its headings and try to answer all four from instinct — you will fail some, and that is the point, because it tells your brain what to hunt for. After reading, answer all four aloud or in your journal, and reread just the shaky parts rather than the whole chapter. By Module 4 this loop is automatic, and it is the fastest way to convert reading into working knowledge.

## 2. Preparation checklist

Work through this table before Module 1. Not every item is needed at once — hardware and VMs are Week 1, Autopsy arrives in Week 3, the optional items can wait — but a checklist complete by the end of Week 2 removes every excuse for skipping a lab.

| Done | Item | Notes |
| --- | --- | --- |
| - [ ] | PC with 8 GB RAM minimum | 16 GB strongly preferred; Week 4 runs VMs plus analysis tools side by side. |
| - [ ] | 100 GB free disk space | VMs, images, and sample evidence add up quickly. |
| - [ ] | VirtualBox or VMware Workstation Player | Either hypervisor is fine; VirtualBox snapshots are referenced in the labs. |
| - [ ] | Windows 10 or 11 VM | Your analysis workstation and artifact source. Snapshot it immediately after setup. |
| - [ ] | Ubuntu VM | Linux analysis environment for carving, timelines, and command-line work. |
| - [ ] | Autopsy installed | Install on the host or in the Ubuntu VM; needed from Module 6. |
| - [ ] | Volatility 3 installed | Python-based; install with pip in the Ubuntu VM; needed from Module 7. |
| - [ ] | Wireshark installed | Host or VM; needed from Module 8 and useful all course long. |
| - [ ] | Wazuh VM (optional) | Required only for the full Lab 11 experience; the lab provides an alternative telemetry set if you skip it. |
| - [ ] | Course portal account and workbook download | Accounts for third-party platforms are not required — all labs run on local sample data, and any optional community sign-ups come later in Section 7. |
| - [ ] | Time budget: 6 to 8 hours per week | Block two or three recurring sessions in your calendar now; consistency beats intensity. |
| - [ ] | Workplace permission reminder confirmed | Analyze only sample data, your own machines, or systems you have explicit written authorization to examine — this habit is itself a forensic skill. |

## 3. The six-week plan

Each week below lists the two modules with their exact chapter titles, what you will be able to do when the week closes, the labs due, the checkpoint expectations, and the week's story in plain English.

### Week 1 — Where evidence lives

Modules: **The DFIR Landscape** and **Storage Fundamentals & File Systems**.

After these modules you will be able to:

- Explain what digital forensics and incident response each contribute, where the roles overlap, and how a case moves between them.
- Build, snapshot, and safely operate a two-VM home lab.
- Trace a file's journey to disk — blocks, clusters, slack space, and unallocated space — across FAT, NTFS, and ext4.

Labs due: **Lab 1 - Build Your DFIR Home Lab** and **Lab 2 - File System Treasure Hunt**. Checkpoint expectations: both Chapter Checkpoints at 80 percent or higher, and your first evidence journal entries — Lab 2 explicitly grades whether you recorded every command. In plain English: this week answers what the field is and where evidence physically lives, turning a disk from a black box into a map of clusters and metadata. Every later module stands on that map.

### Week 2 — Collect it right, then read Windows

Modules: **Acquisition & Evidence Integrity** and **Windows Forensic Artifacts**.

After these modules you will be able to:

- Acquire a defensible image with correct hashing, chain-of-custody documentation, and respect for the order of volatility.
- Reconstruct a user's day from registry hives, Prefetch, event logs, the $MFT, and LNK files.

Labs due: **Lab 3 - Acquire, Hash & Verify Evidence** and **Lab 4 - Windows Artifact Hunt**. Checkpoint expectations: quizzes at 80 percent or higher, and note that evidence integrity is graded strictly from here on — a hash mismatch or undocumented custody step fails the rubric even if your analysis is correct. In plain English: this week is the professional handshake. You prove you can collect evidence without changing it, then learn that Windows writes a diary of everything a user does, and you learn to read it.

### Week 3 — Tricks and the tool that beats them

Modules: **Carving, Signatures & Anti-Forensics** and **Autopsy & Open-Source Disk Analysis**.

After these modules you will be able to:

- Identify files by signature rather than extension, carve deleted content from raw images, and recognize hiding, wiping, and timestomping attempts.
- Drive a complete case through Autopsy — ingest modules, keyword hunting, and a findings report.

Labs due: **Lab 5 - Carve & Detect Anti-Forensics** and **Lab 6 - USB Case in Autopsy**. Checkpoint expectations: quizzes at 80 percent or higher; Lab 5 grades whether you detected tampering that the sample data deliberately plants, and Lab 6 is your first end-to-end case, so run it at Deep-Dive rigor if you can. In plain English: this week you meet the adversary's playbook — renaming, wiping, burying — and the open-source workhorse that defeats it. The USB case is the moment you stop doing exercises and start investigating.

### Week 4 — Memory and the wire

Modules: **Memory Forensics with Volatility** and **Network Forensics**.

After these modules you will be able to:

- Triage a RAM dump with Volatility 3 — hidden processes, injected code, and suspicious connections that never touch disk.
- Follow an intrusion through packet captures, NetFlow, and firewall or proxy logs, correlating timestamps across sources.

Labs due: **Lab 7 - Memory Triage with Volatility** and **Lab 8 - Network Investigation**. Checkpoint expectations: quizzes at 80 percent or higher, and Lab 7 should be run at Deep-Dive rigor because memory findings belong in your portfolio; Lab 8 grades your first super timeline, where disk, memory, and network events merge into one chronology. In plain English: this week leaves the disk behind for the two places attackers feel safest — running memory and the wire. What the disk cannot tell you, RAM and packets will.

### Week 5 — From artifacts to attack stories

Modules: **Malware Triage & Attack Frameworks** and **Email, Phishing & Mobile Forensics**.

After these modules you will be able to:

- Triage a suspicious sample into family, capability, and indicators, then map observed behavior onto MITRE ATT&CK and the kill chain.
- Dissect a phishing message from raw headers and triage Android and iOS backup evidence.

Labs due: **Lab 9 - ATT&CK Mapping Exercise** and **Lab 10 - Phishing & Mobile Backup Triage**. Checkpoint expectations: quizzes at 80 percent or higher; Lab 9 grades the accuracy of your technique mapping, not the length of your mapping, and Lab 10 combines two evidence domains in one report, so plan a longer session. In plain English: the picture finally assembles itself — scattered artifacts become an attack story with actors, techniques, and indicators others can hunt for. Phishing is still the door attackers knock on first, and the phone now walks through it with them.

### Week 6 — Scale up and speak up

Modules: **EDR, XDR & the SOC** and **Reporting, Law & Career**.

After these modules you will be able to:

- Hunt across estate-wide telemetry with Wazuh and Sysmon, write a custom detection rule, and run a structured hunt workflow.
- Deliver a case report that survives legal and management scrutiny, with the cloud and certification landscape in view.

Labs due: **Lab 11 - SOC Hunt with Wazuh & Sysmon** and **Lab 12 - Write the Case Report**. Checkpoint expectations: quizzes at 80 percent or higher, Lab 11 graded on hunt logic and rule quality, and Lab 12 is the capstone — a full report graded against every rubric dimension the course has taught, so give it your best session of the week. In plain English: the final week scales you from one machine to a whole estate and turns technical findings into words that people act on. You finish as someone who can investigate and then prove what was found.

## 4. Working through a lab

How you work matters as much as what you produce, and these eight habits separate learners who finish strong from learners who redo labs in Week 6.

1. **Snapshot before risky steps.** Before any operation that modifies a system — installing a tool, detonating a sample in isolation, replaying traffic — take a VM snapshot and name it after the lab step. A snapshot turns an expensive mistake into a ten-second rewind — clean recovery is a reflex real responders need.
2. **Hash everything.** Hash the sample data before you start and hash your outputs when the lab produces them. If a hash changes when it should not, you learn it before the rubric teaches the same lesson more expensively.
3. **Document every command in a journal.** Keep one journal file per lab with the command, why you ran it, and a short excerpt of meaningful output. This is not bureaucracy — examiners lose cases over undocumented work, and the journal doubles as a personal command reference, the most useful file you own by Week 6.
4. **Practice sample-data discipline.** Use only the sample datasets the labs provide. Never examine workplace data, a colleague's machine, or anything from your home network without explicit authorization, and keep lab files in a dedicated directory so practice data never mixes with real data.
5. **Use the DFIR Lab app to validate, not to lead.** Make your own attempt first, form your own findings list, and only then run validation. Treat every mismatch as a question: either your method missed something or the ground truth deserves re-reading — both teach more than copying the answer ever could.
6. **Read the rubric before you start, then score yourself first.** The rubric is a list of promises: every criterion is a verb you will be able to perform. Self-score against it before submitting; whatever you cannot honestly tick is exactly where your remaining session time should go.
7. **Use the Troubleshooting sections correctly.** When something breaks, try twice with a stated hypothesis — "the tool failed because the image path has spaces" — before opening Troubleshooting. Then read one hint at a time, apply it, and record the fix in your journal. Hints consumed without hypotheses evaporate; hints consumed after struggle stick.
8. **Ask for help at the right time, in the right shape.** After forty-five to sixty minutes of genuine struggle, ask. A good question carries its own evidence: what you ran, what you expected, what you got, and what you already ruled out. That shape gets fast answers in any forum, and it is precisely the shape a good case note takes.

## 5. Self-checkpoint routine

The Chapter Checkpoint quizzes only work if you take them honestly, and honesty has a specific mechanics.

Attempt the quiz before rereading anything — the first attempt is a measurement, not a performance. Score it in the portal Assessment area, then read the rationale for every question, including the ones you answered correctly — rationales turn lucky guesses into durable knowledge. Note in your journal the two or three ideas that felt shaky, and retake the quiz after at least 48 hours have passed, which forces recall instead of recognition.

Target **80 percent or higher** before moving to the next module. Below 80, do not simply retry — reread the sections the missed questions point at, rerun the related lab section if there is one, and then re-test. The mastery tracker flips a module to Mastered only when quiz and lab evidence agree.

Layer spaced repetition on top. Review the journal and shaky-notes list the next day, three days later, a week later, and once more at the end of the course. Keep each review to ten minutes of doing something — re-running one command, re-explaining one artifact aloud — rather than just rereading. Twenty minutes per week, spread across four touchpoints, beats any amount of last-minute cramming, because forensics rewards the analyst whose knowledge became reflex.

## 6. Glossary

Use this table while reading and again during Lab 12; definitions are deliberately one sentence, and the real depth lives in the chapters.

| Term | Definition |
| --- | --- |
| Acquisition | The process of collecting and preserving data from a source so it can be analyzed without altering the original. |
| Allocation status | Whether a file or cluster is currently marked as in use by the file system; unallocated items are prime recovery targets. |
| Anti-forensics | Techniques used to hide, destroy, or falsify evidence, such as wiping, timestomping, or steganography. |
| Artifact | Any trace an action leaves on a system — a file, log entry, registry key, or memory structure — that can reveal what happened. |
| ATT&CK | The MITRE ATT&CK knowledge base of adversary tactics and techniques, used to describe and map malicious behavior. |
| Beacon | A repeating pattern of outbound connections from a compromised host to attacker infrastructure, often at fixed intervals. |
| Block device | The Linux representation of storage hardware, such as /dev/sda, that reads and writes data in fixed-size blocks. |
| C2 | Command and control — the channel through which an attacker directs compromised systems and receives stolen data. |
| Carving | Recovering files from raw data by locating file signatures rather than trusting file system metadata. |
| Chain of custody | The documented, unbroken record of who handled evidence, when, and what they did with it. |
| Cluster | The smallest unit of disk space a file system can allocate, and a frequent hiding place for residual data. |
| Containment | Response actions that stop an incident from spreading, such as isolating a host or blocking an address. |
| CRC | Cyclic redundancy check — an error-detecting code that is weaker than a cryptographic hash but still catches accidental corruption. |
| Data source | Any origin of potentially relevant evidence: a disk, memory capture, network tap, log repository, or cloud account. |
| Digest | The fixed-length output of a hash function, used to prove that evidence has not changed. |
| Disk image | A complete, sector-level copy of a storage device preserving all data, including deleted and hidden content. |
| EDR | Endpoint detection and response — tooling that records endpoint telemetry and supports detection, investigation, and remote response. |
| Evidence integrity | The assurance that evidence has not changed since acquisition, demonstrated through hashing and controlled handling. |
| Exculpatory | Evidence that tends to clear a suspect or rule out a hypothesis, and is as valuable to an investigation as proof of guilt. |
| File slack | The unused space between a file's end and the end of its last allocated cluster, which can retain fragments of older files. |
| File system | The structure an operating system uses to organize and track files on a volume, such as NTFS, FAT, or ext4. |
| Forensic soundness | The quality of methods and tools that makes findings reliable, repeatable, and defensible under scrutiny. |
| Hash function | A one-way algorithm converting data into a fixed-length value, where identical input always yields an identical result. |
| Hibernation file | The Windows hiberfil.sys file that stores RAM contents during hibernation, making it a memory artifact sitting on disk. |
| Hive | A registry file, such as SYSTEM, SAM, or NTUSER.DAT, holding configuration and user-activity evidence. |
| Host-based artifacts | Evidence generated on an individual endpoint, including logs, registry changes, files, and memory contents. |
| Imaging | The act of creating a verified, bit-for-bit copy of a storage medium for analysis. |
| Incident response | The organized cycle of detecting, containing, eradicating, recovering from, and learning from security incidents. |
| Inculpatory | Evidence that supports a conclusion of involvement or fault, pointing toward the account of events under test. |
| Inode | The Unix-like file system structure holding a file's metadata, including permissions, timestamps, and pointers to its data blocks. |
| IOC | Indicator of compromise — an observable such as a hash, address, domain, or registry value signaling probable malicious activity. |
| Journaling | A file system feature that records pending changes before committing them, aiding crash recovery and preserving forensic clues. |
| Kill chain | The stage-by-stage model of an intrusion, from reconnaissance through delivery, exploitation, and actions on objectives. |
| Live response | Collecting volatile data from a running system before it is powered down, using a minimal-touch, documented process. |
| MACB times | The four NTFS timestamps — Modified, Accessed, Changed (MFT entry), and Born (created) — used to build timelines. |
| Malware triage | The rapid initial assessment of a suspected sample to determine its type, capability, and indicators without full reverse engineering. |
| MFT | The Master File Table — NTFS's master index of every file, its metadata, timestamps, and disk location. |
| NetFlow | Router-generated records summarizing network conversations, invaluable when full packet capture is impractical. |
| Order of volatility | The principle that the most transient data, such as RAM, is collected first because it disappears soonest. |
| OSINT | Open-source intelligence — information gathered from publicly available sources to enrich an investigation. |
| Partition | A defined region of a disk carrying its own file system, described by structures such as the MBR or GPT. |
| Phishing | Deceptive messages impersonating trusted parties to steal credentials or deliver malware — the most common intrusion entry point. |
| Prefetch | Windows artifacts recording program executions and the files each program touched, useful for proving what ran and when. |
| Provisioning | The creation and configuration of accounts, devices, or resources; unreviewed provisioning is a common persistence route. |
| RAM dump | A captured image of a system's memory, taken while it runs, preserving processes, connections, and injected code. |
| Registry | Windows' hierarchical configuration database, rich with evidence of devices, programs, user actions, and persistence. |
| RFC 5737 | The standard reserving documentation-only IPv4 ranges, such as 192.0.2.0/24, for use in examples and labs. |
| Slack space | Storage inside allocated clusters that lies beyond a file's declared end, capable of hiding remnant data. |
| Steganography | Concealing data inside other content, such as an image or audio file, so its very existence is not obvious. |
| Super timeline | A consolidated chronology merging events from many sources — file systems, logs, registry, memory — into one sortable view. |
| Syslog | The standard message format and protocol by which Unix-like systems and devices emit operational and security logs. |
| Sysmon | The Windows system monitor whose detailed event logging captures process creation, network connections, and file changes. |
| Timestomping | Modifying a file's timestamps to disguise when it was created or changed, defeated by comparing multiple timestamp sources. |
| Unallocated space | Areas of a disk not currently assigned to any file, where deleted data often survives until overwritten. |
| Volatility | The degree to which data is transient — RAM and running state evaporate quickly, disks persist longer, archives longest. |
| Watchlist | A curated set of indicators or behaviors monitored across systems to catch known threats reappearing in the environment. |
| Write blocker | Hardware or software permitting read-only access to storage media so acquisition cannot alter the source. |
| XDR | Extended detection and response — platforms correlating telemetry across endpoint, network, email, and cloud domains. |

## 7. After the course

The certificate is the midpoint, not the finish line. The thirty days after Module 12 decide whether the knowledge settles into skill, and the plan below fills roughly four to six hours per week.

1. **Redo your hardest lab, cold.** Pick the lab that fought you hardest — for most learners it is Lab 7 or Lab 12 — delete your old outputs, and redo it from scratch with no notes open. The gap between your remembered version and your fresh version is your true skill boundary.
2. **Start CTF practice.** Work picoCTF-style forensics challenges two evenings a week, and write up every challenge you solve in a short note: what you saw, what you tried, what worked. Forensic CTFs are the cheapest realistic practice that exists, and write-ups turn each flag into portfolio evidence.
3. **Run a home-lab incident rehearsal.** Plant a realistic scenario in your own VMs — a fake beacon, a planted scheduled task, a timestomped file — then investigate it end to end within a fixed two-hour window, from acquisition to a one-page report. Rehearse the clock, not just the technique.
4. **Begin certification study in the roadmap's order.** Follow the DFIR specialist roadmap: Security+ or an equivalent foundation first, then CHFI or GCFE (the SANS FOR500 track) for hands-on forensics depth, and only then specialize — memory forensics, mobile, cloud, or network — once the core is certified. One domain at a time, hands-on throughout.
5. **Publish portfolio write-ups.** Take your best two labs and your CTF notes and turn them into clean write-ups with sanitized screenshots and reproduced commands. A public body of work answers interview questions before they are asked.
6. **Join a community and a Blue Team-style exercise.** Find a DFIR or blue team community, enter a team-based detection or response exercise, and use the jargon you now own. Practitioners are made in groups; the course gave you the vocabulary, and the community gives you the reps.

When something feels rusty later, diagnose by symptom and revisit the matching module rather than the whole course:

| Symptom | Revisit |
| --- | --- |
| You cannot say where a deleted file's content might still live on disk. | Module 2 — Storage Fundamentals & File Systems |
| Hashes confuse you or an acquisition step order feels uncertain. | Module 3 — Acquisition & Evidence Integrity |
| Registry, Prefetch, or $MFT findings refuse to form a user story. | Module 4 — Windows Forensic Artifacts |
| Volatility 3 commands produce output you cannot interpret. | Module 7 — Memory Forensics with Volatility |
| You cannot correlate a suspicious IP across capture, NetFlow, and logs. | Module 8 — Network Forensics |
| Your ATT&CK mapping is guesswork or your reports draw questions instead of action. | Module 9 — Malware Triage & Attack Frameworks, then Module 12 — Reporting, Law & Career |

## 8. Exam readiness self-assessment

Answer each question yes or no, honestly and out loud. A no is not a failure — it is a pointer to the exact hour of review that moves the needle. A passing pattern is at least eight honest yes answers, with every no carrying a scheduled revisit on your calendar.

1. Can you acquire an image, hash it, and document chain of custody without looking up the steps? If no, revisit **Module 3** and rerun **Lab 3** at Analytical rigor.
2. Can you explain, in one breath, three places a deleted file's content might still survive on disk? If no, revisit **Module 2** and the Lab 2 treasure hunt.
3. Can you reconstruct a user's working day from Windows artifacts alone and defend each claim? If no, revisit **Module 4** and redo the second half of **Lab 4**.
4. Can you spot a renamed file, a wiped area, and a timestomped timestamp, and explain how each trick is defeated? If no, revisit **Module 5** and **Lab 5**.
5. Can you drive a full case through Autopsy — ingest, keyword hunt, findings list — without guidance? If no, revisit **Module 6** and rerun **Lab 6** at Deep-Dive rigor.
6. Can you triage a RAM dump with Volatility 3 and state why a process is suspicious? If no, revisit **Module 7** and **Lab 7**, focusing on process and injection plugins.
7. Can you correlate one suspicious IP across a packet capture, NetFlow records, and proxy logs, with timestamps? If no, revisit **Module 8** and the correlation section of **Lab 8**.
8. Can you map a set of observed behaviors to ATT&CK techniques and extract a clean IOC list? If no, revisit **Module 9** and redo the mapping exercise in **Lab 9**.
9. Can you read a phishing email's raw headers and list the mobile evidence sources for the sender's next move? If no, revisit **Module 10** and **Lab 10**.
10. Can you write a working detection rule and produce a report another analyst could verify unaided? If no, revisit **Module 11** and **Module 12**, then treat **Lab 12** as your final rehearsal.

However many you answered yes today, the habit that carries you forward is the same one that carried you through the course: attempt, measure, review, and re-test after the gap. Keep the loop running and the journal open, and the next incident you meet will find you ready.
