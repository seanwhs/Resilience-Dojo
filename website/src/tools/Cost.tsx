import { useState } from 'react';
import { Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { costRows } from './logic';

const field = 'block w-full rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-3 py-2 text-ink';

/** DR cost ladder: running cost vs expected outage loss per strategy. */
export function CostTool() {
  const { awardTool } = useProgress();
  const [hourly, setHourly] = useState(10000);
  const [n, setN] = useState(1);
  const [touched, setTouched] = useState(false);
  const touch = () => {
    if (!touched) {
      setTouched(true);
      awardTool('cost');
    }
  };
  const rows = costRows(hourly, n);
  const top = Math.max(...rows.map((x) => x.total));
  const low = Math.min(...rows.map((x) => x.total));

  return (
    <Card>
      <h2 className="text-2xl font-bold">Cost against downtime</h2>
      <p className="rd-muted mt-1 text-sm">Blue is the assumed running cost; red is expected outage loss. All figures are illustrative — replace them with your own.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block">Downtime cost per hour ($)<input type="number" min={0} className={field} value={hourly} onChange={(e) => { touch(); setHourly(Math.max(0, +e.target.value)); }} /></label>
        <label className="block">Outages per year<input type="number" min={0} step={0.1} className={field} value={n} onChange={(e) => { touch(); setN(Math.max(0, +e.target.value)); }} /></label>
      </div>
      <div className="mt-5 space-y-4">
        {rows.map((x) => (
          <div key={x.name}>
            <p className="font-semibold">
              {x.name} <span className="rd-muted font-normal">({x.down}h typical downtime)</span> — ${Math.round(x.total).toLocaleString()} a year
              {x.total === low && <b className="text-emerald-400"> (lowest total)</b>}
            </p>
            <div className="flex h-4 overflow-hidden rounded" aria-hidden="true">
              <div className="bg-indigo-500" style={{ width: `${(100 * x.run) / (top || 1)}%` }} />
              <div className="bg-rose-500" style={{ width: `${(100 * x.loss) / (top || 1)}%` }} />
            </div>
          </div>
        ))}
      </div>
      <p role="status" className="rd-muted mt-4 text-sm">
        Read the trade: as running cost rises, expected loss falls. The right tier is the cheapest total that meets the business targets from the BIA.
      </p>
    </Card>
  );
}
