/**
 * Crisis Command — the simulation engine behind /sim.
 * Pure logic, no React, no storage: node:test pins the economics.
 */

export interface SimEffect {
  /** Hours added to the incident clock by this call. */
  clock: number;
  /** Trust delta (public + staff confidence, 0-100 scale). */
  trust: number;
  /** Budget delta (spend consequences, 0-100 scale). */
  budget: number;
  /** Data/evidence integrity delta, 0-100 scale. */
  integrity: number;
}

export interface SimChoice {
  text: string;
  effect: SimEffect;
  /** Feedback shown after the call — the teaching moment. */
  note: string;
  /** The reference call for the after-action review. Exactly one per step. */
  best?: boolean;
}

export interface SimStep {
  inject: string;
  context?: string;
  choices: SimChoice[];
}

export interface SimPhase {
  name: string;
  steps: SimStep[];
}

export interface Sim {
  id: string;
  name: string;
  track: 'resilience' | 'dfir';
  blurb: string;
  difficulty: 'foundations' | 'advanced';
  phases: SimPhase[];
  /** Debrief bullets shown after the run — the durable lesson. */
  debrief: string[];
}

export const ZERO_EFFECT: SimEffect = { clock: 0, trust: 0, budget: 0, integrity: 0 };

/** All steps of a sim in running order. */
export function flatSteps(sim: Sim): SimStep[] {
  return sim.phases.flatMap((p) => p.steps);
}

/** The index of the reference (best) call for a step. */
export function bestIndex(step: SimStep): number {
  return Math.max(
    0,
    step.choices.findIndex((c) => c.best),
  );
}

export interface SimScore {
  clock: number;
  trust: number;
  budget: number;
  integrity: number;
  quality: number;
  bestPicks: number;
  steps: number;
  grade: 'S' | 'A' | 'B' | 'C' | 'D';
  rating: string;
}

const clamp = (n: number) => Math.max(0, Math.min(100, n));

/**
 * Score a run. `picks[i]` is the chosen option index for the i-th step of
 * flatSteps(sim). Trust/budget/integrity start at 100 and are pushed around
 * by each call; the clock only ever climbs.
 */
export function simScore(sim: Sim, picks: number[]): SimScore {
  const steps = flatSteps(sim);
  let clock = 0;
  let trust = 100;
  let budget = 100;
  let integrity = 100;
  let bestPicks = 0;
  steps.forEach((step, i) => {
    const pick = step.choices[picks[i] ?? 0] ?? step.choices[0];
    clock += Math.max(0, pick.effect.clock);
    trust = clamp(trust + pick.effect.trust);
    budget = clamp(budget + pick.effect.budget);
    integrity = clamp(integrity + pick.effect.integrity);
    if (picks[i] === bestIndex(step)) bestPicks += 1;
  });
  const quality = Math.round((trust + budget + integrity) / 3);
  const grade = gradeFor(steps.length, bestPicks);
  return { clock, trust: Math.round(trust), budget: Math.round(budget), integrity: Math.round(integrity), quality, bestPicks, steps: steps.length, grade, rating: ratingFor(grade) };
}

function gradeFor(steps: number, bestPicks: number): 'S' | 'A' | 'B' | 'C' | 'D' {
  const ratio = bestPicks / Math.max(1, steps);
  if (bestPicks === steps) return 'S';
  if (ratio >= 0.8) return 'A';
  if (ratio >= 0.6) return 'B';
  if (ratio >= 0.4) return 'C';
  return 'D';
}

function ratingFor(grade: 'S' | 'A' | 'B' | 'C' | 'D'): string {
  switch (grade) {
    case 'S':
      return 'Flawless command. Every call was the reference play — this is the run you rehearse for.';
    case 'A':
      return 'Strong command. One deviation from the reference play — read the after-action closely.';
    case 'B':
      return 'Held the incident, at a cost. Several calls drifted; the debrief matters.';
    case 'C':
      return 'Rough command. The incident grew faster than the decisions — re-run it.';
    default:
      return 'The crisis ran you. Study the debrief, then run it again from the top.';
  }
}

/** How many reference calls were missed — maps to drill XP. */
export function simMisses(sim: Sim, picks: number[]): number {
  const steps = flatSteps(sim);
  return steps.reduce((acc, step, i) => acc + (picks[i] === bestIndex(step) ? 0 : 1), 0);
}
