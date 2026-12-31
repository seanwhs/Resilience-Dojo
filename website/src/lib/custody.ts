/**
 * Pure logic for the Chain-of-custody builder (/tools/custody).
 * Teaching aid: validates a custody log the way a reviewer would —
 * complete transfers, recorded hashes, monotonic time, sealed containers.
 */

export type CustodyAction = 'collected' | 'transferred' | 'analysed' | 'stored' | 'returned';

export interface CustodyEntry {
  /** Monotonic evidence id, e.g. E-001. */
  id: string;
  ts: string; // ISO datetime
  item: string;
  action: CustodyAction;
  /** Who held it before / who holds it now. */
  from: string;
  to: string;
  /** SHA-256 (64 hex), SHA-1 (40) or MD5 (32) — required when custody changes. */
  hash?: string;
  container?: string;
  notes?: string;
}

export interface HashCheck {
  valid: boolean;
  algo: 'SHA-256' | 'SHA-1' | 'MD5' | null;
}

export function validateHash(hash?: string): HashCheck {
  if (!hash) return { valid: false, algo: null };
  if (/^[a-fA-F0-9]{64}$/.test(hash)) return { valid: true, algo: 'SHA-256' };
  if (/^[a-fA-F0-9]{40}$/.test(hash)) return { valid: true, algo: 'SHA-1' };
  if (/^[a-fA-F0-9]{32}$/.test(hash)) return { valid: true, algo: 'MD5' };
  return { valid: false, algo: null };
}

export interface CustodyAudit {
  ok: boolean;
  gaps: string[];
  entries: number;
  /** First valid hash per item — the integrity anchor to verify at return. */
  anchors: Record<string, string>;
}

const CUSTODY_ACTIONS: CustodyAction[] = ['collected', 'transferred', 'analysed', 'stored', 'returned'];

/** Review a custody log and list every gap a defence counsel would probe. */
export function custodyAudit(entries: CustodyEntry[]): CustodyAudit {
  const gaps: string[] = [];
  const anchors: Record<string, string> = {};
  let lastTs = '';
  let lastHolder = new Map<string, string>();

  entries.forEach((e, i) => {
    const label = e.id || `entry ${i + 1}`;
    if (!e.id) gaps.push(`${label}: evidence id missing.`);
    if (!e.item) gaps.push(`${label}: item description missing.`);
    if (!CUSTODY_ACTIONS.includes(e.action)) gaps.push(`${label}: unknown action “${e.action}”.`);
    if (!e.ts || Number.isNaN(Date.parse(e.ts))) gaps.push(`${label}: timestamp missing or not ISO.`);
    else if (lastTs && Date.parse(e.ts) < Date.parse(lastTs)) {
      gaps.push(`${label}: timestamp goes backwards (before ${lastTs}).`);
    } else lastTs = e.ts;

    if (!e.from && i !== 0) gaps.push(`${label}: previous holder not recorded.`);
    if (!e.to) gaps.push(`${label}: receiving party not recorded.`);

    const custodyChange = e.action === 'collected' || e.action === 'transferred';
    if (custodyChange) {
      const hc = validateHash(e.hash);
      if (!e.hash) gaps.push(`${label}: custody changes but no hash recorded — integrity unprovable.`);
      else if (!hc.valid) gaps.push(`${label}: hash is not a valid MD5/SHA-1/SHA-256 digest.`);
      else if (!anchors[e.item]) anchors[e.item] = e.hash;
    }
    if (e.action === 'stored' && !e.container) {
      gaps.push(`${label}: stored without a sealed container reference.`);
    }
    const prev = lastHolder.get(e.item);
    if (prev && e.from && prev !== e.from && e.action === 'transferred') {
      gaps.push(`${label}: transfer chain broken — ${e.item} was last held by ${prev}, not ${e.from}.`);
    }
    if (e.to) lastHolder.set(e.item, e.to);
  });

  return { ok: gaps.length === 0, gaps, entries: entries.length, anchors };
}

export function nextId(entries: CustodyEntry[]): string {
  const max = entries.reduce((acc, e) => {
    const m = e.id.match(/^E-(\d+)$/);
    return m ? Math.max(acc, Number(m[1])) : acc;
  }, 0);
  return `E-${String(max + 1).padStart(3, '0')}`;
}

/** CSV export: opens cleanly in Excel/LibreOffice for the case file. */
export function custodyCsv(entries: CustodyEntry[]): string {
  const esc = (s?: string) => `"${(s ?? '').replace(/"/g, '""')}"`;
  const head = 'id,timestamp,item,action,from,to,hash,container,notes';
  const rows = entries.map((e) => [e.id, e.ts, esc(e.item), e.action, esc(e.from), esc(e.to), e.hash ?? '', esc(e.container), esc(e.notes)].join(','));
  return [head, ...rows].join('\n');
}

export const CUSTODY_SEED: CustodyEntry[] = [
  {
    id: 'E-001',
    ts: '2026-01-14T09:12:00Z',
    item: 'Workstation SSD (serial WD-8842)',
    action: 'collected',
    from: 'IT room, shelf 3',
    to: 'A. Reyes, first responder',
    hash: '33cf3ab1cc4bd5f26f50cced9cc0922f0b2c5486083708a47ef7f38475b756c9',
    container: 'Antistatic bag, sealed',
    notes: 'Machine was live; SSD removed after powered-down capture failed.',
  },
  {
    id: 'E-002',
    ts: '2026-01-14T14:30:00Z',
    item: 'Workstation SSD (serial WD-8842)',
    action: 'transferred',
    from: 'A. Reyes, first responder',
    to: 'DFIR lab intake',
    hash: '33cf3ab1cc4bd5f26f50cced9cc0922f0b2c5486083708a47ef7f38475b756c9',
    container: 'Sealed evidence bag #4417',
  },
  {
    id: 'E-003',
    ts: '2026-01-15T08:00:00Z',
    item: 'Workstation SSD (serial WD-8842)',
    action: 'analysed',
    from: 'DFIR lab intake',
    to: 'Analyst bench 2',
    notes: 'Write-blocked; working copy hashed before analysis.',
  },
];
