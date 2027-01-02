/**
 * Daily Drill — deterministic daily question sets and streak logic.
 * Pure logic, no React, no storage: node:test pins the determinism.
 */

export interface DrillQuestion {
  id: string;
  track: string;
  topic: string;
  question: string;
  options: string[];
  answerIndex: number;
  rationale: string;
}

/** Local-time day key (YYYY-MM-DD) so "today" means the learner's today. */
export function dayKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Deterministic 32-bit seed from a date string. */
export function seedFrom(dateISO: string): number {
  let h = 2166136261;
  for (let i = 0; i < dateISO.length; i++) {
    h ^= dateISO.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** mulberry32 — small, fast, good enough to shuffle a question pool. */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * The day's drill: `count` questions drawn deterministically from the pool,
 * alternating tracks so both schools get airtime. Same date → same set,
 * everywhere, forever. Avoids questions answered in the last `avoidDays`
 * when the pool is large enough (a gentle spaced-repetition bias).
 */
export function dailySet(
  dateISO: string,
  questions: DrillQuestion[],
  count = 5,
  answered: Record<string, { correct: boolean; at: string }> = {},
  avoidDays = 6,
): DrillQuestion[] {
  if (questions.length === 0 || count <= 0) return [];
  const rnd = mulberry32(seedFrom(dateISO));
  const pool = [...questions];
  // Fisher-Yates with the seeded generator — deterministic shuffle.
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const cutoff = Date.now() - avoidDays * 86400000;
  const fresh = pool.filter((q) => !(answered[q.id] && Date.parse(answered[q.id].at) > cutoff));
  const pickFrom = fresh.length >= count ? fresh : pool;
  // Alternate tracks from the shuffled pool so both schools appear.
  const byTrack: Record<string, DrillQuestion[]> = {};
  for (const q of pickFrom) (byTrack[q.track] ??= []).push(q);
  const tracks = Object.keys(byTrack).sort();
  const out: DrillQuestion[] = [];
  let ti = 0;
  while (out.length < count && tracks.some((t) => byTrack[t].length > 0)) {
    const t = tracks[ti % tracks.length];
    const q = byTrack[t].shift();
    if (q && !out.includes(q)) out.push(q);
    ti++;
  }
  return out;
}

export interface Streak {
  /** Consecutive days ending today (or yesterday, if today is not done yet). */
  count: number;
  /** Longest run ever. */
  best: number;
  /** The last completed day, if any. */
  last: string | null;
}

export interface DayCell {
  key: string;
  done: { score: number; total: number } | null;
}

/** The trailing `n` day cells ending today, oldest first — for streak strips. */
export function lastNDays(done: Record<string, { score: number; total: number }>, n: number, now = new Date()): DayCell[] {
  const out: DayCell[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
    const key = dayKey(d);
    out.push({ key, done: done[key] ?? null });
  }
  return out;
}

/** Streak from a map of completed day keys → records. */
export function streakFrom(done: Record<string, unknown>, todayISO: string): Streak {
  const dates = [...new Set(Object.keys(done))].sort();
  if (dates.length === 0) return { count: 0, best: 0, last: null };

  const toDay = (iso: string) => Math.floor(Date.parse(`${iso}T12:00:00Z`) / 86400000);
  const today = toDay(todayISO);
  const set = new Set(dates.map(toDay));

  let best = 1;
  let run = 1;
  const sorted = [...set].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1] + 1) run++;
    else run = 1;
    best = Math.max(best, run);
  }

  // Current streak: walk back from today (or yesterday if today is not done).
  let anchor = set.has(today) ? today : today - 1;
  let count = 0;
  while (set.has(anchor)) {
    count++;
    anchor--;
  }
  return { count, best: Math.max(best, count), last: dates[dates.length - 1] };
}
