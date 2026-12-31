import { useState } from 'react';
import { Button, Card, Progress } from '../components/ui';
import { useProgress } from '../state/progress';
import { READINESS_ITEMS, readinessScore, readinessVerdict } from './logic';

const OPTIONS = ['No', 'Partly', 'Yes, with evidence'] as const;

/** Organisational readiness check: 12 areas, honest scoring, next actions. */
export function ReadinessTool() {
  const { state, awardTool, submitReadiness } = useProgress();
  const [answers, setAnswers] = useState<number[]>(() => (state.readiness ? Array(READINESS_ITEMS.length).fill(0) : Array(READINESS_ITEMS.length).fill(0)));
  const [touched, setTouched] = useState(false);
  const [saved, setSaved] = useState<number | null>(state.readiness?.score ?? null);

  const set = (i: number, v: number) => {
    setAnswers((a) => a.map((x, j) => (j === i ? v : x)));
    if (!touched) {
      setTouched(true);
      awardTool('readiness');
    }
  };

  const score = readinessScore(answers);
  const verdict = readinessVerdict(score);
  const gaps = READINESS_ITEMS.map((item, i) => ({ item, v: answers[i] || 0 })).filter((x) => x.v < 2).sort((a, b) => a.v - b.v).slice(0, 3);

  return (
    <Card>
      <h2 className="text-2xl font-bold">Readiness check</h2>
      <p className="rd-muted mt-1 text-sm">Answer honestly — nobody sees this but you. Saved only in this browser.</p>
      <div className="mt-4 space-y-4">
        {READINESS_ITEMS.map((item, i) => (
          <div key={item.area} className="border-b border-[color:var(--rd-line)] pb-3">
            <p><b>{item.area}:</b> {item.text}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {OPTIONS.map((label, n) => (
                <Button key={label} aria-pressed={answers[i] === n} onClick={() => set(i, n)}>{label}</Button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div role="status" className="mt-4 rounded-xl border-2 p-4" style={{ borderColor: verdict.tone === 'ok' ? 'var(--rd-ok)' : verdict.tone === 'warn' ? 'var(--rd-warn)' : 'var(--rd-bad)' }}>
        <h3 className="text-xl font-bold">{score}%: {verdict.label}</h3>
        <div className="mt-3"><Progress value={score} tone={verdict.tone === 'ok' ? 'emerald' : verdict.tone === 'warn' ? 'amber' : 'indigo'} label="Readiness score" /></div>
        {gaps.length > 0 && (
          <>
            <h4 className="mt-3 font-bold">Your next three moves</h4>
            <ul className="mt-1 list-disc pl-6 text-sm">
              {gaps.map(({ item }) => <li key={item.area}>Make this true: {item.text.toLowerCase()}.</li>)}
            </ul>
          </>
        )}
      </div>
      <div className="mt-4 flex gap-2">
        <Button variant="solid" onClick={() => { submitReadiness(answers); setSaved(score); }}>Save check · +30 XP once</Button>
        <Button onClick={() => { setAnswers(Array(READINESS_ITEMS.length).fill(0)); setSaved(null); }}>Reset</Button>
      </div>
      {saved !== null && <p className="rd-muted mt-2 text-sm">Saved at {saved}%. Previous saves are replaced — retake as often as you like.</p>}
    </Card>
  );
}
