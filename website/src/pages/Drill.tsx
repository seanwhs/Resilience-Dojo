import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, SectionTitle } from '../components/ui';
import { useProgress } from '../state/progress';
import { ALL_QUESTIONS, type Q } from './Quiz';
import { dailySet, dayKey, streakFrom } from '../lib/drill';
import { XP } from '../data/belts';

/**
 * Daily Drill — the same five questions for everyone, everywhere, every day.
 * Deterministic by date, so colleagues can compare answers over coffee.
 */
export default function Drill() {
  const { state, awardQuiz, awardDaily } = useProgress();
  const today = dayKey(new Date());
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  // The set is fixed at mount: the same five questions for the whole session,
  // regardless of what you answer along the way (state.quiz must NOT be a
  // dependency, or answering question 1 would reshuffle questions 2-5).
  const [set] = useState<Q[]>(() => dailySet(today, ALL_QUESTIONS as unknown as Q[], 5, state.quiz));
  const streak = useMemo(() => streakFrom(state.daily, today), [state.daily, today]);
  const done = state.daily[today];

  const record = (q: Q, choice: number) => {
    const correct = choice === q.answerIndex;
    if (correct) setScore((s) => s + 1);
    awardQuiz(q.id, choice, correct);
  };

  const finish = (finalScore: number) => {
    setPick(null);
    setI(0);
    setScore(0);
    awardDaily(today, finalScore, set.length);
  };

  const isDone = !!done;

  if (isDone) {
    return (
      <div className="space-y-4">
        <SectionTitle sub={`Today's drill is banked: ${done.score}/${done.total}. Come back tomorrow — the set changes at midnight.`}>
          Daily drill
        </SectionTitle>
        <StreakCard streak={streak} />
        <Card>
          <p className="font-bold">Results so far this month</p>
          <ul className="rd-muted mt-2 space-y-1 text-sm">
            {Object.entries(state.daily)
              .sort((a, b) => (a[0] < b[0] ? 1 : -1))
              .slice(0, 10)
              .map(([d, r]) => (
                <li key={d}>
                  {d}: {r.score}/{r.total}
                </li>
              ))}
          </ul>
          <p className="rd-muted mt-3 text-sm">
            Want more? The <Link className="underline text-indigo-300" to="/quiz">topic quiz</Link> and{' '}
            <Link className="underline text-indigo-300" to="/tools/tabletop">tabletop drills</Link> are always open.
          </p>
        </Card>
      </div>
    );
  }

  if (i >= set.length) {
    return (
      <div className="space-y-4">
        <SectionTitle sub={`A clean run banks +${XP.daily} XP and keeps the streak alive.`}>Daily drill</SectionTitle>
        <Card>
          <h2 className="text-2xl font-extrabold">Today: {score}/{set.length}</h2>
          <p className="rd-muted mt-1 text-sm">{streakReview(score, set.length, streak)}</p>
          <Button variant="solid" className="mt-4" onClick={() => finish(score)}>Bank today's result</Button>
        </Card>
      </div>
    );
  }

  const q = set[i];
  return (
    <div className="space-y-4">
      <SectionTitle sub={`Five questions, the same worldwide for ${today}. Answer all five, then bank the result.`}>
        Daily drill
      </SectionTitle>
      <StreakCard streak={streak} />
      <Card>
        <small className="rd-muted">
          {q.track} · {q.topic} · {i + 1}/{set.length}
        </small>
        <h2 className="text-xl font-bold my-3">{q.question}</h2>
        {q.options.map((o, n) => (
          <Button
            key={o}
            disabled={pick !== null}
            className={`mb-2 block w-full text-left ${pick !== null && n === q.answerIndex ? '!border-emerald-500 !bg-emerald-700 text-white' : pick === n ? '!border-rose-500 !bg-rose-700 text-white' : ''}`}
            onClick={() => {
              setPick(n);
              record(q, n);
            }}
          >
            {o}
          </Button>
        ))}
        {pick !== null && (
          <>
            <p className="my-3" role="status">
              <b>{pick === q.answerIndex ? 'Correct. ' : 'Not quite. '}</b>
              {q.rationale}
            </p>
            <Button
              variant="solid"
              onClick={() => {
                setI(i + 1);
                setPick(null);
              }}
            >
              {i + 1 >= set.length ? 'See result' : 'Next'}
            </Button>
          </>
        )}
      </Card>
    </div>
  );
}

function StreakCard({ streak }: { streak: { count: number; best: number; last: string | null } }) {
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-4">
        <div className="text-center">
          <div className="text-3xl font-extrabold">{streak.count}</div>
          <div className="rd-muted text-xs">day streak</div>
        </div>
        <div className="text-center">
          <div className="text-3xl font-extrabold">{streak.best}</div>
          <div className="rd-muted text-xs">best streak</div>
        </div>
        <div className="flex-1 min-w-[180px]">
          <p className="text-sm font-semibold">
            {streak.count === 0
              ? 'No streak yet — today is day one.'
              : streak.count === 1
                ? 'One day. Every black belt started here.'
                : `${streak.count} consecutive days. Keep the chain unbroken.`}
          </p>
          <p className="rd-muted mt-1 text-xs">Streaks survive a missed day only if you complete it before the next.</p>
        </div>
        {streak.count >= 7 && <Badge tone="ok">7+ streak</Badge>}
      </div>
    </Card>
  );
}

function streakReview(score: number, total: number, streak: { count: number }): string {
  if (score === total) return 'A perfect daily. The streak continues, and so does the compounding.';
  if (score >= total - 1) return `Solid day. ${streak.count > 0 ? 'The streak continues.' : 'Bank it and start the streak.'}`;
  if (score >= Math.ceil(total / 2)) return 'Bumps, but banked — tomorrow’s five questions will feel different.';
  return 'A rough day is still a trained day — the rationale you just read is the training.';
}
