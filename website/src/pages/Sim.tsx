import { useState } from 'react';
import { Button, Card, SectionTitle, Badge } from '../components/ui';
import { useProgress } from '../state/progress';
import { SIMS } from '../data/sims';
import { flatSteps, simScore, simMisses, bestIndex, type Sim } from '../lib/sim';

const GRADE_TONE: Record<string, string> = { S: 'var(--rd-ok)', A: 'var(--rd-ok)', B: 'var(--rd-warn)', C: '#fb923c', D: 'var(--rd-bad)' };

/** Crisis Command — playable, phase-based incident simulations. */
export default function SimPage() {
  const [id, setId] = useState(SIMS[0].id);
  const [picks, setPicks] = useState<number[]>([]);
  const [recorded, setRecorded] = useState(false);
  const { awardTool, awardDrill } = useProgress();

  const sim = SIMS.find((s) => s.id === id)!;
  const steps = flatSteps(sim);
  const finished = picks.length >= steps.length;
  const score = simScore(sim, picks);
  const step = finished ? null : steps[picks.length];
  const phaseName = sim.phases.find((p) => p.steps.some((s) => s === step))?.name;

  const pick = (i: number) => {
    awardTool('sim'); // idempotent: first deliberate use only
    const next = [...picks, i];
    setPicks(next);
    if (next.length === steps.length) {
      awardDrill(sim.id, simMisses(sim, next));
      setRecorded(true);
    }
  };

  const restart = (nid = id) => {
    setId(nid);
    setPicks([]);
    setRecorded(false);
  };

  return (
    <div className="space-y-4">
      <SectionTitle sub="Six playable incidents, three phases each. Every call moves the clock, trust, budget and data integrity — and the after-action shows the reference play. Crises are rehearsed here so they are survived out there.">
        Crisis Command
      </SectionTitle>

      <div className="flex flex-wrap gap-2">
        {SIMS.map((s) => (
          <Button key={s.id} aria-pressed={s.id === id} onClick={() => restart(s.id)}>
            {s.name}
            <Badge tone={s.track === 'dfir' ? 'dfir' : 'resilience'}>{s.track === 'dfir' ? 'DFIR' : 'Resilience'}</Badge>
          </Button>
        ))}
      </div>

      <SimRunner sim={sim} step={step} picks={picks} finished={finished} score={score} phaseName={phaseName} recorded={recorded} onPick={pick} onRestart={() => restart()} />

      {finished && (
        <Card>
          <h3 className="text-xl font-bold">Debrief — the durable lesson</h3>
          <ul className="mt-2 list-disc pl-6 text-sm">
            {sim.debrief.map((d) => (
              <li key={d} className="my-1">{d}</li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}

interface RunnerProps {
  sim: Sim;
  step: ReturnType<typeof flatSteps>[number] | null;
  picks: number[];
  finished: boolean;
  score: ReturnType<typeof simScore>;
  phaseName: string | undefined;
  recorded: boolean;
  onPick: (i: number) => void;
  onRestart: () => void;
}

function SimRunner({ sim, step, picks, finished, score, phaseName, recorded, onPick, onRestart }: RunnerProps) {
  const steps = flatSteps(sim);
  const misses = simMisses(sim, picks);
  return (
    <Card>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-2xl font-bold">{sim.name}</h2>
        <span className="flex items-center gap-2">
          <Badge tone={sim.difficulty === 'advanced' ? 'bad' : 'ok'}>{sim.difficulty}</Badge>
          <Badge tone="default">3 phases · {steps.length} decisions</Badge>
        </span>
      </div>
      <p className="rd-muted mt-1 text-sm">{sim.blurb}</p>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm font-bold" role="status" aria-live="polite">
        <span>⏱ Clock +{score.clock}h</span>
        <span>🤝 Trust {score.trust}/100</span>
        <span>💰 Budget {score.budget}/100</span>
        <span>🧬 Integrity {score.integrity}/100</span>
      </div>
      <div className="mt-1 h-2 w-full rounded-full border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)]" aria-hidden="true">
        <div className="h-full rounded-full bg-indigo-500" style={{ width: `${(picks.length / Math.max(1, steps.length)) * 100}%` }} />
      </div>

      {!finished && step && (
        <div className="mt-4">
          <p className="rd-muted text-xs font-semibold uppercase tracking-wide">{phaseName} · decision {picks.length + 1} of {steps.length}</p>
          <p className="my-2 text-lg font-semibold">{step.inject}</p>
          {step.context && <p className="rd-muted mb-2 text-sm italic">{step.context}</p>}
          {step.choices.map((c, i) => (
            <Button key={c.text} className="mb-2 block w-full text-left" onClick={() => onPick(i)}>
              {c.text}
            </Button>
          ))}
        </div>
      )}

      {finished && (
        <div className="mt-4 rounded-xl border-2 p-4" role="status" style={{ borderColor: GRADE_TONE[score.grade] }}>
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-4xl font-extrabold" style={{ color: GRADE_TONE[score.grade] }}>{score.grade}</span>
            <div>
              <h3 className="text-xl font-bold">{score.rating}</h3>
              <p className="rd-muted text-sm">
                {score.bestPicks}/{score.steps} reference calls · clock +{score.clock}h · trust {score.trust} · budget {score.budget} · integrity {score.integrity}
                {recorded && ` (+${Math.max(10, 40 - misses * 10)} XP)`}
              </p>
            </div>
          </div>
          <h4 className="mt-3 font-bold">After-action — what each decision meant</h4>
          <ol className="mt-1 list-decimal pl-6 text-sm">
            {steps.map((s, i) => {
              const best = s.choices[bestIndex(s)];
              const chosen = s.choices[picks[i] ?? 0];
              const okCall = picks[i] === bestIndex(s);
              return (
                <li key={s.inject} className="my-2">
                  <b>{s.inject}</b>
                  <br />
                  {okCall ? '✅ ' : '⚠️ '}You: {chosen.text}
                  {!okCall && (
                    <>
                      <br />
                      <span className="rd-muted">Reference play: {best.text}. {best.note}</span>
                    </>
                  )}
                  {okCall && <span className="rd-muted"> {chosen.note}</span>}
                </li>
              );
            })}
          </ol>
          <Button className="mt-3" variant="solid" onClick={onRestart}>Run it again</Button>
        </div>
      )}
    </Card>
  );
}
