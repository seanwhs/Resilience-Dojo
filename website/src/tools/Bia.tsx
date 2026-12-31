import { useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { tier, TARGETS } from './logic';

const field = 'block w-full rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-3 py-2 text-ink';

/** Mini BIA: score a process into a tier, get targets + dependency checks. */
export function BiaTool() {
  const { awardTool } = useProgress();
  const [name, setName] = useState('E-commerce checkout');
  const [hourly, setHourly] = useState(5000);
  const [fine, setFine] = useState(1);
  const [rep, setRep] = useState(3);
  const [peak, setPeak] = useState(1);
  const [deps, setDeps] = useState<string[]>([]);
  const [touched, setTouched] = useState(false);
  const touch = () => {
    if (!touched) {
      setTouched(true);
      awardTool('bia-tool');
    }
  };
  const t = tier(hourly, fine, rep, peak);
  const [rto, rpo, mbco] = TARGETS[t];

  return (
    <Card>
      <h2 className="text-2xl font-bold">Mini BIA</h2>
      <p className="rd-muted mt-1 text-sm">Teaching thresholds only — agree real targets with the business owner.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="block">Process<input className={field} value={name} onChange={(e) => { touch(); setName(e.target.value); }} /></label>
        <label className="block">Revenue lost per hour ($)<input type="number" min={0} className={field} value={hourly} onChange={(e) => { touch(); setHourly(Math.max(0, +e.target.value)); }} /></label>
        <label className="block">Fine / regulatory risk
          <select className={field} value={fine} onChange={(e) => { touch(); setFine(+e.target.value); }}>
            {['Low', 'Medium', 'High', 'Severe'].map((x, i) => <option key={x} value={i}>{x}</option>)}
          </select>
        </label>
        <label className="block">Customer impact (1–5)<input type="number" min={1} max={5} className={field} value={rep} onChange={(e) => { touch(); setRep(Math.min(5, Math.max(1, +e.target.value))); }} /></label>
        <label className="block">Peak multiplier<input type="number" min={1} className={field} value={peak} onChange={(e) => { touch(); setPeak(Math.max(1, +e.target.value)); }} /></label>
      </div>
      <fieldset className="mt-4"><legend className="rd-muted mb-2 text-sm font-semibold">Check the dependencies this process relies on</legend>
        {['Sign-in (SSO)', 'One cloud region', 'Third-party API', 'One office'].map((x) => (
          <label key={x} className="mr-4 inline-block">
            <input
              type="checkbox"
              checked={deps.includes(x)}
              onChange={() => { touch(); setDeps(deps.includes(x) ? deps.filter((y) => y !== x) : [...deps, x]); }}
            /> {x}
          </label>
        ))}
      </fieldset>
      <div role="status" className="mt-4 rounded-xl border-2 border-indigo-500 p-4">
        <h3 className="text-xl font-bold">{name || 'Process'}: Tier {t}</h3>
        <p className="mt-1">RTO <b>{rto}</b> · RPO <b>{rpo}</b> · minimum service <b>{mbco}</b> during disruption.</p>
        {t < 2 && deps.map((x) => <p key={x} className="mt-1 text-sm">⚠ Check single point of failure: {x} must meet Tier {t} too.</p>)}
        {t < 2 && deps.length === 0 && <p className="mt-1 text-sm rd-muted">Tick the dependencies above — Tier {t} services drag their dependencies up with them.</p>}
      </div>
      <Button className="mt-4" onClick={() => { touch(); window.print(); }}>Print card</Button>
    </Card>
  );
}
