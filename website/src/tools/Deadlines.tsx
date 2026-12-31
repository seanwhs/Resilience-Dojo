import { useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { REGIMES, clocks, toIcs } from './deadlines';

const local = (d: Date) => new Date(+d - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
const fmt = (d: Date) => d.toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function DeadlinesTool() {
  const { awardTool } = useProgress();
  const [aware, setAware] = useState(() => local(new Date()));
  const [decided, setDecided] = useState(aware);
  const [ids, setIds] = useState<string[]>([]);
  const valid = aware !== '' && decided >= aware;
  const list = valid ? clocks(ids, new Date(aware), new Date(decided)) : [];
  const toggle = (id: string) => {
    if (ids.length === 0) awardTool('deadlines');
    setIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  };
  const save = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([toIcs(list)], { type: 'text/calendar' }));
    a.download = 'reporting-deadlines.ics';
    a.click();
    URL.revokeObjectURL(a.href);
  };
  const field = 'mt-1 block w-full rounded-lg border border-[color:var(--rd-line)] bg-transparent px-3 py-2';

  return (
    <Card>
      <h2 className="text-2xl font-bold">Reporting deadline planner</h2>
      <p className="rd-muted mt-1 text-sm">One incident can start several clocks. Enter when they started and pick who you answer to.</p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <label className="font-semibold">You became aware
          <input type="datetime-local" className={field} value={aware} onChange={(e) => setAware(e.target.value)} />
        </label>
        <label className="font-semibold">You judged it reportable
          <input type="datetime-local" className={field} value={decided} onChange={(e) => setDecided(e.target.value)} />
        </label>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {REGIMES.map((r) => (
          <Button key={r.id} title={r.who} aria-pressed={ids.includes(r.id)} onClick={() => toggle(r.id)}>{r.name}</Button>
        ))}
      </div>
      <ul className="rd-muted mt-3 text-xs">
        {REGIMES.filter((r) => ids.includes(r.id)).map((r) => <li key={r.id}>{r.name}: {r.who}</li>)}
      </ul>
      {!valid && <p role="alert" className="mt-4">Set both times, with the judgement at or after awareness.</p>}
      {list.length > 0 && (
        <div role="status" className="mt-4">
          <ol>
            {list.map((c) => (
              <li key={c.regime + c.step} className="flex flex-wrap justify-between gap-2 border-t border-[color:var(--rd-line)] py-2">
                <span><strong>{c.regime}</strong>, {c.step.toLowerCase()}</span>
                <span style={+c.due < Date.now() ? { color: 'var(--rd-bad)' } : undefined}>{fmt(c.due)}{+c.due < Date.now() && ' (passed)'}</span>
              </li>
            ))}
          </ol>
          <Button className="mt-3" onClick={save}>Download calendar file</Button>
        </div>
      )}
      <p className="rd-muted mt-4 text-xs">Simplified and checked December 2026; not legal advice. Later-stage dates assume each earlier report goes in at its deadline. Business days skip weekends only. Times use your device’s time zone. US CIRCIA is left out until its final rule takes effect.</p>
    </Card>
  );
}
