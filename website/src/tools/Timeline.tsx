import { useState } from 'react';
import { Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { bufferCheck, type TimelineInput } from './logic';

const Slide = ({ label, v, set, max, hint }: { label: string; v: number; set: (n: number) => void; max: number; hint: string }) => (
  <label className="my-3 block">
    <span className="font-semibold">{label}: <output>{v}h</output></span>
    <span className="rd-muted block text-xs">{hint}</span>
    <input type="range" className="block w-full" min={0} max={max} value={v} onChange={(e) => set(+e.target.value)} aria-label={label} />
  </label>
);

/** Recovery timeline: RPO/RTO/WRT against MTPD with the buffer rule. */
export function TimelineTool() {
  const { awardTool } = useProgress();
  const [rpo, setRpo] = useState(4);
  const [rto, setRto] = useState(12);
  const [wrt, setWrt] = useState(6);
  const [mtpd, setMtpd] = useState(24);
  const [touched, setTouched] = useState(false);
  const touch = (fn: (n: number) => void) => (n: number) => {
    if (!touched) {
      setTouched(true);
      awardTool('timeline');
    }
    fn(n);
  };
  const input: TimelineInput = { rpo, rto, wrt, mtpd };
  const { ok, recovery, buffer } = bufferCheck(input);
  const span = 48 + Math.max(mtpd, rto + wrt);
  const pct = (h: number) => `${(100 * h) / span}%`;

  return (
    <Card>
      <h2 className="text-2xl font-bold">Recovery timeline</h2>
      <p className="rd-muted mt-1 text-sm">Data loss (amber), downtime (red), catch-up (purple). The white line is the disruption; the black line is MTPD.</p>
      <div className="relative my-4 h-14 rounded border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)]" aria-hidden="true">
        {[
          [48 - rpo, rpo, '#f59e0b'],
          [48, rto, '#e11d48'],
          [48 + rto, wrt, '#7c3aed'],
        ].map(([x, w, col], i) => (
          <div key={i} className="absolute h-full" style={{ left: pct(x as number), width: pct(Math.max(w as number, 0.3) as number), background: col as string }} />
        ))}
        <div className="absolute h-full w-0.5 bg-white" style={{ left: pct(48) }} title="disruption" />
        <div className="absolute h-full w-0.5 bg-black" style={{ left: pct(48 + mtpd) }} title="MTPD" />
      </div>
      <p className="rd-muted text-xs">Left edge: 48h before the failure. Timeline scales to the longest of MTPD and RTO+WRT.</p>
      <Slide label="RPO" v={rpo} set={touch(setRpo)} max={48} hint="How much recent data may we lose?" />
      <Slide label="RTO" v={rto} set={touch(setRto)} max={72} hint="How long may it stay down?" />
      <Slide label="WRT" v={wrt} set={touch(setWrt)} max={48} hint="How long to verify data and clear the backlog?" />
      <Slide label="MTPD" v={mtpd} set={touch(setMtpd)} max={96} hint="When does the harm become unacceptable?" />
      <p role="status" className="mt-2 rounded-xl border-2 p-4 font-bold" style={{ borderColor: ok ? 'var(--rd-ok)' : 'var(--rd-bad)' }}>
        You may lose {rpo}h of data and be fully recovered after {recovery}h.{' '}
        {ok ? `Buffer below MTPD: ${buffer}h.` : `Warning: RTO + WRT exceeds MTPD by ${-buffer}h. Unfundable — reduce RTO or WRT.`}
      </p>
    </Card>
  );
}
