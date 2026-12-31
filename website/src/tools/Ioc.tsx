import { useMemo, useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { classify, iocSummary, watchlistCsv, type IocVerdict } from '../lib/ioc';

const SAMPLE = `185.220.101.42
mallard-nodes.click
https://login.payco.example.ru/verify?ref=user
6a3d2f8b1c9e4d70f2a5b8c1d3e6f9a0
CVE-2025-21298
T1486
C:\\Windows\\Temp\\svchost.exe
HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run`;

/** IOC validator & triage helper: classify, validate, and first steps. */
export function IocTool() {
  const { awardTool } = useProgress();
  const [paste, setPaste] = useState(SAMPLE);
  const [touched, setTouched] = useState(false);
  const touch = () => {
    if (!touched) {
      setTouched(true);
      awardTool('ioc');
    }
  };
  const lines = useMemo(() => paste.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 0 && !l.startsWith('#')), [paste]);
  const summary = useMemo(() => iocSummary(paste), [paste]);
  const verdicts: IocVerdict[] = lines.map((l) => classify(l));

  return (
    <Card>
      <h2 className="text-2xl font-bold">IOC validator &amp; triage</h2>
      <p className="rd-muted mt-1 text-sm">
        Paste an indicator watchlist (one per line, <code>#</code> comments allowed). Each one is classified and format-checked,
        with the first triage step for its type. Indicators age fast — behaviour and TTPs outlive them all.
      </p>
      <textarea
        value={paste}
        onChange={(e) => {
          touch();
          setPaste(e.target.value);
        }}
        rows={8}
        className="mt-3 w-full rounded-xl border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] p-3 font-mono text-sm"
        aria-label="Indicator list, one per line"
      />
      <p role="status" className="rd-muted mt-2 text-sm">
        {summary.total} indicators · {summary.valid} valid · {summary.unique} unique · invalid: {summary.invalid.length}
        {summary.invalid.length > 0 && <span> ({summary.invalid.slice(0, 3).join(', ')}{summary.invalid.length > 3 ? '…' : ''})</span>}
      </p>
      <div className="mt-3 space-y-2">
        {verdicts.map((v) => (
          <div key={v.value} className="rounded-xl border border-[color:var(--rd-line)] p-3 text-sm" style={v.valid ? undefined : { borderColor: 'var(--rd-bad)' }}>
            <div className="flex flex-wrap items-center gap-2">
              <code className="font-mono break-all">{v.value}</code>
              <span className="rounded-full border border-indigo-400 px-2 py-0.5 text-xs font-semibold">{v.type}</span>
              {!v.valid && <span className="rounded-full border border-rose-400 px-2 py-0.5 text-xs font-semibold">INVALID</span>}
            </div>
            <p className="rd-muted mt-1">{v.hint}</p>
          </div>
        ))}
      </div>
      <details className="mt-4">
        <summary className="cursor-pointer font-semibold">Export as CSV watchlist</summary>
        <textarea
          readOnly
          value={watchlistCsv(paste)}
          rows={6}
          className="mt-2 w-full rounded-xl border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] p-3 font-mono text-xs"
          aria-label="CSV watchlist export"
        />
      </details>
    </Card>
  );
}
