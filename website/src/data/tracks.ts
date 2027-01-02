/** Curriculum metadata for both schools. Lesson bodies live in public/content/. */

export type TrackId = 'resilience' | 'dfir';

export interface Unit {
  slug: string;
  title: string;
  blurb: string;
}

export interface Track {
  id: TrackId;
  title: string;
  short: string;
  tagline: string;
  blurb: string;
  parts: { name: string; units: Unit[] }[];
  extras?: { slug: string; title: string; blurb: string; part: string }[];
}

export const TRACKS: Record<TrackId, Track> = {
  resilience: {
    id: 'resilience',
    title: 'Resilience School',
    short: 'Resilience',
    tagline: 'Business continuity · disaster recovery · operational resilience',
    blurb:
      'Sixteen short units that take you from the shared vocabulary of BC and DR to running crisis drills and reporting to the board. Every unit ends with something to practise in a tool or a drill.',
    parts: [
      {
        name: 'I · Ground',
        units: [
          { slug: 'foundations', title: 'Foundations — BC, DR & the metrics', blurb: 'The shared vocabulary: BIA, BC, DR, crisis management, RTO/RPO/MTPD and the buffer rule.' },
          { slug: 'bia', title: 'Business impact analysis', blurb: 'Find what hurts and how fast; score impact over time and map the dependency chain.' },
          { slug: 'continuity', title: 'Business continuity & workarounds', blurb: 'Risk assessment, manual workarounds, roles, triggers and messages that hold up.' },
        ],
      },
      {
        name: 'II · Build',
        units: [
          { slug: 'recovery', title: 'Disaster recovery patterns', blurb: '3-2-1-1-0, the strategy ladder from backup-restore to active-active, failover and failback.' },
          { slug: 'cloud', title: 'Cloud resilience patterns', blurb: 'Zones, regions, replication vs backup, chaos experiments and shared responsibility.' },
          { slug: 'cyber', title: 'Cyber resilience & ransomware', blurb: 'How IR, BC and DR divide the work of a cyber incident — and the clean-room rule.' },
          { slug: 'ot-ics', title: 'OT, ICS & physical process', blurb: 'When the critical service is a plant, a grid or a pipeline: safety first, Purdue segmentation, OT recovery.' },
          { slug: 'supplychain', title: 'Supply chain & third parties', blurb: 'Supplier evidence, fourth parties, exit plans and the lessons of concentration risk.' },
        ],
      },
      {
        name: 'III · Prove',
        units: [
          { slug: 'testing', title: 'Testing & governance', blurb: 'The exercise ladder from walkthrough to full interruption, and the blameless review.' },
          { slug: 'metrics', title: 'Metrics & maturity', blurb: 'Indicators that change behaviour, ALE arithmetic, and reporting honestly to the board.' },
          { slug: 'playbooks', title: 'Crisis playbooks', blurb: 'Adapt-and-print response scripts for ransomware, region loss, supplier failure and more.' },
          { slug: 'cases', title: 'Case studies', blurb: 'Maersk, GitLab, OVH, CrowdStrike, us-east-1 — the questions each one forces you to ask.' },
          { slug: 'templates', title: 'Templates & canvases', blurb: 'Quick-action card, BIA interview, runbook skeleton, after-action review, holding statement.' },
        ],
      },
      {
        name: 'IV · Lead',
        units: [
          { slug: 'leadership', title: 'Crisis leadership & comms', blurb: 'Roles, decision rights, the first hour, blameless reviews and keeping trust.' },
          { slug: 'regulations', title: 'Standards & regulation', blurb: 'MAS BCM, ISO 22301, NIST 800-34, UK impact tolerances and EU DORA in plain terms.' },
          { slug: 'modern', title: 'Modern operational resilience', blurb: 'HA is not DR, cyber overlap, suppliers, people, money — the current state of the craft.' },
          { slug: 'year', title: 'The exercise year', blurb: 'A twelve-month programme that turns plans into muscle memory, month by month.' },
        ],
      },
    ],
    extras: [
      { slug: 'resilience-deep/dora', title: 'Deep dive — DORA in depth', blurb: 'The five pillars, the register of information, TLPT and the January 2025 reality check for financial entities.', part: 'Deep dives' },
      { slug: 'resilience-deep/ransomware-economics', title: 'Deep dive — Ransomware economics', blurb: 'What attackers actually received in 2024-2025, why median ransoms exploded, and what it means for your pay decision.', part: 'Deep dives' },
      { slug: 'resilience-deep/concentration', title: 'Deep dive — Concentration risk', blurb: 'CrowdStrike, JLR and the arithmetic of one failure reaching thousands — mapping your own blast radius.', part: 'Deep dives' },
      { slug: 'resilience-deep/regulation-wave', title: 'Deep dive — The regulation wave', blurb: 'NIS2, DORA, CPS 230, the UK CSRB and SEC rules: one compliance map instead of six binders.', part: 'Deep dives' },
      { slug: 'resilience-deep/restore-reality', title: 'Deep dive — The restore gap', blurb: 'Most organisations cannot fully recover from backup. Build the restore assurance programme that closes the gap.', part: 'Deep dives' },
      { slug: 'resilience-deep/ai-resilience', blurb: 'What happens when the AI you depend on goes down — and what AI changes about responding to outages.', title: 'Deep dive — AI & operational resilience', part: 'Deep dives' },
      { slug: 'resilience-deep/crowdstrike-outage', title: 'Deep dive — The CrowdStrike outage', blurb: '19 July 2024, 8.5 million machines: concentration risk, kernel agents, manual recovery and the economics of the day the world rebooted.', part: 'Deep dives' },
      { slug: 'resilience-deep/ot-ics', title: 'Deep dive — OT, ICS & physical process', blurb: 'Purdue segmentation, safety-first triage and the incidents — Maroochy to TRITON to Colonial — that wrote the OT playbook.', part: 'Deep dives' },
      { slug: 'resilience-deep/cyber-insurance', title: 'Deep dive — Cyber insurance & war clauses', blurb: 'Merck, Mondelez, the Lloyd’s exclusion mandate and the CrowdStrike stress test: reading a policy like a resilience practitioner.', part: 'Deep dives' },
      { slug: 'resilience-deep/chaos-engineering', title: 'Deep dive — Chaos engineering', blurb: 'Steady-state hypotheses, GameDays, blast-radius control — and how the SRE discipline complements your exercise year.', part: 'Deep dives' },
    ],
  },
  dfir: {
    id: 'dfir',
    title: 'DFIR School',
    short: 'DFIR',
    tagline: 'Digital forensics & incident response — the complete practitioner course',
    blurb:
      'Twelve modules from the DFIR Academy curriculum, taught from real artifacts: file systems, acquisition and hashing, Windows and memory forensics, network investigations, malware triage and the reporting that survives scrutiny. A build-along tutorial series and an in-browser forensics lab back every module.',
    parts: [
      {
        name: 'Week 1 · Landscape',
        units: [
          { slug: 'ch01', title: 'The DFIR Landscape', blurb: 'What forensics and response each contribute, who does what, and the learning path.' },
          { slug: 'ch02', title: 'Storage Fundamentals & File Systems', blurb: 'Blocks, clusters, slack, unallocated space, and where evidence hides in FAT/NTFS/ext4.' },
        ],
      },
      {
        name: 'Week 2 · Evidence',
        units: [
          { slug: 'ch03', title: 'Acquisition & Evidence Integrity', blurb: 'Crime-scene procedure, chain of custody, imaging, hashing, order of volatility.' },
          { slug: 'ch04', title: 'Windows Forensic Artifacts', blurb: 'Registry, Prefetch, event logs, $MFT, LNK files — reconstructing a user day.' },
        ],
      },
      {
        name: 'Week 3 · Disk',
        units: [
          { slug: 'ch05', title: 'Carving, Signatures & Anti-Forensics', blurb: 'File signatures, carving, hiding, wiping — and how investigators defeat each trick.' },
          { slug: 'ch06', title: 'Autopsy & Open-Source Disk Analysis', blurb: 'Ingest modules, keyword hunting, and a complete pendrive case from image to report.' },
        ],
      },
      {
        name: 'Week 4 · Memory & Network',
        units: [
          { slug: 'ch07', title: 'Memory Forensics with Volatility', blurb: 'Why RAM outsmarts disk-only analysis: processes, injection, network artefacts.' },
          { slug: 'ch08', title: 'Network Forensics', blurb: 'Packets, flow records, firewall/proxy logs, TLS analysis, timeline correlation.' },
        ],
      },
      {
        name: 'Week 5 · Adversaries',
        units: [
          { slug: 'ch09', title: 'Malware Triage & Attack Frameworks', blurb: 'Malware families, MITRE ATT&CK, the kill chain, turning artefacts into IOCs.' },
          { slug: 'ch10', title: 'Email, Phishing & Mobile Forensics', blurb: 'Header analysis, attachment triage, Android/iOS evidence sources.' },
        ],
      },
      {
        name: 'Week 6 · Scale & Report',
        units: [
          { slug: 'ch11', title: 'EDR, XDR & the Modern SOC', blurb: 'Endpoint telemetry, custom detection rules, hunt workflows that scale.' },
          { slug: 'ch12', title: 'Reporting, Law & the Road Ahead', blurb: 'Reports that survive scrutiny, cloud evidence, legal frames, certification routes.' },
        ],
      },
    ],
    extras: [
      { slug: 'tutorials/part-00-introduction', title: 'Part 0 — Introduction & Setup', blurb: 'What the DFIR Lab does and how the series is organised.', part: 'Build-along tutorials' },
      { slug: 'tutorials/part-01-scaffold-project', title: 'Part 1 — Scaffolding the Project', blurb: 'TypeScript project layout, fixtures, and a test-first mindset.', part: 'Build-along tutorials' },
      { slug: 'tutorials/part-02-hash-verify', title: 'Part 2 — Hash & Verify', blurb: 'Evidence integrity: SHA-256, manifests, tamper detection.', part: 'Build-along tutorials' },
      { slug: 'tutorials/part-03-log-parsing', title: 'Part 3 — Log Parsing', blurb: 'auth.log → structured events: timestamps, hosts, users, source IPs.', part: 'Build-along tutorials' },
      { slug: 'tutorials/part-04-timeline', title: 'Part 4 — Super Timeline', blurb: 'Correlate events from multiple sources and export the story.', part: 'Build-along tutorials' },
      { slug: 'tutorials/part-05-file-carving', title: 'Part 5 — File Carving', blurb: 'Signature magic and carving files out of raw bytes.', part: 'Build-along tutorials' },
      { slug: 'tutorials/part-06-ioc-scanner', title: 'Part 6 — IOC Scanner', blurb: 'Indicators and watchlists: scanning evidence for known-bad.', part: 'Build-along tutorials' },
      { slug: 'tutorials/part-07-ui-assembly', title: 'Part 7 — UI Assembly', blurb: 'Assembling the DFIR Lab console you can open under Lab.', part: 'Build-along tutorials' },
      { slug: 'tutorials/part-08-build-embed-ci', title: 'Part 8 — Build, Embed & Ship', blurb: 'Relative-base bundles, sandboxed iframes, GitHub Pages CI.', part: 'Build-along tutorials' },
      { slug: 'guides/guide-student', title: 'Student Guide', blurb: 'The full course companion: schedule, labs, checklists, glossary drills.', part: 'Deep dives' },
      { slug: 'guides/guide-trainer', title: 'Trainer Guide', blurb: 'Running the course as a 6-week cohort or a 2-day workshop.', part: 'Deep dives' },
      { slug: 'dfir-deep/cloud-forensics', title: 'Deep dive — Cloud & container forensics', blurb: 'Evidence volatility, data scale and provider trust: the three challenges that reshape forensics in the cloud.', part: 'Deep dives' },
      { slug: 'dfir-deep/memory-forensics', title: 'Deep dive — Memory forensics in practice', blurb: 'Volatility 3 workflows: capture, process analysis, injection hunts and the artefacts RAM alone holds.', part: 'Deep dives' },
      { slug: 'dfir-deep/scattered-spider', title: 'Deep dive — Anatomy of a help-desk intrusion', blurb: 'The Scattered Spider playbook from the 2025 retail attacks, and the defences that actually stop it.', part: 'Deep dives' },
      { slug: 'dfir-deep/ransomware-anatomy', title: 'Deep dive — Anatomy of a ransomware intrusion', blurb: 'Initial access to encryption, told by the artifacts: event-log choruses, staging archives, shadow-copy deletion and the $MFT receipt.', part: 'Deep dives' },
    ],
  },
};

export const TRACK_IDS: TrackId[] = ['resilience', 'dfir'];

export function allUnits(track: TrackId): Unit[] {
  return TRACKS[track].parts.flatMap((p) => p.units);
}

export function unitTitle(track: TrackId, slug: string): string | undefined {
  return allUnits(track).find((u) => u.slug === slug)?.title;
}
