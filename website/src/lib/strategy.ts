/**
 * Pure logic for the Recovery strategy selector (/tools/strategy).
 * Scores the four classic DR postures against the learner's constraints and
 * returns the best value case — the same teaching ladder as /tools/cost.
 */

export interface StrategyInput {
  /** Revenue at risk per hour of downtime (business money). */
  hourlyLoss: number;
  /** Expected disruptive outages per year. */
  outagesPerYear: number;
  /** The RTO the business actually signed up to (hours). */
  rtoTarget: number;
  /** The RPO the business actually signed up to (hours). */
  rpoTarget: number;
  /** Realistic annual budget ceiling for DR spend (running cost). */
  budget: number;
  /** Team capability to run complex failover: 0 none, 1 some, 2 strong. */
  capability: 0 | 1 | 2;
}

export interface StrategyRow {
  name: string;
  /** Typical achievable RTO in hours for this posture. */
  rtoHours: number;
  /** Typical achievable RPO in hours. */
  rpoHours: number;
  /** Annual running cost at teaching values. */
  run: number;
  /** Expected annual downtime cost: downtime-hours x hourlyLoss x outages. */
  loss: number;
  /** Run + loss. */
  total: number;
  /** Capability required to actually run it when it counts. */
  capabilityNeeded: 0 | 1 | 2;
  feasible: boolean;
  why: string;
}

export interface StrategyVerdict {
  rows: StrategyRow[];
  best: StrategyRow | null;
  headline: string;
  reasons: string[];
}

const LADDER: Omit<StrategyRow, 'loss' | 'total' | 'feasible' | 'why'>[] = [
  { name: 'Backup and restore', rtoHours: 24, rpoHours: 24, run: 20_000, capabilityNeeded: 0 },
  { name: 'Pilot light', rtoHours: 4, rpoHours: 1, run: 60_000, capabilityNeeded: 1 },
  { name: 'Warm standby', rtoHours: 0.5, rpoHours: 0.05, run: 150_000, capabilityNeeded: 1 },
  { name: 'Active-active', rtoHours: 0.05, rpoHours: 0, run: 400_000, capabilityNeeded: 2 },
];

const WHY = [
  'Cheapest to run, slowest to recover — fine only where the business can wait a day.',
  'Core data replicated, everything else rebuilt on demand — the mid ladder.',
  'Scaled-down copy running hot; failover is minutes — needs practised runbooks.',
  'Both sites take live traffic; failure is invisible to users — expensive and complex.',
];

export function recommend(input: StrategyInput): StrategyVerdict {
  const rows: StrategyRow[] = LADDER.map((s, i) => {
    const loss = s.rtoHours * input.hourlyLoss * input.outagesPerYear;
    const rtoOk = s.rtoHours <= input.rtoTarget;
    const rpoOk = s.rpoHours <= input.rpoTarget;
    const budgetOk = s.run <= input.budget;
    const capOk = s.capabilityNeeded <= input.capability;
    const feasible = rtoOk && rpoOk && budgetOk && capOk;
    const whys = [WHY[i]];
    if (!rtoOk) whys.push(`Recovers in ~${fmt(s.rtoHours)}h — misses the ${fmt(input.rtoTarget)}h RTO.`);
    if (!rpoOk) whys.push(`Loses up to ${fmt(s.rpoHours)}h of data — misses the ${fmt(input.rpoTarget)}h RPO.`);
    if (!budgetOk) whys.push(`Running cost exceeds the budget ceiling.`);
    if (!capOk) whys.push(`Needs stronger failover skills than the team can sustain today.`);
    return { ...s, loss, total: s.run + loss, feasible, why: whys.join(' ') };
  });

  // Best = cheapest feasible total cost; fall back to cheapest total anyway so
  // the tool always teaches something rather than nothing.
  const feasible = rows.filter((r) => r.feasible);
  const best = (feasible.length > 0 ? feasible : rows).reduce((a, b) => (b.total < a.total ? b : a));

  const reasons: string[] = [];
  if (input.rtoTarget < 4 && input.capability < 2) {
    reasons.push('The RTO is tighter than the team can currently run — either invest in capability or renegotiate the target.');
  }
  if (input.budget < LADDER[1].run && input.rtoTarget < 24) {
    reasons.push('The budget buys only backup-and-restore, but the RTO promises more — a board conversation, not an engineering one.');
  }
  if (input.outagesPerYear >= 3 && input.hourlyLoss >= 50_000) {
    reasons.push('Frequent, expensive downtime makes the mid ladder pay for itself within the year.');
  }
  if (input.rpoTarget < 1) {
    reasons.push('Near-zero RPO means continuous replication — backup-and-restore alone cannot honour it.');
  }
  if (reasons.length === 0) reasons.push('The numbers are coherent — keep proving the chosen posture with timed failover tests.');

  const headline = feasible.length === 0
    ? `No posture fits every constraint — closest economic fit: ${best.name}. Fix the mismatch before the next audit.`
    : `Best value posture: ${best.name} — annual total ≈ ${fmtMoney(best.total)} (run ${fmtMoney(best.run)} + expected loss ${fmtMoney(best.loss)}).`;

  return { rows, best, headline, reasons };
}

const fmt = (n: number): string => (Number.isInteger(n) ? String(n) : n.toFixed(2));
const fmtMoney = (n: number): string => `$${Math.round(n).toLocaleString('en-US')}`;
