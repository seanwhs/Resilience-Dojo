import { useState } from 'react'
import { tier, targets } from './logic'
import { Button, Card } from './ui'
const field = 'block w-full rounded border px-2 py-1 text-slate-900'
const Slide = ({ label, v, set, max }: { label: string; v: number; set: (n: number) => void; max: number }) =>
  <label className="my-3 block">{label}: <b>{v}h</b><input type="range" className="block w-full" min={0} max={max} value={v} onChange={e => set(+e.target.value)} /></label>
export function Timeline() {
  const [rpo, a] = useState(4), [rto, b] = useState(12), [wrt, c] = useState(6), [mtpd, d] = useState(24)
  const span = 48 + Math.max(mtpd, rto + wrt), pct = (h: number) => `${100 * h / span}%`
  return <Card><h1 className="text-2xl font-bold">Recovery timeline</h1>
    <div className="relative my-4 h-14 rounded bg-slate-200 dark:bg-slate-800" aria-hidden="true">
      {[[48 - rpo, rpo, '#f59e0b'], [48, rto, '#e11d48'], [48 + rto, wrt, '#7c3aed'], [48 + mtpd, .5, '#000'], [48, .5, '#fff']].map(([x, w, col], i) => <div key={i} className="absolute h-full" style={{ left: pct(x as number), width: pct(w as number), background: col as string }} />)}</div>
    <p className="text-sm">Amber: data lost. Red: downtime. Purple: catch-up. White line: disruption. Black line: MTPD.</p>
    <Slide label="RPO" v={rpo} set={a} max={48} /><Slide label="RTO" v={rto} set={b} max={72} /><Slide label="WRT" v={wrt} set={c} max={48} /><Slide label="MTPD" v={mtpd} set={d} max={96} />
    <p role="status" className="font-bold">You may lose {rpo}h of data and be back to normal after {rto + wrt}h. {rto + wrt > mtpd ? 'Warning: this exceeds MTPD.' : `Buffer: ${mtpd - rto - wrt}h.`}</p></Card>
}
export function Bia() {
  const [name, n] = useState('E-commerce checkout'), [hourly, h] = useState(5000), [fine, f] = useState(1), [rep, r] = useState(3), [peak, p] = useState(1), [deps, setDeps] = useState<string[]>([])
  const t = tier(hourly, fine, rep, peak), [rto, rpo, mbco] = targets[t]
  return <Card><h1 className="text-2xl font-bold mb-3">Mini BIA</h1>
    <label>Process<input className={field} value={name} onChange={e => n(e.target.value)} /></label>
    <label>Revenue lost per hour ($)<input type="number" min={0} className={field} value={hourly} onChange={e => h(+e.target.value)} /></label>
    <label>Fine risk<select className={field} value={fine} onChange={e => f(+e.target.value)}>{['Low', 'Medium', 'High', 'Severe'].map((x, i) => <option key={x} value={i}>{x}</option>)}</select></label>
    <label>Customer impact (1 to 5)<input type="number" min={1} max={5} className={field} value={rep} onChange={e => r(+e.target.value)} /></label>
    <label>Peak multiplier<input type="number" min={1} className={field} value={peak} onChange={e => p(+e.target.value)} /></label>
    {['Sign-in (SSO)', 'One cloud region', 'Third-party API', 'One office'].map(x => <label key={x} className="mr-4 inline-block mt-2"><input type="checkbox" checked={deps.includes(x)} onChange={() => setDeps(deps.includes(x) ? deps.filter(y => y !== x) : [...deps, x])} /> {x}</label>)}
    <div role="status" className="mt-4 rounded-xl border-2 border-indigo-500 p-4"><h2 className="text-xl font-bold">{name}: Tier {t}</h2><p>RTO {rto}. RPO {rpo}. Minimum service {mbco}.</p>
      {t < 2 && deps.map(x => <p key={x}>Check single point of failure: {x} must meet Tier {t} too.</p>)}</div>
    <p className="text-sm my-2">Teaching thresholds only. Agree real targets with the business owner.</p><Button onClick={() => window.print()}>Print card</Button></Card>
}
export function Cost() {
  const [hourly, h] = useState(10000), [n, setN] = useState(1)
  const rows = ([['Backup and restore', 20000, 24], ['Pilot light', 60000, 4], ['Warm standby', 150000, .5], ['Active-active', 400000, .05]] as const).map(([k, run, down]) => ({ k, run, loss: down * hourly * n, down }))
  const top = Math.max(...rows.map(x => x.run + x.loss)), low = Math.min(...rows.map(x => x.run + x.loss))
  return <Card><h1 className="text-2xl font-bold">Cost against downtime</h1>
    <label className="block my-2">Downtime cost per hour ($)<input type="number" min={0} className={field} value={hourly} onChange={e => h(+e.target.value)} /></label>
    <label className="block my-2">Outages per year<input type="number" min={0} step={0.1} className={field} value={n} onChange={e => setN(+e.target.value)} /></label>
    {rows.map(x => <div key={x.k} className="my-3"><p>{x.k} ({x.down}h down): ${Math.round(x.run + x.loss).toLocaleString()} a year {x.run + x.loss === low && <b>(lowest)</b>}</p>
      <div className="flex h-4"><div className="bg-indigo-500" style={{ width: `${100 * x.run / (top || 1)}%` }} /><div className="bg-rose-500" style={{ width: `${100 * x.loss / (top || 1)}%` }} /></div></div>)}
    <p className="text-sm">Blue: assumed running cost. Red: expected loss. All figures are illustrative.</p></Card>
}
type Step = [string, string, string, string]
const stories: Record<string, Step[]> = {
  'Ransomware at 2 AM': [['Billing data is encrypting.', 'Isolate the hosts, keep them powered', 'Wipe and rebuild now', 'Isolation stops spread and keeps evidence.'], ['A ransom note arrives.', 'Call the insurer, counsel and response team', 'Negotiate alone', 'Early calls protect cover and legal position.'], ['Backups exist.', 'Restore into a clean room and scan', 'Restore straight to production', 'Backups may contain the intruder.']],
  'Region down on Black Friday': [['The primary region is dark.', 'Declare and follow the failover runbook', 'Wait for the provider', 'A clear trigger saves hours.'], ['DNS TTL was 24 hours.', 'Use any edge or traffic manager control, and tell customers', 'Promise recovery in minutes', 'Cached records outlast promises.'], ['The primary returns.', 'Reconcile data, then fail back in a window', 'Switch back at once', 'Rushing risks lost writes.']],
  'Payment provider offline': [['Card payments fail.', 'Activate the agreed fallback', 'Retry every payment rapidly', 'Retries add load and duplicates.'], ['Support queues explode.', 'Publish a status page with next update time', 'Stay silent until fixed', 'Honest updates keep trust.'], ['Service returns.', 'Reconcile orders, then drain slowly', 'Charge everything at once', 'Avoid double charges.']] }
export function Tabletop() {
  const [name, setName] = useState(Object.keys(stories)[0]), [log, setLog] = useState<boolean[]>([])
  const steps = stories[name], step = steps[log.length], bad = log.filter(x => !x).length
  const opts = step ? [[step[1], true], [step[2], false]] as const : []
  return <Card><h1 className="text-2xl font-bold mb-2">Tabletop simulator</h1>
    {Object.keys(stories).map(k => <Button key={k} className="mr-2 mb-2" aria-pressed={k === name} onClick={() => { setName(k); setLog([]) }}>{k}</Button>)}
    <p>Read the situation and choose. Each poor call costs trust, budget and time.</p>
    <p className="my-3 font-bold">Clock +{log.length + bad * 3}h. Trust {100 - bad * 25}. Budget {100 - bad * 20}. Data integrity {100 - bad * 15}.</p>
    {step ? <><p className="my-2">{step[0]}</p>{(log.length % 2 ? [opts[1], opts[0]] : opts).map(([text, ok]) => <Button key={text} className="block w-full text-left mb-2" onClick={() => setLog([...log, ok])}>{text}</Button>)}</>
      : <><h2 className="text-xl font-bold">After-action review</h2>{steps.map((s, i) => <p key={s[0]} className="my-2">{log[i] ? '✅' : '⚠️'} {s[1]}. {s[3]}</p>)}<Button onClick={() => setLog([])}>Run again</Button></>}</Card>
}
