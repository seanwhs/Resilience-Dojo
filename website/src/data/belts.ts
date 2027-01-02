/** Belt ladder and XP rules — pure functions so tests can pin the economics. */

export interface Belt {
  name: string;
  min: number;
  color: string;
  dark: string;
}

/** Ordered ladder; a learner holds the highest belt whose threshold is met. */
export const BELTS: Belt[] = [
  { name: 'White', min: 0, color: '#e7e5e4', dark: '#57534e' },
  { name: 'Yellow', min: 150, color: '#facc15', dark: '#a16207' },
  { name: 'Orange', min: 400, color: '#fb923c', dark: '#c2410c' },
  { name: 'Green', min: 800, color: '#4ade80', dark: '#15803d' },
  { name: 'Blue', min: 1300, color: '#60a5fa', dark: '#1d4ed8' },
  { name: 'Brown', min: 1900, color: '#b45309', dark: '#7c2d12' },
  { name: 'Black', min: 2600, color: '#292524', dark: '#e7e5e4' },
];

/** Honorary rank once XP approaches the practical ceiling of the curriculum. */
export const SENSEI_XP = 3200;

/** XP awarded once per achievement. Budget below sums to ~3.6k across the site. */
export const XP = {
  lesson: 30,        // mark a lesson complete
  quizCorrect: 15,   // first correct answer per question
  topicMastered: 25, // >= 80% on >= 5 answered questions in one topic
  drill: 40,         // finish a tabletop scenario
  readiness: 30,     // submit the readiness check
  flashKnown: 5,     // mark a flashcard as known
  tool: 10,          // first deliberate use of a tool
  daily: 25,         // finish the Daily Drill (once per day)
} as const;

export function beltFor(xp: number): { belt: Belt; index: number; next: Belt | null; progress: number } {
  let index = 0;
  for (let i = 0; i < BELTS.length; i++) if (xp >= BELTS[i].min) index = i;
  const belt = BELTS[index];
  const next = BELTS[index + 1] ?? null;
  const span = next ? next.min - belt.min : Math.max(1, SENSEI_XP - belt.min);
  const progress = Math.max(0, Math.min(1, (xp - belt.min) / span));
  return { belt, index, next, progress };
}

export function isSensei(xp: number): boolean {
  return xp >= SENSEI_XP;
}
