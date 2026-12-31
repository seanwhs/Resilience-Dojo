# Trainer Guide — DFIR Academy: The Complete Practitioner's Course

**Draft Edition.** This guide accompanies the Draft Edition of the course materials and may be revised between cohort intakes; verify lab datasets and portal versions against the Downloads page before each run.

DFIR Academy: The Complete Practitioner's Course is a 12-module program that takes working IT and security professionals from first principles to case-ready practice: acquisition discipline, file system and memory analysis, carving, network and malware triage, SOC hunting, and reporting that survives scrutiny. This guide is written for the people delivering it — ACTA-certified trainers, SOC leads running internal upskilling, and bootcamp instructors — and assumes you teach from the component map in Section 1 rather than improvising from the book alone. The course was created by Sean Wong, Enterprise Architect, AI-Native Full-Stack Developer, and ACTA-certified Technical Trainer based in Singapore, and every module pairs a book chapter, a workbook lab, and a live artifact in the DFIR Lab app or the learning portal. Across either format the job is the same: stage the environment before learners arrive, dramatize the pitfall traps rather than reading them, keep every classroom artifact synthetic, and grade against the rubrics so certification claims rest on observable work.

## 1. Course overview and delivery formats

The course ships as six components; use each for its intended job and let none substitute for another.

| Component | Format | Facilitator use |
| --- | --- | --- |
| Companion book | Twelve chapters, print or PDF via the portal reader | Pre-read; checkpoints, Pitfall Traps |
| Workbook | Two volumes: Labs 1–6 and Labs 7–12 | Graded deliverable; rubrics on lab pages |
| DFIR Lab app | Browser app: Hash & Verify, Carve, Parse, Timeline, IOC tabs | Demos and lab slices; runs offline |
| 3D Case Simulator | WebGL evidence-source simulator on the portal | Synthesis exercises; degrades without WebGL |
| Learning portal | Reader, Assessment quizzes, mastery tracker, Downloads | Checkpoints; mastery export/import |
| Slide deck | slide-deck.pdf plus per-module files | Projection; offline copies everywhere |

The 6-week cohort runs two modules per week across two evening sessions (Tuesday and Thursday, 18:30–21:30): 36 contact hours plus a three-hour asynchronous lab window per week, roughly 52 facilitator hours in total including preparation and grading. The 2-day workshop compresses the same arc into 16 contact hours using guided lab slices instead of full labs.

**Table (a) — 6-week cohort timetable**

| Week | Modules | Labs | Assessment due | Facilitator hours |
| --- | --- | --- | --- | --- |
| 1 | Module 1: The DFIR Landscape; Module 2: Storage Fundamentals & File Systems | Lab 1 - Build Your DFIR Home Lab; Lab 2 - File System Treasure Hunt | Checkpoints M1–M2 (80% gate); Labs 1–2 | 8 |
| 2 | Module 3: Acquisition & Evidence Integrity; Module 4: Windows Forensic Artifacts | Lab 3 - Acquire, Hash & Verify Evidence; Lab 4 - Windows Artifact Hunt | Checkpoints M3–M4; Labs 3–4 | 8 |
| 3 | Module 5: Carving, Signatures & Anti-Forensics; Module 6: Autopsy & Open-Source Disk Analysis | Lab 5 - Carve & Detect Anti-Forensics; Lab 6 - USB Case in Autopsy | Checkpoints M5–M6; Labs 5–6 | 9 |
| 4 | Module 7: Memory Forensics with Volatility; Module 8: Network Forensics | Lab 7 - Memory Triage with Volatility; Lab 8 - Network Investigation | Checkpoints M7–M8; Labs 7–8 | 9 |
| 5 | Module 9: Malware Triage & Attack Frameworks; Module 10: Email, Phishing & Mobile Forensics | Lab 9 - ATT&CK Mapping Exercise; Lab 10 - Phishing & Mobile Backup Triage | Checkpoints M9–M10; Labs 9–10 | 8 |
| 6 | Module 11: EDR, XDR & the SOC; Module 12: Reporting, Law & Career | Lab 11 - SOC Hunt with Wazuh & Sysmon; Lab 12 - Write the Case Report | Checkpoints M11–M12; Lab 11; Lab 12 report | 10 |

**Table (b) — 2-day workshop timetable**

| Day | Time block | Module/lab | Duration | Room setup |
| --- | --- | --- | --- | --- |
| 1 | 08:30–09:00 | Registration; bench and portal sanity check | 0:30 | Benches, power, projector |
| 1 | 09:00–09:45 | Module 1 + portal tour | 0:45 | Portal on stage machine |
| 1 | 09:45–10:30 | Module 2 + Lab 2 guided slice | 0:45 | DFIR Lab, FAT image staged |
| 1 | 10:45–11:45 | Break 10:30–10:45; Module 3 + Lab 3 slice (Hash & Verify) | 1:00 | Decoy VM targets |
| 1 | 11:45–12:30 | Module 4 demo block | 0:45 | Timeline, user-day dataset |
| 1 | 12:30–13:15 | Lunch | 0:45 | — |
| 1 | 13:15–14:15 | Module 5 + Lab 5 carve slice | 1:00 | Nested-marker dataset |
| 1 | 14:15–15:30 | Break 15:15–15:30; Module 6 | 1:15 | LiveLab pendrive embed |
| 1 | 15:30–16:15 | Lab 6 - USB Case in Autopsy, guided | 0:45 | Write blockers issued |
| 1 | 16:15–17:00 | 3D Case Simulator challenge | 0:45 | WebGL pre-checked |
| 1 | 17:00–17:30 | Recap + checkpoint quiz M1–M6 | 0:30 | Assessment page |
| 2 | 08:30–09:45 | Day 1 debrief and quiz review; Module 7 | 1:15 | Prebuilt Volatility output |
| 2 | 09:45–10:30 | Module 8 + Lab 8 slice | 0:45 | Staged pcap and proxy logs |
| 2 | 10:45–11:30 | Break 10:30–10:45; Module 9 + Lab 9 ATT&CK mapping | 0:45 | Offline ATT&CK Navigator |
| 2 | 11:30–12:15 | Module 10 + Lab 10 slice | 0:45 | Staged .eml in Parse tab |
| 2 | 12:15–13:00 | Lunch | 0:45 | — |
| 2 | 13:00–13:45 | Module 11 | 0:45 | Wazuh dashboard, rule armed |
| 2 | 13:45–15:15 | Break 15:00–15:15; Module 12 + Lab 12 scaffold | 1:30 | Lab 12 template open |
| 2 | 15:15–16:30 | Capstone pipeline; checkpoint quiz M7–M12 + mastery export | 1:15 | Sample case per bench |
| 2 | 16:30–17:00 | Certification ladder, portfolio, close | 0:30 | Certification and CTF handouts |

Total workshop contact hours: 16 across the two days; hour-by-hour detail, breaks, and demo cues appear in the Section 8 run sheets.

## 2. Pre-course logistics

Run this checklist the week before delivery and again the morning of each session; do not teach on an unverified bench.

| Item | Owner | When | Done criterion |
| --- | --- | --- | --- |
| VM images staged on all training machines | Lab TA | Day before | Evidence and analysis VMs boot offline per bench |
| Offline installers (Autopsy, Volatility 3 plus symbol pack, Wireshark, Wazuh, Sysmon configs) | Lab TA | Day before | Installs complete with network cable pulled |
| Projector plus portal demo verified | Lead facilitator | Morning of | Reader, Assessment, LiveLab open on stage machine |
| Backup offline copies of slides (slide-deck.pdf) | Lead facilitator | Morning of | Copy on every machine plus one room USB |
| DFIR Lab sample case preloaded | Lab TA | Morning of | Hash & Verify computes on the staged image |
| Write blockers counted and labelled | Lab TA | Day before | One per bench plus two spares, serials logged |
| Workbook volumes distributed | Coordinator | Week before | Every learner has Labs 1–6 and Labs 7–12 |
| Assessment accounts ready | Coordinator | Week before | Learners log in, take a checkpoint, see tracker |
| Network isolation confirmed | Lab TA | Morning of | Lab VLAN has no route to internet or production |
| 3D Case Simulator WebGL check | Lab TA | Morning of | Simulator renders on one machine per bench pair |

**Licensing reminder.** DFIR Lab code is MIT-licensed; book, workbook, and guide content is CC BY-SA. You may print, adapt, and redistribute for classroom use provided attribution is retained and adaptations share alike; keep the license pages in any printed handout.

**Sample-data-only policy.** No real evidence enters the classroom. Every image, log, capture, mailbox, and memory dump used in teaching must be synthetic or sanitized. Use RFC 5737 documentation addresses (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24) and example.com, example.net, example.org for all hostnames and domains. State the policy aloud in Module 1 and hold it: importing a production capture into a lab breaks the exercise and possibly the law.

**Class size and co-facilitation.** For the workshop, target 12–16 learners, cap at 24; above 16 add a co-facilitator. For the cohort, one facilitator handles up to 16; beyond that add a lab assistant owning bench support and first-pass grading. With two facilitators, split cleanly: the lead teaches and demos, the co-facilitator owns lab floors, troubleshooting, and rubric first-pass marks. Agree the split before day one and publish it to the class.

## 3. Module facilitation notes

Each subsection is the teaching spine for one module: points to land, the demo to run, the lab to schedule, misconceptions to pre-empt, and the chapter Pitfall Trap to stage live.

### Module 1: The DFIR Landscape

**Key teaching points**
- Forensics preserves evidence; response drives operations — one discipline, two jobs.
- An artifact is residue, and residue is fragile; fragility drives every rule of order.
- The learning path is progressive: foundations, tools, security domains.

**Demo cue.** Project the portal Home module map, then cold-open DFIR Lab and hash one file; by Module 12 a finding will rest on this operation.

**Lab cue.** Lab 1 - Build Your DFIR Home Lab, cohort week 1, about 90 minutes; skipped in the workshop — VMs are prebuilt.

**Common misconceptions**
- DFIR means knowing Autopsy: tool competence without procedure produces inadmissible findings.
- Response and forensics are separate careers: every responder preserves evidence, every examiner feeds decisions.

**Pitfall to dramatize.** The seized-laptop "quick look": boot a staged VM, then show before-and-after timestamps in the Parse tab proving power-on rewrote the evidence.

### Module 2: Storage Fundamentals & File Systems

**Key teaching points**
- Blocks, clusters, and slack define where evidence physically lives.
- FAT, NTFS, and ext4 hide evidence differently; deletion semantics differ per file system.
- Unallocated is not empty — the largest evidence pool on the disk.

**Demo cue.** DFIR Lab Parse tab on the staged FAT image: point at slack residue from a deleted file.

**Lab cue.** Lab 2 - File System Treasure Hunt, cohort week 1, about 90 minutes; workshop: 20-minute guided slice.

**Common misconceptions**
- Quick format equals a wipe: bytes survive in unallocated space and inter-partition gaps.
- Slack is random junk: residual file content is why slack matters.

**Pitfall to dramatize.** Quick-format-as-wipe: format a staged USB, carve it live, and open the intact PDF that "no longer exists".

### Module 3: Acquisition & Evidence Integrity

**Key teaching points**
- Document before you touch: photos, labels, and notes precede every technical step.
- The order of volatility collects what dies first; RAM outranks disk on live systems.
- Hash verification is the spine of chain of custody; an unverified copy is unproven.

**Demo cue.** Hash & Verify tab: hash the staged evidence file, flip one byte, recompute — the class watches the digest change.

**Lab cue.** Lab 3 - Acquire, Hash & Verify Evidence, cohort week 2, about two hours; workshop runs the Hash & Verify slice.

**Common misconceptions**
- Hashing alters evidence: a hash is a read-only digest computed from bytes, stored separately.
- Imaging is just copying: verification is the step that separates the two.
- Scope can flex mid-case: out-of-scope findings demand new authorization, not curiosity.

**Pitfall to dramatize.** `dd` remembers direction: swap `if`/`of` against a decoy file on a throwaway VM and let the class watch the target get overwritten.

### Module 4: Windows Forensic Artifacts

**Key teaching points**
- Registry, Prefetch, event logs, $MFT, and LNK files each answer a different question.
- Reconstructing a user day means correlating artifacts, not reading one hive.
- Timestamps require corroboration because they are trivially forgeable.

**Demo cue.** Timeline tab filtered to the staged user day: walk login, USB insert, and file copy, naming the artifact behind each event.

**Lab cue.** Lab 4 - Windows Artifact Hunt, cohort week 2, about two hours; workshop runs the Timeline demo only.

**Common misconceptions**
- Explorer timestamps are truth: the created date is forgeable; corroborate with $MFT and logs.
- ShimCache proves execution: it proves presence; execution needs supporting artifacts.
- A quiet Security log means a clean machine: it usually means auditing was disabled.

**Pitfall to dramatize.** Timestomping: back-date a file with a timestamp tool, show Explorer accepting it, then expose the contradiction in the $MFT record.

### Module 5: Carving, Signatures & Anti-Forensics

**Key teaching points**
- File signatures are structure at fixed offsets, and signatures are what carving keys on.
- Carving works where the file system cannot: unallocated space, gaps, wiped structures.
- Every hiding or wiping trick leaves a counter-trace; the counter-strategy is correlation.

**Demo cue.** Carve tab: recover the nested JPEG from the staged blob and open it in front of the class.

**Lab cue.** Lab 5 - Carve & Detect Anti-Forensics, cohort week 3, about two hours; workshop uses the carve slice.

**Common misconceptions**
- Carving needs a file system: it needs only raw bytes and format signatures.
- One technique found equals the whole story: a single trick never licenses conclusions.

**Pitfall to dramatize.** Nested markers: run the class carve that stops at the outer signature, then discuss what the embedded file tells you about the hider.

### Module 6: Autopsy & Open-Source Disk Analysis

**Key teaching points**
- Ingest modules surface leads, never findings; leads resolve against timeline, logs, context.
- Keyword hunting is iterative: run, read, refine, re-run.
- A pendrive case ends in a written report, not a flagged row.

**Demo cue.** LiveLab embedded Autopsy walkthrough on the staged pendrive image: choose the ingest profile, run it, open the flagged-results panel.

**Lab cue.** Lab 6 - USB Case in Autopsy, cohort week 3, about three hours; the workshop's guided deep dive.

**Common misconceptions**
- Tool flags are conclusions: the flagged admin is either attacker or administrator — context decides.
- The default timezone is fine: every displayed timestamp shifts by the zone difference.
- Browse now, image later: image first behind a write blocker, then point Autopsy at the image.

**Pitfall to dramatize.** The wizard timezone default: ingest the same image twice under different zones and line up the shifted timestamps side by side.

### Module 7: Memory Forensics with Volatility

**Key teaching points**
- RAM holds what disk never sees: injected code, live connections, credentials in use.
- The capture window is one-shot; acquisition precedes everything on a live machine.
- Memory findings join the timeline; they never replace it.

**Demo cue.** LiveLab notebook with prebuilt Volatility 3 output: show pslist against psxview and point at the process visible only to the latter.

**Lab cue.** Lab 7 - Memory Triage with Volatility, cohort week 4, about two and a half hours; workshop: prebuilt-output demo.

**Common misconceptions**
- Memory forensics is only for malware: it reconstructs user activity and network state too.
- A malfind hit is malware: legitimate JIT compilers and packed software also map RWX regions.
- Pull the plug to freeze the scene: that destroys the best evidence; capture RAM first.

**Pitfall to dramatize.** The disk-forensics reflex: run a staged VM mid-attack, kill it in one branch and capture RAM in the other, then show which artifacts each branch preserved.

### Module 8: Network Forensics

**Key teaching points**
- Packets, flow records, and firewall or proxy logs each hold partial truth; the correlation is the deliverable.
- TLS hides content but not metadata: destinations, sizes, timing, and DNS still route.
- Timelines from multiple sources must be normalized before they merge.

**Demo cue.** Timeline tab merging staged pcap-derived events with proxy log lines: reconstruct one incident from three sources on one axis.

**Lab cue.** Lab 8 - Network Investigation, cohort week 4, about two and a half hours; workshop: correlation slice.

**Common misconceptions**
- Encrypted traffic is invisible: SNI, sizes, timing, and DNS remain observable.
- Any periodic outbound traffic is C2: beacons have innocent twins — updates, NTP, telemetry.

**Pitfall to dramatize.** The innocent twin: project a staged beacon next to a legitimate update check, have the class vote, then reveal the discriminators — jitter and destination reputation.

### Module 9: Malware Triage & Attack Frameworks

**Key teaching points**
- Malware families share behaviors; classification feeds expectations about artifacts.
- ATT&CK names behaviors, not tools; mapping is communication and gap analysis.
- IOCs must be stable and validated before sharing; unstable indicators burn trust.

**Demo cue.** IOC tab: generate the indicator list from the staged sample report, then ask which indicators survive a week.

**Lab cue.** Lab 9 - ATT&CK Mapping Exercise, cohort week 5, about two hours; workshop maps against the offline ATT&CK Navigator layer.

**Common misconceptions**
- Blocking the hash finishes the job: hashes rotate while behaviors persist.
- Triage can happen on the live workstation: isolation comes first, always.

**Pitfall to dramatize.** The detonation reflex: before touching the isolated VM, walk the class through what a double-click on the staging machine would reach — mapped drives, cached credentials.

### Module 10: Email, Phishing & Mobile Forensics

**Key teaching points**
- Header analysis reads the Received stack bottom-up; the visible From address proves nothing.
- Attachments are triaged in isolation, never opened natively on the analyst machine.
- Mobile evidence flows through backups, images, and cloud mirrors as much as the handset.

**Demo cue.** Parse tab on the staged .eml: trace the Received chain bottom-up to the spoofed origin and highlight the header mismatch.

**Lab cue.** Lab 10 - Phishing & Mobile Backup Triage, cohort week 5, about two hours; workshop: header-analysis slice.

**Common misconceptions**
- The From address is the sender: it is a display string; authenticate against the Received stack and SPF or DKIM signals.
- Preview panes are safe: rendering can execute; the preview is an attack surface.

**Pitfall to dramatize.** The preview trap: open the staged weaponized attachment in an isolated VM with Sysmon running, and show the preview pane alone spawning a child process.

### Module 11: EDR, XDR & the SOC

**Key teaching points**
- Continuous telemetry beats periodic scanning; detection accelerates detect-triage-contain-investigate.
- A detection rule encodes a hypothesis; it is not a verdict until corroborated.
- Hunts scale what triage learns: one finding becomes a fleet-wide query.

**Demo cue.** Staged Wazuh dashboard with a custom Sysmon-backed rule: fire it live against the sample case event and walk alert to the five triage questions.

**Lab cue.** Lab 11 - SOC Hunt with Wazuh & Sysmon, cohort week 6, about two and a half hours; workshop: rule-fire demo only.

**Common misconceptions**
- EDR replaces forensics: it records only what it was configured to see, going forward; forensics revisits history.
- Absent events mean absent activity: check audit policy and retention gaps first.

**Pitfall to dramatize.** Absent events: disable the staged audit policy mid-demo, generate events, show the silent window, then hunt the gap itself as evidence.

### Module 12: Reporting, Law & Career

**Key teaching points**
- Reports are evidence artifacts that must survive cross-examination; provenance on every finding.
- Cloud evidence and legal frames change authority: warrants, scope, and private-sector limits apply.
- Certification routes reward structure: foundations first, forensic certificates next, specialization last.

**Demo cue.** Assessment page: export the class mastery tracker as JSON and frame it as the provenance record of the course itself, then open the Lab 12 template in the workbook.

**Lab cue.** Lab 12 - Write the Case Report, cohort week 6, about three hours; workshop: 60-minute scaffold of the executive summary and findings table.

**Common misconceptions**
- Findings speak for themselves: unprovenanced claims collapse under challenge.
- Certification is the finish line: it is the entry ticket; specialization follows practice.

**Pitfall to dramatize.** Findings without provenance: distribute a polished finding paragraph carrying no hash, tool, or timestamp, and have the class cross-examine it against the custody-discipline table from Lab 3.

## 4. Demo scripts

Rehearse each script once before delivery. Timings assume staged datasets are already loaded.

### (a) DFIR Lab sample case — hash, carve, parse, timeline, IOC (5 minutes)

1. (0:00) Open the portal Live Lab page, launch DFIR Lab, load the sample case. Say: "Everything in this course ends in this application — one case, five tabs, one defensible finding." Ask: "Before any tool runs, what comes first?" Land: integrity.
2. Hash & Verify tab: click Compute Hash on the staged evidence image. Point at the SHA-256: "Copy this into the workbook before anything else — it is your evidence's identity for the rest of the case." Ask: "Why record it now?"
3. Carve tab: click Carve; three files appear, including a JPEG. Point at the list: "The file system shows nothing here — what made recovery possible?" Land: signatures in raw bytes, no file system needed.
4. Parse tab: click Parse Artifacts; registry and LNK rows populate. Point at two rows: "Which row answers who touched the system, and which answers what ran?"
5. Timeline tab: click Build Timeline. Point at the event cluster: "What happened here, and which tab contributed each fact on this line?"
6. IOC tab: click Generate IOCs. Point at the domain and hash entries: "Which of these will still be true next week — and what does that tell you about sharing them?"
7. Close in Hash & Verify by recomputing. Say: "Same digest — chain intact. That is the whole discipline in five minutes."

### (b) 3D Case Simulator (3 minutes)

1. Open the Simulator from the portal navigation; the WebGL scene loads with the evidence-source legend on the left. If WebGL is unavailable, narrate the degraded 2D view and continue — the logic is identical.
2. Say: "You arrive on a scene and can only carry so much. Pick a source." Click the memory node and point at the legend entry for volatility ordering.
3. The simulator returns the investigative path for that source. Have the class predict the next source aloud before revealing it; point at the path arrows as each node lights up.
4. Deliberately choose a wrong source and let the consequence play: the window for volatile evidence closes on screen. Say: "That is Module 3's order of volatility, rendered in three dimensions."
5. Debrief in one breath — which sources fed Modules 4, 7, and 8, and how the scene maps onto ATT&CK behaviors — then hand the simulator to a learner for a second run in the day 1 challenge block.

### (c) Assessment and mastery export/import (3 minutes)

1. Open the portal Assessment page and set the quiz filter to Module 3. Run three questions live, class voting by show of hands, and point at the 80% gate note: the same bar they must clear on their own.
2. Open the mastery tracker panel and point at the per-module bars: "This panel is your competence record — it grows as checkpoints and labs complete."
3. Click Export JSON, then Export CSV, and save both to the stage machine. Say: "In the cohort this is exported weekly and reviewed every Monday. In job interviews, this is evidence of what you can actually do."
4. Move to a learner bench, click Import, and load the exported JSON; point at the tracker as the bars repopulate. Say: "The record travels with you — same file, any machine, no cloud dependency." Close by showing where Downloads holds the slides and installers for Lab 1.

## 5. Misconception remediation matrix

Use this matrix two ways: pre-empt the misconception during the named module, and re-test it later with the checkpoint question. A misconception is remediated only when the learner answers the re-test cold.

| Misconception | Why it is sticky | Correction | Checkpoint question that re-tests it |
| --- | --- | --- | --- |
| Deleted means gone | Explorer shows deletion as instant | Deletion unlinks metadata; bytes persist in unallocated until overwritten — image and carve | Module 2: "Where does a deleted file's content still live, and until when?" |
| Hashing alters evidence | Taught beside imaging; read conflated with write | A hash is a read-only digest computed from bytes; verification proves the copy matches | Module 3: "Which two hashes do you compare, and where is each recorded?" |
| EDR replaces forensics | Dashboards look complete | EDR records only what it was configured to see, going forward; forensics revisits history on disk | Module 11: "What question can disk forensics answer that today's telemetry cannot?" |
| Clock times are absolute | Tools print authoritative-looking stamps | Timestamps carry zones, skew, and forgery; normalize to UTC and corroborate across sources | Module 6: "Two logs disagree by seven hours — name three causes before blaming either." |
| Carving needs the file system | File systems are taught first | Carving needs only raw bytes and format signatures — it works in unallocated space and wiped structures | Module 5: "What minimum inputs does a carver require to recover a file?" |
| C2 means any scheduled traffic | Beacon patterns feel diagnostic | Periodicity also describes updates, NTP, and telemetry; verdicts need destination context and corroboration | Module 8: "Name two checks that separate a C2 beacon from a scheduled update check." |
| Reports are paperwork, not evidence | Written after the excitement | The report is the artifact counsel and decision-makers act on; unprovenanced findings fail cross-examination | Module 12: "Which three provenance fields must every finding carry?" |
| A quick format wipes the drive | The dialog reports success in seconds | Formatting rebuilds structures; most bytes survive in unallocated space and inter-partition gaps | Module 2: "What survives a quick format that would not survive a multi-pass wipe?" |
| malfind output equals malware | RWX plus injection sounds unambiguous | Legitimate JIT compilers and packed software also map RWX regions; a flag is a hypothesis to corroborate | Module 7: "Give two legitimate reasons a process shows RWX memory regions." |
| Tool flags are conclusions | Automation carries on-screen authority | Modules and rules surface leads; findings exist only after corroboration against timeline, logs, context | Module 6: "An ingest module flags an administrator account — what turns that flag into a finding?" |

## 6. Troubleshooting matrix for labs

One row per lab. The prevention column is what you stage in advance; the fix column is what you do when it breaks anyway.

| Lab | Common failure | Symptom | Fix | Prevention |
| --- | --- | --- | --- | --- |
| Lab 1 - Build Your DFIR Home Lab | Virtualization disabled in firmware | 64-bit guest fails to start | Enable VT-x or AMD-V; hand out prebuilt VMs if locked | Firmware checklist; boot test per bench |
| Lab 2 - File System Treasure Hunt | Wrong cluster size assumed | Worksheet offsets never match the disk | Recompute cluster size from the boot sector; re-derive offsets | Boot-sector walk-through on lab page one |
| Lab 3 - Acquire, Hash & Verify Evidence | `dd` if/of swapped | Destination overwritten; hashes fail | Restore target from golden image; re-run with verified syntax or ewfacquire | Decoy targets on throwaway VMs |
| Lab 4 - Windows Artifact Hunt | Hives pulled from a live system | NTUSER.DAT read errors, partial output | Export hives from the acquired image offline; re-run | Lab machines never mount sample images |
| Lab 5 - Carve & Detect Anti-Forensics | Carve returns zero files | Empty output folder, no error | Verify header hex at stated offsets; fix signatures and re-carve | Hex-peek step mandatory before carving |
| Lab 6 - USB Case in Autopsy | Data source is the physical USB, not the image | Write-protection errors; evidence drifts | Cancel the wizard; select the staged image and re-ingest | Data-source and timezone slide stays up |
| Lab 7 - Memory Triage with Volatility | Symbol tables missing for the sample build | Every plugin reports unsatisfied requirements | Install the staged offline symbol pack; re-run | Symbol pack baked into the VM image |
| Lab 8 - Network Investigation | Capture bound to the wrong interface | Empty pcap or localhost-only traffic | Re-select the interface; or hand out the staged pcap | Interface check is lab step one |
| Lab 9 - ATT&CK Mapping Exercise | Technique IDs mismatched | Layer imports wrongly or misplaces points | Re-map against the offline Navigator layer; re-export | Offline Navigator and layers staged |
| Lab 10 - Phishing & Mobile Backup Triage | Parser chokes on malformed base64 | Attachment fails to decode or truncates | Decode offline after checking MIME boundary lines | Staged .eml files pre-validated |
| Lab 11 - SOC Hunt with Wazuh & Sysmon | Agent cannot reach the manager | Agent status shows never-connected | Confirm manager address; open the agent port on the lab firewall | Firewall rule in room prep |
| Lab 12 - Write the Case Report | Timeline contradictions from mixed timezones | Reported events appear in impossible order | Normalize every source to UTC; convert to one stated zone | UTC-normalization required before drafting |

## 7. Assessment and rubrics

**Chapter checkpoints and the 80% gate.** Every book chapter ends with a Chapter Checkpoint, delivered through the portal Assessment page filtered by module. The gate is 80%: a learner scoring below it retakes after re-reading the chapter, and the checkpoint pass is the prerequisite for that module's lab being graded. Encourage retakes openly — the gate forces re-reading, not ranking. Run checkpoints at the end of each module session in the cohort, and at the two scheduled quiz blocks in the workshop.

**Workbook rubric grading workflow.** Each workbook lab page carries its rubric with bands for evidence handling, method, analysis, and reporting. Grade in three passes: completeness (every section attempted), accuracy against the rubric bands, then one line of feedback — one strength, one fix per lab. Collect submissions through the portal uploader or your LMS within the due week; late labs are still graded, but flag lateness in the mastery record rather than silently forgiving it.

**Mastery tracker review cadence.** Export the tracker weekly in the cohort (every Monday before session one) and after each workshop day. Review at class level first: a module bar under 60% for most of the class means the teaching missed something — re-teach it in the next session's warm-up. Review at learner level second: a checkpoint pass sitting next to a low module bar needs a lab-floor conversation, not an email. Keep the exported JSON files as the provenance record of the cohort.

**Grading-time-saver table.** Read the load-bearing part of each deliverable and grade from there; skim the rest for completeness.

| Deliverable | Read first | Red flags |
| --- | --- | --- |
| Lab 1 lab inventory | VM inventory table and build notes | Missing hash or version fields on the images |
| Lab 2 treasure hunt worksheet | Cluster size and offset derivations | Offsets copied from a neighbor with the wrong cluster size |
| Lab 3 custody record | Chain of custody table and the hash pair | Verification hash missing |
| Lab 4 artifact hunt | The user-day reconstruction narrative | A timeline built from Explorer timestamps alone |
| Lab 5 carve and anti-forensics notes | Carve log and detection notes | Zero hashes on recovered files |
| Lab 6 Autopsy case | The findings paragraph and its corroboration | A module flag reported as a conclusion |
| Lab 7 memory triage | Triage table: process, verdict, corroboration | malfind rows marked malware with no corroboration |
| Lab 8 network investigation | The correlation narrative across three sources | A C2 verdict from periodicity alone |
| Lab 9 ATT&CK mapping | The justification column per technique | Techniques mapped to tools instead of behaviors |
| Lab 10 phishing and mobile triage | The header chain analysis bottom-up | Conclusions drawn from the visible From address |
| Lab 11 SOC hunt | Custom rule logic and hunt notes | A rule firing treated as a verdict |
| Lab 12 case report | Executive summary, findings table, methodology | Findings without hash, tool, and timestamp fields |

## 8. Workshop-day run sheets

Print these and keep them on the lectern. The demo cue column is the minimum that must happen in each block; full scripts live in Section 4.

**Day 1 run sheet — foundations to disk forensics**

| Time | Segment | Demo cue | Notes |
| --- | --- | --- | --- |
| 08:30–09:00 | Arrival and bench check | Portal login and DFIR Lab cold open per bench | Sample-data policy stated at the door |
| 09:00–09:45 | Module 1: The DFIR Landscape | Portal module map, then hash one file live | Set the arc and grading expectations |
| 09:45–10:30 | Module 2 + Lab 2 slice | Parse tab slack residue on the FAT image | Guided slice, not the full lab |
| 10:30–10:45 | Break | — | Co-facilitator catches setup issues |
| 10:45–11:45 | Module 3 + Lab 3 slice | Hash & Verify byte-flip; decoy dd overwrite | Highest-attention block of the day |
| 11:45–12:30 | Module 4: Windows Forensic Artifacts | Timeline user-day filter | Timestomping staged live |
| 12:30–13:15 | Lunch | — | Portal projected on the loop |
| 13:15–14:15 | Module 5 + Lab 5 slice | Carve nested JPEG | Learners drive the carve |
| 14:15–15:15 | Module 6: Autopsy & Open-Source Disk Analysis | LiveLab ingest on the pendrive image | Flag-versus-finding discussion |
| 15:15–15:30 | Break | — | — |
| 15:30–16:15 | Lab 6 - USB Case in Autopsy (guided) | Timezone twin ingest | Learners produce one written finding |
| 16:15–17:00 | 3D Case Simulator challenge | Learners vote paths on stage machine | Hand one run to a learner |
| 17:00–17:30 | Recap + checkpoint quiz M1–M6 | Assessment page on learner machines | Export mastery JSON before closing |

**Day 2 run sheet — memory, network, hunting, reporting**

| Time | Segment | Demo cue | Notes |
| --- | --- | --- | --- |
| 08:30–09:00 | Day 1 debrief and quiz review | Mastery bars projected | Re-teach the weakest module bar |
| 09:00–09:45 | Module 7: Memory Forensics with Volatility | pslist versus psxview discrepancy | Pull-the-plug pitfall staged live |
| 09:45–10:30 | Module 8 + Lab 8 slice | Timeline merging pcap and proxy events | Innocent-twin beacon vote staged |
| 10:30–10:45 | Break | — | — |
| 10:45–11:30 | Module 9 + Lab 9 mapping | IOC tab generation, Navigator layer import | Detonation-reflex walkthrough first |
| 11:30–12:15 | Module 10 + Lab 10 slice | Parse tab Received chain bottom-up | Preview trap staged in isolated VM |
| 12:15–13:00 | Lunch | — | Co-facilitator arms the Wazuh rule |
| 13:00–13:45 | Module 11: EDR, XDR & the SOC | Wazuh rule fires live on the sample event | Audit-gap pitfall staged mid-demo |
| 13:45–15:00 | Module 12 + Lab 12 scaffold | Mastery export as provenance metaphor | Learners draft summary and findings table |
| 15:00–15:15 | Break | — | — |
| 15:15–16:00 | Capstone: full DFIR Lab pipeline | Learners run hash to IOC unassisted | Timebox; peer-checked grading |
| 16:00–16:30 | Checkpoint quiz M7–M12 + mastery export | Assessment page | Export JSON and CSV per machine |
| 16:30–17:00 | Certification ladder, portfolio, close | Handouts out; Section 9 guidance | Collect one-line feedback on paper |

## 9. After the course

**Certification ladder.** Give learners a staged path rather than a certificate pile. Security+ first: it fixes the vocabulary the course assumed. Next, one entry forensic certificate — CHFI or GCFE (SANS FOR500, Windows forensics) — within six months while the labs are fresh. Then GCFA for advanced analysis and intrusion investigation once real casework experience exists. Specialize last, one domain at a time — memory forensics, mobile, cloud, or automotive — following the DFIR Specialist Roadmap's advice to focus on one domain per month with hands-on practice rather than attempting everything at once.

**CTF programs.** Forensic skills decay without adversarial practice. Point learners at online platforms with forensic challenge tracks, local and regional CTF leagues, and beginner-friendly event CTFs for junior staff. For teams, run a monthly internal CTF hour using the course's staged datasets and the DFIR Lab pipeline as the scoring harness; rotate who authors the challenge, because building a challenge teaches more than solving one.

**Portfolio expectations.** By course end every learner should hold three portable artifacts: the Lab 6 case write-up, the Lab 7 triage table, and the Lab 12 full report, each sanitized to the sample-data policy; plus the ATT&CK Navigator layer from Lab 9 exported as a file. Encourage a public home for at least one artifact — a blog post or repository including the Lab 1 home lab build — because employers hire from visible work.

**Running a capstone with Lab 12's report.** In the final cohort week or the workshop capstone block, have each learner complete Lab 12 - Write the Case Report against the sample case: full DFIR Lab pipeline first, then the report with executive summary, findings table, methodology, and the custody-discipline table carried over from Lab 3. Grade with the workbook rubric, then run a cross-examination round: pairs exchange reports, each reader plays counsel, and every finding is challenged for hash, tool, and timestamp provenance. Record the strongest submissions in the mastery record (with learner consent) and forward anonymized reports to the next intake as model answers.
