import { useMemo, useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { quantifyRisks, matrixCell, RISK_SEEDS, type RiskRow } from '../lib/risk';

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

const ARO_OPTIONS: { label: string; value: number }[] = [
  { label: '≈ once a decade', value: 0.1 },
  { label: '≈ once in 5 years', value: 0.2 },
  { label: '≈ once every 2 years', value: 0.5 },
  { label: '≈ expected this year', value: 0.75 },
  { label: '≈ multiple times a year', value: 1.0 },
];

/** Risk & ALE quantifier: SLE x ARO, control benefit and payback. */
export function RiskTool() {
  const { awardTool } = useProgress();
  const [rows, setRows] = useState<RiskRow[]>(RISK_SEEDS);
  const [touched, setTouched] = useState(false);
  const touch = () => {
    if (!touched) {
      setTouched(true);
      awardTool('risk');
    }
  };
  const set = (id: string, patch: Partial<RiskRow>) => {
    touch();
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  };

  const results = useMemo(() => quantifyRisks(rows), [rows]);
  const totalBefore = results.reduce((a, r) => a + r.aleBefore, 0);
  const totalAfter = results.reduce((a, r) => a + r.aleAfter, 0);
  const totalCost = rows.reduce((a, r) => a + r.controlCost, 0);
  const net = totalBefore - totalAfter - totalCost;

  return (
    <Card>
      <h2 className="text-2xl font-bold">Risk &amp; ALE quantifier</h2>
      <p className="rd-muted mt-1 text-sm">
        Annualised Loss Expectancy = single-loss × annual likelihood. Controls are bought only when they beat their cost — the
        arithmetic that makes the board case. Teaching numbers; replace them with your register.
      </p>
      <div className="mt-4 space-y-4">
        {rows.map((r) => (
          <div key={r.id} className="rounded-xl border border-[color:var(--rd-line)] p-4">
            <p className="font-semibold">{r.name}</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
              <label className="text-sm">
                <span className="rd-muted block text-xs">Single loss ($)</span>
                <input
                  type="number"
                  min={0}
                  step={10000}
                  value={r.sle}
                  onChange={(e) => set(r.id, { sle: Math.max(0, Number(e.target.value)) })}
                  className="mt-1 w-full rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1.5"
                  aria-label={`Single loss for ${r.name}`}
                />
              </label>
              <div className="text-sm">
                <span className="rd-muted block text-xs">Annual likelihood</span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {ARO_OPTIONS.map((o) => (
                    <Button key={o.label} aria-pressed={r.aro === o.value} onClick={() => set(r.id, { aro: o.value })}>
                      {o.label}
                    </Button>
                  ))}
                </div>
              </div>
              <label className="text-sm">
                <span className="rd-muted block text-xs">Control cost / year ($)</span>
                <input
                  type="number"
                  min={0}
                  step={5000}
                  value={r.controlCost}
                  onChange={(e) => set(r.id, { controlCost: Math.max(0, Number(e.target.value)) })}
                  className="mt-1 w-full rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1.5"
                  aria-label={`Control cost for ${r.name}`}
                />
              </label>
              <label className="text-sm">
                <span className="rd-muted block text-xs">Control effectiveness ({Math.round(r.effectiveness * 100)}%)</span>
                <input
                  type="range"
                  min={0}
                  max={90}
                  step={5}
                  value={Math.round(r.effectiveness * 100)}
                  onChange={(e) => set(r.id, { effectiveness: Number(e.target.value) / 100 })}
                  className="mt-2 w-full"
                  aria-label={`Control effectiveness for ${r.name}`}
                />
              </label>
            </div>
            <p className="rd-muted mt-2 text-xs" aria-live="polite">
              ALE {money(r.sle * r.aro)} → residual {money(r.sle * r.aro * (1 - r.effectiveness))}
            </p>
          </div>
        ))}
      </div>

      <h3 className="mt-6 font-bold">The board case</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th className="text-left">Risk</th>
              <th className="text-right">ALE today</th>
              <th className="text-right">Residual ALE</th>
              <th className="text-right">Net benefit / yr</th>
              <th className="text-right">Call</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r) => (
              <tr key={r.id}>
                <td>{r.name}</td>
                <td className="text-right">{money(r.aleBefore)}</td>
                <td className="text-right">{money(r.aleAfter)}</td>
                <td className="text-right">{r.netBenefit >= 0 ? '+' : ''}{money(r.netBenefit)}</td>
                <td className="text-right font-semibold">{r.verdict === 'invest' ? 'Invest' : r.verdict === 'marginal' ? 'Marginal' : 'Reject'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p role="status" className="rd-muted mt-3 text-sm">
        Portfolio: gross ALE {money(totalBefore)} → {money(totalAfter)} after {money(totalCost)} of controls. Net {net >= 0 ? '+' : ''}
        {money(net)} a year — plus the risks no spreadsheet prices.
      </p>

      <h3 className="mt-6 font-bold">Qualitative cross-check</h3>
      <p className="rd-muted mt-1 text-sm">Score any risk 1-5 on likelihood and impact; the cell bands the response:</p>
      <MatrixCross />
    </Card>
  );
}

function MatrixCross() {
  const [l, setL] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [i, setI] = useState<1 | 2 | 3 | 4 | 5>(4);
  const cell = matrixCell(l, i);
  const labels = ['', 'Rare', 'Unlikely', 'Possible', 'Likely', 'Almost certain'];
  const impacts = ['', 'Negligible', 'Minor', 'Moderate', 'Major', 'Severe'];
  const bandTone: Record<string, string> = { low: 'var(--rd-ok)', moderate: 'var(--rd-warn)', high: '#fb923c', critical: 'var(--rd-bad)' };
  const action: Record<string, string> = {
    low: 'Accept and monitor annually.',
    moderate: 'Treat within the year; owner and review date.',
    high: 'Treat urgently; executive owner; evidence of controls.',
    critical: 'Stop or change the activity until treated.',
  };
  return (
    <div className="mt-2">
      <div className="flex flex-wrap gap-2">
        <label className="text-sm">
          <span className="rd-muted block text-xs">Likelihood: {labels[l]}</span>
          <input type="range" min={1} max={5} step={1} value={l} onChange={(e) => setL(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)} className="mt-1 w-48" aria-label="Likelihood 1 to 5" />
        </label>
        <label className="text-sm">
          <span className="rd-muted block text-xs">Impact: {impacts[i]}</span>
          <input type="range" min={1} max={5} step={1} value={i} onChange={(e) => setI(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)} className="mt-1 w-48" aria-label="Impact 1 to 5" />
        </label>
      </div>
      <p role="status" className="mt-3 rounded-lg border-2 p-3 text-sm" style={{ borderColor: bandTone[cell.band] }}>
        <b>Score {cell.score} — {cell.band}</b>. {action[cell.band]}
      </p>
    </div>
  );
}
