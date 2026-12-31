import { useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { SCENARIOS, scoreDrill, drillRating, type DrillScore } from '../data/tabletop';

/** A fresh coin flip per step, redrawn on every run. */
const drawOrder = (n: number) => Array.from({ length: n }, () => Math.random() < 0.5);

/** Tabletop simulator: scenario drills with injects, scoring, after-action. */
export function TabletopTool() {
  const { awardTool, awardDrill } = useProgress();
  const [id, setId] = useState(SCENARIOS[0].id);
  const [log, setLog] = useState<boolean[]>([]);
  const [recorded, setRecorded] = useState(false);
  const [flips, setFlips] = useState(() => drawOrder(SCENARIOS[0].steps.length));
  const scenario = SCENARIOS.find((s) => s.id === id)!;
  const step = scenario.steps[log.length];
  const finished = log.length >= scenario.steps.length;
  const score: DrillScore = scoreDrill(log);

  const pick = (ok: boolean) => {
    const next = [...log, ok];
    setLog(next);
    if (next.length === scenario.steps.length) {
      const s = scoreDrill(next);
      awardDrill(scenario.id, s.poor);
      setRecorded(true);
    }
  };

  const restart = (nid = id) => {
    setId(nid);
    setLog([]);
    setRecorded(false);
    setFlips(drawOrder(SCENARIOS.find((s) => s.id === nid)!.steps.length));
  };

  const calls: [string, boolean][] = step ? [[step.good, true], [step.bad, false]] : [];
  const opts = flips[log.length] ? calls.reverse() : calls;

  return (
    <Card>
      <h2 className="text-2xl font-bold mb-2">Tabletop simulator</h2>
      <p className="rd-muted text-sm">Discussion-based drills: no systems touched, decisions exercised. Each poor call costs clock, trust, budget and data integrity.</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {SCENARIOS.map((s) => (
          <Button key={s.id} aria-pressed={s.id === id} onClick={() => restart(s.id)}>
            {s.name}{s.track === 'dfir' ? ' 🛡' : ''}
          </Button>
        ))}
      </div>
      <p className="mt-3 font-semibold">{scenario.blurb}</p>
      <p role="status" className="rd-muted mt-2 text-sm font-bold">
        Clock +{score.hours}h · Trust {score.trust}/100 · Budget {score.budget}/100 · Data integrity {score.integrity}/100
      </p>
      {!finished && step && (
        <div className="mt-4">
          <p className="rd-muted text-xs uppercase tracking-wide font-semibold">Inject {log.length + 1} of {scenario.steps.length}</p>
          <p className="my-2 text-lg font-semibold">{step.inject}</p>
          {opts.map(([text, ok]) => (
            <Button key={text} className="mb-2 block w-full text-left" onClick={() => pick(ok)}>{text}</Button>
          ))}
        </div>
      )}
      {finished && (
        <div className="mt-4 rounded-xl border-2 border-indigo-500 p-4" role="status">
          <h3 className="text-xl font-bold">After-action review</h3>
          <p className="mt-1 font-semibold">{drillRating(score)}{recorded && ` (+${Math.max(10, 40 - score.poor * 10)} XP)`}</p>
          <ol className="mt-3 list-decimal pl-6 text-sm">
            {scenario.steps.map((s, i) => (
              <li key={s.inject} className="my-2">
                {log[i] ? '✅' : '⚠️'} <b>{s.inject}</b> → {s.good}. {s.why}
              </li>
            ))}
          </ol>
          <Button className="mt-3" variant="solid" onClick={() => restart()}>Run again</Button>
        </div>
      )}
    </Card>
  );
}
