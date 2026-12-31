/**
 * Pure logic for the Risk & ALE quantifier (/tools/risk).
 * Teaching-grade annualised loss arithmetic: ALE = SLE x ARO, residual risk
 * after a control, and the payback maths that make the board case.
 */

export function ale(sle: number, aro: number): number {
  return Math.max(0, sle) * Math.max(0, Math.min(1, aro));
}

export function residualAle(sle: number, aro: number, effectiveness: number): number {
  const eff = Math.max(0, Math.min(0.95, effectiveness));
  return ale(sle, aro) * (1 - eff);
}

export interface ControlCase {
  aleBefore: number;
  aleAfter: number;
  /** Annual cost of the control: licence + people + overhead. */
  controlCost: number;
}

export interface ControlVerdict {
  annualSaving: number;
  netBenefit: number;
  /** Years until the control pays for itself; Infinity when it never does. */
  paybackYears: number;
  verdict: 'invest' | 'marginal' | 'reject';
}

export function controlCase({ aleBefore, aleAfter, controlCost }: ControlCase): ControlVerdict {
  const annualSaving = Math.max(0, aleBefore - aleAfter);
  const netBenefit = annualSaving - controlCost;
  const paybackYears = annualSaving > 0 ? controlCost / annualSaving : Number.POSITIVE_INFINITY;
  const verdict = netBenefit > controlCost * 0.5 ? 'invest' : netBenefit >= 0 ? 'marginal' : 'reject';
  return { annualSaving, netBenefit, paybackYears, verdict };
}

export interface RiskRow {
  id: string;
  name: string;
  sle: number;
  aro: number;
  controlCost: number;
  effectiveness: number;
}

export interface RiskVerdict {
  id: string;
  name: string;
  aleBefore: number;
  aleAfter: number;
  netBenefit: number;
  verdict: 'invest' | 'marginal' | 'reject';
}

/** Quantify a register: returns rows sorted by ALE, biggest first. */
export function quantifyRisks(rows: RiskRow[]): RiskVerdict[] {
  return rows
    .map((r) => {
      const before = ale(r.sle, r.aro);
      const after = residualAle(r.sle, r.aro, r.effectiveness);
      const c = controlCase({ aleBefore: before, aleAfter: after, controlCost: r.controlCost });
      return { id: r.id, name: r.name, aleBefore: Math.round(before), aleAfter: Math.round(after), netBenefit: Math.round(c.netBenefit), verdict: c.verdict };
    })
    .sort((a, b) => b.aleBefore - a.aleBefore);
}

/** Five-step likelihood/impact matrix verdict used for the qualitative cross-check. */
export function matrixCell(likelihood: 1 | 2 | 3 | 4 | 5, impact: 1 | 2 | 3 | 4 | 5): { score: number; band: 'low' | 'moderate' | 'high' | 'critical' } {
  const score = likelihood * impact;
  const band = score >= 16 ? 'critical' : score >= 10 ? 'high' : score >= 5 ? 'moderate' : 'low';
  return { score, band };
}

export const RISK_SEEDS: RiskRow[] = [
  { id: 'r1', name: 'Ransomware encrypts the file estate', sle: 1_500_000, aro: 0.25, controlCost: 220_000, effectiveness: 0.6 },
  { id: 'r2', name: 'Primary cloud region outage (>24h)', sle: 800_000, aro: 0.1, controlCost: 260_000, effectiveness: 0.7 },
  { id: 'r3', name: 'Critical SaaS supplier fails (weeks)', sle: 600_000, aro: 0.15, controlCost: 90_000, effectiveness: 0.4 },
  { id: 'r4', name: 'Data centre utility power failure', sle: 350_000, aro: 0.2, controlCost: 60_000, effectiveness: 0.75 },
  { id: 'r5', name: 'Key-person loss in crisis-critical roles', sle: 250_000, aro: 0.3, controlCost: 40_000, effectiveness: 0.5 },
];
