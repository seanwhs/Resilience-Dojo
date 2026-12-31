import { createRoot } from 'react-dom/client'
import { useEffect, useRef, useState } from 'react'
import { HashRouter, Link, NavLink, Routes, Route, useParams } from 'react-router-dom'
import { marked } from 'marked'
import { Button, Card, Logo } from './ui'
import Quiz from './Quiz'
import Flashcards from './Flashcards'
import { Timeline, Bia, Cost, Tabletop } from './Tools'
import Readiness from './Readiness'
import './index.css'
const pages: Record<string, string> = { foundations: 'Foundations', bia: 'Impact analysis', continuity: 'Continuity', recovery: 'Disaster recovery', testing: 'Testing', modern: 'Modern resilience', playbooks: 'Playbooks', cases: 'Case studies', regulations: 'Regulation', glossary: 'Glossary', templates: 'Templates', about: 'About' }
const tools: Record<string, string> = { timeline: 'Recovery timeline', 'bia-tool': 'Mini BIA', tabletop: 'Tabletop', cost: 'DR cost', readiness: 'Readiness check', quiz: 'Quiz', flashcards: 'Flashcards' }
function Lesson() {
  const { slug = '' } = useParams(), ref = useRef<HTMLDivElement>(null)
  useEffect(() => { let live = true
    fetch(`${import.meta.env.BASE_URL}content/${slug}.md`).then(r => r.ok ? r.text() : 'Page not found').then(async t => {
      const el = ref.current; if (!live || !el) return
      el.innerHTML = await marked.parse(t)
      el.querySelectorAll('code.language-mermaid').forEach(c => { c.parentElement!.className = 'mermaid'; c.parentElement!.textContent = c.textContent })
      const { default: m } = await import('mermaid'); m.initialize({ startOnLoad: false, theme: 'neutral' }); await m.run({ nodes: el.querySelectorAll<HTMLElement>('.mermaid') })
    }).catch(() => {}); return () => { live = false } }, [slug])
  return <Card><div key={slug} ref={ref} className="md" /></Card>
}
const Home = () => <><section className="hero mb-6 rounded-3xl p-8 md:p-12 text-white"><h1 className="text-4xl md:text-5xl font-extrabold">When it breaks, know what to do.</h1>
  <p className="my-4 max-w-xl">Business continuity, disaster recovery and operational resilience, learned by doing.</p>
  <Link to="/tabletop" className="inline-block rounded-lg bg-amber-300 px-5 py-3 font-bold text-slate-900">Run a crisis drill</Link> <Link to="/about" className="ml-2 inline-block rounded-lg border border-white px-5 py-3 font-bold">About this site</Link></section>
  <div className="grid gap-3 sm:grid-cols-2">{Object.entries({ ...pages, ...tools }).map(([k, v]) => <Link key={k} to={'/' + k} className="rounded-xl border border-slate-300 dark:border-slate-700 p-4 font-bold hover:border-indigo-500">{v}</Link>)}</div></>
function App() {
  const [dark, setDark] = useState(true)
  useEffect(() => { document.documentElement.classList.toggle('dark', dark) }, [dark])
  return <HashRouter><header className="flex items-center gap-3 p-4"><Logo /><Link to="/" className="font-bold">Resilience Dojo</Link><Button className="ml-auto" onClick={() => setDark(!dark)}>{dark ? 'Day' : 'Night'}</Button></header>
    <nav className="flex flex-wrap gap-1 px-4 text-sm">{Object.entries({ ...pages, ...tools }).map(([k, v]) => <NavLink key={k} to={'/' + k} className={({ isActive }) => `rounded-lg px-3 py-1 ${isActive ? 'bg-indigo-600 text-white' : ''}`}>{v}</NavLink>)}</nav>
    <main className="mx-auto max-w-4xl p-4"><Routes><Route path="/" element={<Home />} /><Route path="/timeline" element={<Timeline />} /><Route path="/bia-tool" element={<Bia />} /><Route path="/cost" element={<Cost />} /><Route path="/tabletop" element={<Tabletop />} /><Route path="/readiness" element={<Readiness />} /><Route path="/quiz" element={<Quiz />} /><Route path="/flashcards" element={<Flashcards />} /><Route path="/:slug" element={<Lesson />} /></Routes></main></HashRouter>
}
createRoot(document.getElementById('root')!).render(<App />)
