/**
 * Pure logic for the IOC validator & triage helper (/tools/ioc).
 * Classifies indicator strings, validates their formats, and suggests the
 * first triage step for each type. No external calls — teaching aid only.
 */

export type IocType =
  | 'ipv4'
  | 'cidr'
  | 'ipv6'
  | 'domain'
  | 'url'
  | 'email'
  | 'md5'
  | 'sha1'
  | 'sha256'
  | 'cve'
  | 'filepath'
  | 'registry'
  | 'mitre'
  | 'unknown';

export interface IocVerdict {
  value: string;
  type: IocType;
  valid: boolean;
  hint: string;
}

const IPV4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
const CIDR = /^(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})\/(\d{1,2})$/;
const DOMAIN = /^(?!-)[a-z0-9-]{1,63}(\.[a-z0-9-]{1,63})+$/;
const URL = /^https?:\/\/\S+$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REGISTRY = /^[HKEY_(LOCAL_MACHINE|CURRENT_USER|CLASSES_ROOT|USERS)]\\|^HKLM\\/i;
const MITRE = /^T\d{4}(\.\d{3})?$/;

function octetsOk(ip: string): boolean {
  return ip.split('.').every((o) => Number(o) <= 255);
}

const HINTS: Record<IocType, string> = {
  ipv4: 'Check reputation and geo/ASN; look for it in firewall, proxy and EDR logs over the whole retention window.',
  cidr: 'Netblock indicator — watch for any host inside it, and check who owns the range.',
  ipv6: 'Same treatment as IPv4, but verify your logging actually captures v6 traffic.',
  domain: 'Check registration date and history (freshly-registered = suspicious); hunt it in DNS and proxy logs.',
  url: 'Deconstruct host, path and query; look for credential-harvesting patterns before clicking anything — detonate in a sandbox.',
  email: 'Pull full headers: sender IP, SPF/DKIM/DMARC results, reply-to mismatch, then find other recipients.',
  md5: 'Weakest hash — treat as a fast filter only; confirm with a stronger digest if you can.',
  sha1: 'Legacy hash — fine for correlation, weak for integrity claims.',
  sha256: 'Match against watchlists (AV, threat intel) and search every endpoint and backup for the hash.',
  cve: 'Look up the advisory, confirm affected versions in your estate, then check for active exploitation before patching in priority order.',
  filepath: 'Search other hosts for the same path or filename pattern; capture the file before quarantine if it still exists.',
  registry: 'Check persistence on affected hosts (Run keys, services); diff against a known-good baseline.',
  mitre: 'ATT&CK technique reference — map detections and hunt for the behaviour, not just the indicator.',
  unknown: 'Not a recognisable indicator format — re-read the source note before it enters the watchlist.',
};

export function classify(value: string): IocVerdict {
  const v = value.trim();
  let type: IocType = 'unknown';
  let valid = true;

  if (SHA256_RE.test(v)) type = 'sha256';
  else if (MD5_RE.test(v)) type = 'md5';
  else if (SHA1_RE.test(v)) type = 'sha1';
  else if (CVE_RE.test(v)) type = 'cve';
  else if (MITRE.test(v)) type = 'mitre';
  else if (URL.test(v)) type = 'url';
  else if (EMAIL.test(v)) type = 'email';
  else if (REGISTRY.test(v)) type = 'registry';
  else if (CIDR.test(v)) {
    type = 'cidr';
    const m = v.match(CIDR)!;
    valid = octetsOk(m[1]) && Number(m[2]) <= 32;
  } else if (IPV4.test(v)) {
    type = 'ipv4';
    valid = octetsOk(v);
  } else if (v.includes(':') && /^[0-9a-fA-F:]+$/.test(v) && v.includes('::')) type = 'ipv6';
  else if (v.startsWith('/') || /^[a-z]:\\/i.test(v)) type = 'filepath';
  else if (DOMAIN.test(v)) type = 'domain';
  else valid = false;

  return { value: v, type, valid, hint: HINTS[type] };
}

const MD5_RE = /^[a-fA-F0-9]{32}$/;
const SHA1_RE = /^[a-fA-F0-9]{40}$/;
const SHA256_RE = /^[a-fA-F0-9]{64}$/;
const CVE_RE = /^CVE-\d{4}-\d{4,7}$/i;

export interface IocSummary {
  total: number;
  valid: number;
  invalid: string[];
  counts: Partial<Record<IocType, number>>;
  unique: number;
}

/** Batch-classify a pasted watchlist (one indicator per line). */
export function iocSummary(paste: string): IocSummary {
  const lines = paste
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter((l) => l.length > 0 && !l.startsWith('#'));
  const counts: Partial<Record<IocType, number>> = {};
  let valid = 0;
  const invalid: string[] = [];
  for (const line of lines) {
    const v = classify(line);
    if (v.valid) {
      valid += 1;
      counts[v.type] = (counts[v.type] ?? 0) + 1;
    } else if (!v.valid) {
      invalid.push(line);
    }
  }
  return { total: lines.length, valid, invalid, counts, unique: new Set(lines.map((l) => l.toLowerCase())).size };
}

/** Watchlist line generator: type,value,hint — for export into tooling. */
export function watchlistCsv(paste: string): string {
  const lines = paste.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith('#'));
  const rows = lines.map((l) => {
    const v = classify(l);
    return `${v.type},${v.valid ? 'valid' : 'INVALID'},"${l.replace(/"/g, '""')}"`;
  });
  return ['type,status,value', ...rows].join('\n');
}
