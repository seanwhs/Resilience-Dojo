import { useState } from 'react'
import { Button, Card } from './ui'
const items = [
  ['Governance', 'A named executive owns resilience'], ['Analysis', 'A BIA was reviewed in the last 12 months'], ['Dependencies', 'Critical services have mapped dependencies'],
  ['Backups', 'One backup copy is immutable or offline'], ['Restores', 'A full restore was timed this year'], ['Plans', 'Plans are reachable without company sign-in'],
  ['Crisis', 'Roles and activation triggers are agreed'], ['Comms', 'An out-of-band channel has been tested'], ['Exercises', 'A tabletop ran in the last 12 months'], ['Suppliers', 'Critical suppliers have a fallback']]
const read = (): number[] => { try { const v = JSON.parse(localStorage.getItem('res-ready') ?? '[]'); return Array.isArray(v) ? v : [] } catch { return [] } }
export default function Readiness() {
  const [v, set] = useState<number[]>(read)
  const save = (next: number[]) => { set(next); try { localStorage.setItem('res-ready', JSON.stringify(next)) } catch {} }
  const score = items.reduce((a, _, i) => a + (v[i] || 0), 0) * 5
  const gaps = items.filter((_, i) => (v[i] || 0) < 2).sort((a, b) => (v[items.indexOf(a)] || 0) - (v[items.indexOf(b)] || 0)).slice(0, 3)
  return <Card><h1 className="text-2xl font-bold">Readiness check</h1><p className="my-2">Answer honestly. Saved only in this browser.</p>
    {items.map(([area, text], i) => <div key={area} className="my-3"><p><b>{area}:</b> {text}</p>{['No', 'Partly', 'Yes, with evidence'].map((x, n) => <Button key={x} className="mr-2 mt-1" aria-pressed={(v[i] || 0) === n} onClick={() => { const next = items.map((_, j) => v[j] || 0); next[i] = n; save(next) }}>{x}</Button>)}</div>)}
    <div role="status" className="mt-4 rounded-xl border-2 border-indigo-500 p-4"><h2 className="text-xl font-bold">{score}%: {score >= 80 ? 'Practised' : score >= 50 ? 'Developing' : 'Exposed'}</h2>
      <div className="my-2 h-3 rounded bg-slate-200 dark:bg-slate-800"><div className="h-3 rounded bg-emerald-500" style={{ width: `${score}%` }} /></div>
      {gaps.map(([area, text]) => <p key={area}>Next: {area}. Make this true: {text.toLowerCase()}.</p>)}</div>
    <Button className="mt-3" onClick={() => save([])}>Reset</Button></Card>
}
