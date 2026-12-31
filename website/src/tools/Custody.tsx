import { useMemo, useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { custodyAudit, custodyCsv, nextId, validateHash, CUSTODY_SEED, type CustodyAction, type CustodyEntry } from '../lib/custody';

const ACTIONS: CustodyAction[] = ['collected', 'transferred', 'analysed', 'stored', 'returned'];

/** Chain-of-custody builder: a log that survives a defence cross-examination. */
export function CustodyTool() {
  const { awardTool } = useProgress();
  const [entries, setEntries] = useState<CustodyEntry[]>(CUSTODY_SEED);
  const [touched, setTouched] = useState(false);
  const touch = () => {
    if (!touched) {
      setTouched(true);
      awardTool('custody');
    }
  };
  const audit = useMemo(() => custodyAudit(entries), [entries]);

  const patch = (id: string, p: Partial<CustodyEntry>) => {
    touch();
    setEntries((es) => es.map((e) => (e.id === id ? { ...e, ...p } : e)));
  };

  return (
    <Card>
      <h2 className="text-2xl font-bold">Chain-of-custody builder</h2>
      <p className="rd-muted mt-1 text-sm">
        Custody is what turns evidence into proof. Log every hand-off, hash every custody change, seal every store. The audit
        below flags every gap a defence counsel would probe. Teaching aid — your lab’s case management wins on the day.
      </p>

      <div className="mt-4 space-y-3">
        {entries.map((e, i) => {
          const hc = validateHash(e.hash);
          return (
            <div key={e.id} className="rounded-xl border border-[color:var(--rd-line)] p-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-lg bg-[color:var(--rd-panel-2)] px-2 py-1 font-mono text-sm font-bold">{e.id}</span>
                <select
                  value={e.action}
                  aria-label={`Action for ${e.id}`}
                  onChange={(ev) => patch(e.id, { action: ev.target.value as CustodyAction })}
                  className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm"
                >
                  {ACTIONS.map((a) => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
                <input
                  type="datetime-local"
                  value={e.ts.slice(0, 16)}
                  aria-label={`Timestamp for ${e.id}`}
                  onChange={(ev) => patch(e.id, { ts: new Date(ev.target.value).toISOString() })}
                  className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm"
                />
                <input
                  value={e.item}
                  placeholder="Item description"
                  aria-label={`Item for ${e.id}`}
                  onChange={(ev) => patch(e.id, { item: ev.target.value })}
                  className="min-w-[200px] flex-1 rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm"
                />
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <input
                  value={e.from}
                  placeholder="From (previous holder)"
                  aria-label={`From for ${e.id}`}
                  onChange={(ev) => patch(e.id, { from: ev.target.value })}
                  className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm"
                />
                <input
                  value={e.to}
                  placeholder="To (receiving party)"
                  aria-label={`To for ${e.id}`}
                  onChange={(ev) => patch(e.id, { to: ev.target.value })}
                  className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm"
                />
                <input
                  value={e.hash ?? ''}
                  placeholder="Hash at custody change (32/40/64 hex)"
                  aria-label={`Hash for ${e.id}`}
                  onChange={(ev) => patch(e.id, { hash: ev.target.value.trim() })}
                  className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 font-mono text-xs sm:col-span-2"
                  style={(e.hash && !hc.valid) || (e.hash === '' && (e.action === 'collected' || e.action === 'transferred')) ? { borderColor: 'var(--rd-bad)' } : undefined}
                />
                <input
                  value={e.container ?? ''}
                  placeholder="Container / seal reference (when stored)"
                  aria-label={`Container for ${e.id}`}
                  onChange={(ev) => patch(e.id, { container: ev.target.value })}
                  className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm sm:col-span-2"
                />
              </div>
              <p className="rd-muted mt-1 text-xs">
                {e.hash ? (hc.valid ? `${hc.algo} format ok` : 'not a valid digest') : (e.action === 'collected' || e.action === 'transferred') ? '⚠ custody changes here — hash required' : 'no hash needed for this action'}
                {i > 0 && entries[i - 1].item === e.item && e.hash && validateHash(entries[i - 1].hash).valid && e.hash === entries[i - 1].hash ? ' · matches previous entry ✓' : ''}
              </p>
            </div>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          variant="solid"
          onClick={() => {
            touch();
            setEntries((es) => [
              ...es,
              { id: nextId(es), ts: new Date().toISOString(), item: 'New evidence item', action: 'collected', from: '', to: '', hash: '' },
            ]);
          }}
        >
          + Add entry
        </Button>
        <Button onClick={() => setEntries((es) => es.slice(0, -1))} disabled={entries.length === 0}>
          Remove last
        </Button>
      </div>

      <div role="status" className="mt-5 rounded-xl border-2 p-4" style={{ borderColor: audit.ok ? 'var(--rd-ok)' : 'var(--rd-bad)' }}>
        <h3 className="text-lg font-bold">{audit.ok ? '✅ Custody log clean' : `⚠ ${audit.gaps.length} gap${audit.gaps.length === 1 ? '' : 's'} a reviewer would probe`}</h3>
        {audit.gaps.length > 0 && (
          <ul className="mt-2 list-disc pl-6 text-sm">
            {audit.gaps.map((g) => (
              <li key={g}>{g}</li>
            ))}
          </ul>
        )}
        {Object.keys(audit.anchors).length > 0 && (
          <p className="rd-muted mt-2 text-sm">
            Integrity anchors recorded for {Object.keys(audit.anchors).length} item{Object.keys(audit.anchors).length === 1 ? '' : 's'} — verify these digests again at return.
          </p>
        )}
      </div>

      <details className="mt-4">
        <summary className="cursor-pointer font-semibold">Export case-file CSV</summary>
        <textarea
          readOnly
          value={custodyCsv(entries)}
          rows={6}
          className="mt-2 w-full rounded-xl border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] p-3 font-mono text-xs"
          aria-label="Custody log CSV export"
        />
      </details>
    </Card>
  );
}
