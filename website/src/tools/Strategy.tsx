import { useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { recommend, type StrategyInput } from '../lib/strategy';

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

const INPUTS: { key: keyof StrategyInput; title: string; options: { label: string; value: number }[] }[] = [
  {
    key: 'hourlyLoss',
    title: 'Revenue at risk per hour down',
    options: [
      { label: '$5k/h', value: 5000 },
      { label: '$20k/h', value: 20000 },
      { label: '$100k/h', value: 100000 },
      { label: '$1M/h', value: 1000000 },
    ],
  },
  {
    key: 'outagesPerYear',
    title: 'Disruptive outages a year you would expect',
    options: [
      { label: 'Rare (0.2)', value: 0.2 },
      { label: 'Yearly (1)', value: 1 },
      { label: 'Several (3)', value: 3 },
    ],
  },
  {
    key: 'rtoTarget',
    title: 'RTO the business signed up to',
    options: [
      { label: '1 hour', value: 1 },
      { label: '4 hours', value: 4 },
      { label: '24 hours', value: 24 },
      { label: '72 hours', value: 72 },
    ],
  },
  {
    key: 'rpoTarget',
    title: 'RPO the business signed up to',
    options: [
      { label: 'Near zero', value: 0.01 },
      { label: '15 min', value: 0.25 },
      { label: '1 hour', value: 1 },
      { label: '24 hours', value: 24 },
    ],
  },
  {
    key: 'budget',
    title: 'Annual DR budget ceiling',
    options: [
      { label: '$15k', value: 15000 },
      { label: '$70k', value: 70000 },
      { label: '$160k', value: 160000 },
      { label: '$500k', value: 500000 },
    ],
  },
  {
    key: 'capability',
    title: 'Team capability to run complex failover',
    options: [
      { label: 'None today', value: 0 },
      { label: 'Some, keen', value: 1 },
      { label: 'Strong & practised', value: 2 },
    ],
  },
];

/** Recovery strategy selector: four postures, scored against real constraints. */
export function StrategyTool() {
  const { awardTool } = useProgress();
  const [input, setInput] = useState<StrategyInput>({ hourlyLoss: 20000, outagesPerYear: 1, rtoTarget: 4, rpoTarget: 1, budget: 70000, capability: 1 });
  const [touched, setTouched] = useState(false);
  const touch = (patch: Partial<StrategyInput>) => {
    if (!touched) {
      setTouched(true);
      awardTool('strategy');
    }
    setInput((v) => ({ ...v, ...patch }));
  };
  const v = recommend(input);

  return (
    <Card>
      <h2 className="text-2xl font-bold">Recovery strategy selector</h2>
      <p className="rd-muted mt-1 text-sm">
        Four postures, one ladder: backup-restore → pilot light → warm standby → active-active. Promises are matched against
        budget, RTO/RPO and the team that has to run it at 3 AM — because an unaffordable plan is fiction, and an unrunnable one
        is worse.
      </p>
      <div className="mt-4 space-y-3">
        {INPUTS.map((q) => (
          <div key={q.key}>
            <p className="font-semibold">{q.title}</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {q.options.map((o) => (
                <Button key={o.label} aria-pressed={input[q.key] === o.value} onClick={() => touch({ [q.key]: o.value } as Partial<StrategyInput>)}>
                  {o.label}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div role="status" className="mt-5 rounded-xl border-2 border-indigo-500 p-4">
        <h3 className="text-lg font-bold">{v.headline}</h3>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left">Posture</th>
                <th className="text-right">RTO</th>
                <th className="text-right">RPO</th>
                <th className="text-right">Run / yr</th>
                <th className="text-right">Expected loss</th>
                <th className="text-right">Total</th>
                <th className="text-left">Fits?</th>
              </tr>
            </thead>
            <tbody>
              {v.rows.map((r) => (
                <tr key={r.name} className={v.best?.name === r.name ? 'font-bold' : ''}>
                  <td>{r.name}</td>
                  <td className="text-right">{r.rtoHours}h</td>
                  <td className="text-right">{r.rpoHours}h</td>
                  <td className="text-right">{money(r.run)}</td>
                  <td className="text-right">{money(r.loss)}</td>
                  <td className="text-right">{money(r.total)}</td>
                  <td>{r.feasible ? '✅' : '✗'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-3 list-disc pl-6 text-sm">
          {v.rows.map((r) => (
            <li key={r.name}>
              <b>{r.name}</b> — {r.why}
            </li>
          ))}
        </ul>
        <h4 className="mt-3 font-bold">The honest read</h4>
        <ul className="mt-1 list-disc pl-6 text-sm">
          {v.reasons.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
