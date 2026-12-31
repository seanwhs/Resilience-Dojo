import { useMemo, useState } from 'react';
import { Button, Card, SectionTitle } from '../components/ui';
import { useProgress } from '../state/progress';
import { topicStats } from '../lib/stats';
import quizResilience from '../data/quiz-resilience.json';
import quizDfir from '../data/quiz-dfir.json';
import { XP } from '../data/belts';

export interface Q {
  id: string;
  track: string;
  topic: string;
  question: string;
  options: string[];
  answerIndex: number;
  rationale: string;
}

export const ALL_QUESTIONS: Q[] = [...(quizResilience as { items: Q[] }).items, ...(quizDfir as { items: Q[] }).items];

const shuffle = <T,>(arr: T[]): T[] => [...arr].sort(() => Math.random() - 0.5);

/** Quiz engine over the merged 97-question bank, with weak-topic practice. */
export default function Quiz() {
  const { state, awardQuiz, awardTopic } = useProgress();
  const [set, setSet] = useState<Q[] | null>(null);
  const [setTitle, setSetTitle] = useState('');
  const [i, setI] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const [wrong, setWrong] = useState<Q[]>([]);

  const stats = useMemo(() => topicStats(state.quiz, ALL_QUESTIONS), [state.quiz]);
  const tracks = ['All', 'resilience', 'dfir'];
  const [trackFilter, setTrackFilter] = useState<string>(() => new URLSearchParams(window.location.hash.split('?')[1] ?? '').get('track') ?? 'All');

  const pool = ALL_QUESTIONS.filter((q) => trackFilter === 'All' || q.track === trackFilter);
  const topics = ['All', ...new Set(pool.map((q) => q.topic))];

  const start = (list: Q[], title: string) => {
    setSet(shuffle(list));
    setSetTitle(title);
    setI(0);
    setPick(null);
    setWrong([]);
  };

  const record = (q: Q, choice: number) => {
    const correct = choice === q.answerIndex;
    awardQuiz(q.id, choice, correct);
    if (correct) {
      const s = stats[q.topic];
      const answered = (s?.answered ?? 0) + (state.quiz[q.id] ? 0 : 1);
      const correctCount = (s?.correct ?? 0) + (state.quiz[q.id]?.correct ? 0 : 1);
      if (answered >= 5 && correctCount / answered >= 0.8) awardTopic(q.topic);
    }
    if (!correct) setWrong((w) => [...w, q]);
  };

  if (!set) {
    const weakTopics = Object.entries(stats)
      .filter(([t, s]) => s.answered >= 2 && s.correct / s.answered < 0.7)
      .map(([t]) => t);
    return (
      <div>
        <SectionTitle sub={`${ALL_QUESTIONS.length} questions across both schools — every answer shows the reasoning, and correct first answers earn +${XP.quizCorrect} XP.`}>
          Quiz
        </SectionTitle>
        <Card>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rd-muted text-sm font-semibold">School:</span>
            {tracks.map((t) => (
              <Button key={t} aria-pressed={trackFilter === t} onClick={() => setTrackFilter(t)}>{t === 'All' ? 'All' : t === 'dfir' ? 'DFIR' : 'Resilience'}</Button>
            ))}
          </div>
          <div className="mt-4">
            <span className="rd-muted text-sm font-semibold">Pick a topic:</span>
            <div className="mt-2 flex flex-wrap gap-2">
              {topics.map((t) => (
                <Button key={t} onClick={() => start(pool.filter((q) => t === 'All' || q.topic === t), t === 'All' ? (trackFilter === 'All' ? 'Everything' : trackFilter) : t)}>
                  {t}{t !== 'All' && stats[t] ? ` · ${Math.round((100 * stats[t].correct) / stats[t].answered)}%` : ''}
                </Button>
              ))}
            </div>
          </div>
          {weakTopics.length > 0 && (
            <div className="mt-4">
              <Button variant="solid" onClick={() => start(pool.filter((q) => weakTopics.includes(q.topic)), 'Weak topics')}>
                Practise weak topics ({weakTopics.length})
              </Button>
            </div>
          )}
          <div className="rd-muted mt-5 space-y-1 text-sm">
            {Object.keys(stats).length === 0 && <p>No attempts yet — every topic above is a fresh start.</p>}
            {Object.entries(stats).map(([t, s]) => (
              <p key={t}>
                {t}: {Math.round((100 * s.correct) / s.answered)}% of {s.answered}
                {s.correct / s.answered < 0.7 ? ' (revise)' : s.answered >= 5 && s.correct / s.answered >= 0.8 ? ' (mastered ✓)' : ''}
              </p>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  if (i >= set.length) {
    return (
      <Card>
        <h1 className="text-3xl font-extrabold">{setTitle} — score {set.length - wrong.length}/{set.length}</h1>
        {wrong.map((q) => (
          <p key={q.id} className="my-3">
            <b>{q.question}</b>
            <br />
            {q.options[q.answerIndex]}. {q.rationale}
          </p>
        ))}
        {wrong.length > 0 && <Button variant="solid" onClick={() => start(wrong, 'Retry missed')}>Retry missed ({wrong.length})</Button>}
        <Button className="ml-2" onClick={() => setSet(null)}>Back to topics</Button>
      </Card>
    );
  }

  const q = set[i];
  return (
    <Card>
      <small className="rd-muted">{q.track} · {q.topic} · {i + 1}/{set.length}</small>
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
          <Button variant="solid" onClick={() => { setI(i + 1); setPick(null); }}>{i + 1 >= set.length ? 'See results' : 'Next'}</Button>
        </>
      )}
    </Card>
  );
}
