/**
 * Unified progress store for the whole dojo — one localStorage key, one React
 * context. Every award is idempotent (first-time only) so XP can't be farmed
 * by repeating the same action. Legacy keys from the pre-merge site
 * (`res-quiz`, `res-ready`) are migrated once on first load.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { XP, beltFor, isSensei, BELTS, type Belt } from '../data/belts';
import { readinessScore } from '../tools/logic';

export const STORE_KEY = 'res.dojo.v2';
const THEME_KEY = 'res.dojo.theme';
const LEGACY_QUIZ = 'res-quiz';
const LEGACY_READY = 'res-ready';

export interface QuizRec {
  choice: number;
  correct: boolean;
  at: string;
}

export interface DojoState {
  version: 2;
  xp: number;
  /** lesson slug (or track/slug for extras) -> completion timestamp */
  lessons: Record<string, string>;
  /** quiz id -> last answer record */
  quiz: Record<string, QuizRec>;
  /** topics already awarded the mastery bonus */
  topics: Record<string, string>;
  /** scenario id -> completion record */
  drills: Record<string, { at: string; poor: number }>;
  /** flashcard term -> known record */
  flash: Record<string, string>;
  /** tool id -> first deliberate use */
  tools: Record<string, string>;
  /** day key (YYYY-MM-DD) -> daily drill result; powers the streak */
  daily: Record<string, { score: number; total: number }>;
  readiness: { at: string; score: number } | null;
  updatedAt: string;
}

export function emptyState(): DojoState {
  return { version: 2, xp: 0, lessons: {}, quiz: {}, topics: {}, drills: {}, flash: {}, tools: {}, daily: {}, readiness: null, updatedAt: new Date(0).toISOString() };
}

const now = () => new Date().toISOString();

function load(): DojoState {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Partial<DojoState>;
      if (p.version === 2) {
        return {
          version: 2,
          xp: typeof p.xp === 'number' ? p.xp : 0,
          lessons: p.lessons ?? {},
          quiz: p.quiz ?? {},
          topics: p.topics ?? {},
          drills: p.drills ?? {},
          flash: p.flash ?? {},
          tools: p.tools ?? {},
          daily: validateDaily(p.daily),
          readiness: p.readiness ?? null,
          updatedAt: p.updatedAt ?? now(),
        };
      }
    }
  } catch {
    /* corrupt storage — start clean */
  }
  return migrateLegacy();
}

/** Pull the two old keys into v2 so nobody's progress resets after the merge. */
function migrateLegacy(): DojoState {
  const state = emptyState();
  try {
    const legacy = JSON.parse(localStorage.getItem(LEGACY_QUIZ) ?? '{}') as Record<string, [number, number]>;
    let xp = 0;
    for (const [topic, [c, n]] of Object.entries(legacy)) {
      // Old stats are aggregates per topic, not per question — convert the
      // accuracy into topic XP at the same rate (correct × quizCorrect).
      if (n > 0 && c > 0) {
        xp += c * XP.quizCorrect;
        state.topics[`legacy:${topic}`] = now();
      }
    }
    const ready = localStorage.getItem(LEGACY_READY);
    if (ready) {
      const answers = JSON.parse(ready);
      if (Array.isArray(answers) && answers.length > 0) {
        state.readiness = { at: now(), score: readinessScore(answers) };
        xp += XP.readiness;
      }
    }
    state.xp = xp;
    if (xp > 0) state.updatedAt = now();
  } catch {
    /* ignore */
  }
  return state;
}

/**
 * Shape-validate the daily drill map: every value must be {score, total}
 * numbers. A malformed stored value (old save, hand-edited, corrupted) must
 * never crash a second visit — it is dropped, not trusted.
 */
function validateDaily(raw: unknown): Record<string, { score: number; total: number }> {
  const out: Record<string, { score: number; total: number }> = {};
  if (raw && typeof raw === 'object') {
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (v && typeof v === 'object') {
        const r = v as { score?: unknown; total?: unknown };
        if (typeof r.score === 'number' && Number.isFinite(r.score) && typeof r.total === 'number' && Number.isFinite(r.total)) {
          out[k] = { score: r.score, total: r.total };
        }
      }
    }
  }
  return out;
}

function persist(state: DojoState): DojoState {
  const next = { ...state, updatedAt: now() };
  try {
    localStorage.setItem(STORE_KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked — in-memory state stays usable */
  }
  return next;
}

interface Ctx {
  state: DojoState;
  belt: { belt: Belt; index: number; next: Belt | null; progress: number };
  sensei: boolean;
  awardLesson: (slug: string) => void;
  awardQuiz: (id: string, choice: number, correct: boolean) => void;
  awardTopic: (topic: string) => void;
  awardDrill: (id: string, poor: number) => void;
  awardFlash: (term: string) => void;
  awardTool: (id: string) => void;
  awardDaily: (dayKey: string, score: number, total: number) => void;
  submitReadiness: (answers: number[]) => void;
  reset: () => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  lastAward: string | null;
}

const ProgressCtx = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<DojoState>(() => (typeof window === 'undefined' ? emptyState() : load()));
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === 'light' || t === 'dark') return t;
    } catch {
      /* ignore */
    }
    return 'dark';
  });
  const [lastAward, setLastAward] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* ignore */
    }
  }, [theme]);

  // Persist a freshly-migrated legacy state once, so the upgrade is sticky.
  useEffect(() => {
    try {
      if (localStorage.getItem(STORE_KEY) === null && (state.xp > 0 || Object.keys(state.lessons).length > 0 || state.readiness)) {
        persist(state);
      }
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const award = useCallback((gain: number, label: string, apply: (s: DojoState) => DojoState | null) => {
    setState((s) => {
      const next = apply(s);
      if (!next) return s; // already awarded — no change, no toast
      const withXp = { ...next, xp: next.xp + gain };
      setLastAward(gain > 0 ? `+${gain} XP · ${label}` : label);
      return persist(withXp);
    });
  }, []);

  const api = useMemo<Ctx>(() => {
    const mark = (s: DojoState, key: keyof DojoState, id: string) =>
      (s[key] as Record<string, unknown>)[id] !== undefined ? null : s;
    return {
      state,
      belt: beltFor(state.xp),
      sensei: isSensei(state.xp),
      lastAward,
      awardLesson: (slug) =>
        award(XP.lesson, 'lesson complete', (s) => {
          if (mark(s, 'lessons', slug) === null) return null;
          return { ...s, lessons: { ...s.lessons, [slug]: now() } };
        }),
      awardQuiz: (id, choice, correct) =>
        award(correct ? XP.quizCorrect : 0, correct ? 'correct answer' : 'answer logged', (s) => {
          const had = s.quiz[id];
          if (had?.correct && correct) return null; // already banked — no double XP, no state churn
          return { ...s, quiz: { ...s.quiz, [id]: { choice, correct, at: now() } } };
        }),
      awardTopic: (topic) =>
        award(XP.topicMastered, `topic mastered: ${topic}`, (s) => {
          if (mark(s, 'topics', topic) === null) return null;
          return { ...s, topics: { ...s.topics, [topic]: now() } };
        }),
      awardDrill: (id, poor) =>
        award(poor === 0 ? XP.drill : Math.max(10, XP.drill - poor * 10), 'drill completed', (s) => {
          if (mark(s, 'drills', id) === null) return null;
          return { ...s, drills: { ...s.drills, [id]: { at: now(), poor } } };
        }),
      awardFlash: (term) =>
        award(XP.flashKnown, 'flashcard known', (s) => {
          if (mark(s, 'flash', term) === null) return null;
          return { ...s, flash: { ...s.flash, [term]: now() } };
        }),
      awardTool: (id) =>
        award(XP.tool, 'tool used', (s) => {
          if (mark(s, 'tools', id) === null) return null;
          return { ...s, tools: { ...s.tools, [id]: now() } };
        }),
      awardDaily: (dayKey, score, total) =>
        award(XP.daily, `daily drill ${score}/${total}`, (s) => {
          if (mark(s, 'daily', dayKey) === null) return null;
          return { ...s, daily: { ...s.daily, [dayKey]: { score, total } } };
        }),
      submitReadiness: (answers) =>
        award(XP.readiness, 'readiness check', (s) => ({
          ...s,
          readiness: { at: now(), score: readinessScore(answers) },
        })),
      reset: () => {
        try {
          localStorage.removeItem(STORE_KEY);
        } catch {
          /* ignore */
        }
        setState(emptyState());
        setLastAward(null);
      },
      theme,
      toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
    };
  }, [state, theme, lastAward, award]);

  return <ProgressCtx.Provider value={api}>{children}</ProgressCtx.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressCtx);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}

/** Belt ladder list for dashboards. */
export function beltList(): Belt[] {
  return BELTS;
}
