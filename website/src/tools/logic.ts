/**
 * Pure logic for every interactive tool on the site.
 * No React, no storage — so unit tests pin all the teaching thresholds.
 */

/* ---------------- Mini BIA ---------------- */

export function tier(hourly: number, fine: number, rep: number, peak: number): 0 | 1 | 2 | 3 | 4 {
  const loss = hourly * peak;
  return loss >= 100000 || fine === 3 ? 0 : loss >= 10000 || fine === 2 || rep === 5 ? 1 : loss >= 1000 || fine === 1 || rep >= 3 ? 2 : loss >= 100 || rep === 2 ? 3 : 4;
}

export const TARGETS: Record<0 | 1 | 2 | 3 | 4, [string, string, string]> = {
  0: ['minutes', 'near zero', '100%'],
  1: ['under 4h', 'under 15 min', '70%'],
  2: ['4 to 24h', '1 to 4h', '40%'],
  3: ['24 to 72h', '24h', '20%'],
  4: ['over a week', 'weekly', 'none'],
};

/* ---------------- Recovery timeline ---------------- */

export interface TimelineInput {
  rpo: number;
  rto: number;
  wrt: number;
  mtpd: number;
}

export function bufferCheck({ rpo, rto, wrt, mtpd }: TimelineInput): { ok: boolean; recovery: number; buffer: number } {
  const recovery = rto + wrt;
  return { ok: recovery <= mtpd, recovery, buffer: mtpd - recovery };
}

/* ---------------- DR cost ladder ---------------- */

export interface CostRow {
  name: string;
  run: number;
  down: number;
  loss: number;
  total: number;
}

export function costRows(hourly: number, outagesPerYear: number): CostRow[] {
  const rows: [string, number, number][] = [
    ['Backup and restore', 20000, 24],
    ['Pilot light', 60000, 4],
    ['Warm standby', 150000, 0.5],
    ['Active-active', 400000, 0.05],
  ];
  return rows.map(([name, run, down]) => {
    const loss = down * hourly * outagesPerYear;
    return { name, run, down, loss, total: run + loss };
  });
}

/* ---------------- Tabletop ---------------- */
/* Lives in data/tabletop.ts (scoreDrill) — imported by the tool page. */

/* ---------------- Readiness check ---------------- */

export interface ReadinessItem {
  area: string;
  text: string;
}

/** 12 checks; each answered 0 (no), 1 (partly), 2 (yes, with evidence). */
export const READINESS_ITEMS: ReadinessItem[] = [
  { area: 'Governance', text: 'A named executive owns resilience' },
  { area: 'Analysis', text: 'A BIA was reviewed in the last 12 months' },
  { area: 'Dependencies', text: 'Critical services have mapped dependencies' },
  { area: 'Backups', text: 'One backup copy is immutable or offline' },
  { area: 'Restores', text: 'A full restore was timed this year' },
  { area: 'Plans', text: 'Plans are reachable without company sign-in' },
  { area: 'Crisis', text: 'Roles and activation triggers are agreed' },
  { area: 'Comms', text: 'An out-of-band channel has been tested' },
  { area: 'Exercises', text: 'A tabletop ran in the last 12 months' },
  { area: 'Suppliers', text: 'Critical suppliers have a fallback' },
  { area: 'Identity', text: 'You can rebuild sign-in (SSO/AD) without production' },
  { area: 'People', text: 'Every critical role has a trained deputy' },
];

export function readinessScore(answers: number[]): number {
  const sum = READINESS_ITEMS.reduce((a, _, i) => a + (answers[i] || 0), 0);
  return Math.round((sum / (READINESS_ITEMS.length * 2)) * 100);
}

export function readinessVerdict(score: number): { label: string; tone: 'bad' | 'warn' | 'ok' } {
  return score >= 80 ? { label: 'Practised', tone: 'ok' } : score >= 50 ? { label: 'Developing', tone: 'warn' } : { label: 'Exposed', tone: 'bad' };
}

/* ---------------- Incident severity triage (new) ---------------- */

export interface SeverityInput {
  /** Data exposed or at risk: 0 none/internal, 1 sensitive, 2 regulated (PII/PHI/payment). */
  data: 0 | 1 | 2;
  /** Systems affected: 0 lab/dev, 1 internal production, 2 customer-facing production. */
  systems: 0 | 1 | 2;
  /** Spread: 0 contained on one host, 1 a few hosts, 2 propagating / org-wide. */
  spread: 0 | 1 | 2;
  /** Evidence of ransomware or data theft: 0 none, 1 unknown, 2 confirmed. */
  ransom: 0 | 1 | 2;
  /** Attacker persistence suspected: 1 yes, 0 no. */
  persistence: 0 | 1;
  /** A regulated service has breached (or will breach) its impact tolerance: 1 yes, 0 no. */
  regulated: 0 | 1;
}

export interface SeverityVerdict {
  sev: 1 | 2 | 3 | 4;
  score: number;
  label: string;
  actions: string[];
}

const SEV_ACTIONS: Record<1 | 2 | 3 | 4, string[]> = {
  1: [
    'Declare a crisis; open the bridge and start the decision log',
    'Isolate affected systems (keep them powered — preserve evidence)',
    'Engage IR retainer, counsel and insurer in the first hour',
    'Assume credentials are compromised: rotate privileged secrets',
    'Prepare the regulator notification assessment (72h rule if personal data)',
  ],
  2: [
    'Open the incident bridge; assign scribe and comms',
    'Isolate affected hosts; snapshot memory and disk before changes',
    'Identify the point of compromise before restoring anything',
    'Notify data owner and senior management; assess notification duties',
    'Track the impact tolerance for any regulated service',
  ],
  3: [
    'Triage the scope: confirm what is and is not affected',
    'Preserve artefacts; involve IR if the picture changes',
    'Patch, contain and monitor for lateral movement',
    'Log the timeline while it is fresh',
  ],
  4: [
    'Handle through the standard service desk and change process',
    'Keep a note of the timeline in case it escalates',
    'Watch for recurrence across similar systems',
  ],
};

export function severity(i: SeverityInput): SeverityVerdict {
  const score = i.data * 2 + i.systems * 2 + i.spread * 1.5 + i.ransom * 2 + i.persistence + i.regulated;
  const sev: 1 | 2 | 3 | 4 = score >= 10 ? 1 : score >= 6 ? 2 : score >= 3 ? 3 : 4;
  const labels: Record<1 | 2 | 3 | 4, string> = {
    1: 'SEV 1 — Crisis. Declare it.',
    2: 'SEV 2 — Major incident.',
    3: 'SEV 3 — Elevated. Contain and watch.',
    4: 'SEV 4 — Routine.',
  };
  return { sev, score, label: labels[sev], actions: SEV_ACTIONS[sev] };
}

/* ---------------- 3-2-1-1-0 backup audit (new) ---------------- */

export interface BackupCheck {
  id: string;
  text: string;
  weight: 1 | 2;
}

export const BACKUP_CHECKS: BackupCheck[] = [
  { id: 'copies', text: 'At least three copies of critical data exist', weight: 2 },
  { id: 'media', text: 'Copies live on at least two different media/platforms', weight: 1 },
  { id: 'offsite', text: 'One copy is offsite (different building or region)', weight: 1 },
  { id: 'immutable', text: 'One copy is immutable or air-gapped for a set window', weight: 2 },
  { id: 'restore', text: 'A full restore was timed and verified this year (0 unverified)', weight: 2 },
  { id: 'creds', text: 'Backup credentials are isolated from production SSO/domain', weight: 2 },
  { id: 'scope', text: 'Backups cover SaaS and code/config, not just databases', weight: 1 },
];

export type Tri = 0 | 1 | 2; // no / partly / yes

export interface BackupVerdict {
  percent: number;
  gaps: string[];
  headline: string;
}

export function backupAudit(answers: Record<string, Tri>): BackupVerdict {
  const max = BACKUP_CHECKS.reduce((a, c) => a + c.weight * 2, 0);
  const sum = BACKUP_CHECKS.reduce((a, c) => a + (answers[c.id] || 0) * c.weight, 0);
  const percent = Math.round((sum / max) * 100);
  const gaps: string[] = [];
  for (const c of BACKUP_CHECKS) {
    if ((answers[c.id] || 0) < 2) {
      const fix: Record<string, string> = {
        copies: 'Add a third copy outside the primary storage platform.',
        media: 'Spread copies across two platforms (e.g. NAS + cloud) so one fault class cannot reach both.',
        offsite: 'Move one copy to a different building or cloud region.',
        immutable: 'Turn on object-lock/immutability for one copy — this is the ransomware killer.',
        restore: 'Schedule a timed, application-verified restore; record the achieved time against the RTO.',
        creds: 'Isolate backup accounts from production identity; most ransomware kills backups with stolen domain/SSO credentials.',
        scope: 'Include SaaS exports and IaC/config in scope — apps rebuild from code and identity, not only databases.',
      };
      gaps.push(c.id === 'restore' && answers.restore === 1 ? 'Restores are tested but not timed and verified end to end.' : fix[c.id]);
    }
  }
  const headline = percent >= 100 ? '3-2-1-1-0 met — keep proving it with timed restores.' : percent >= 70 ? 'Close to 3-2-1-1-0 — close the gaps below.' : percent >= 40 ? 'Halfway to 3-2-1-1-0 — the immutable copy matters most.' : 'Exposed backups — start with immutability and credential isolation.';
  return { percent, gaps, headline };
}
