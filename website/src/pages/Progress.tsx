import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ALL_QUESTIONS } from './Quiz';
import { TRACKS, TRACK_IDS } from '../data/tracks';
import { BELTS, SENSEI_XP, beltFor } from '../data/belts';
import { TOOLS } from '../data/tools';
import { SCENARIOS } from '../data/tabletop';
import { SIMS } from '../data/sims';
import glossary from '../data/glossary.json';
import { useProgress } from '../state/progress';
import { topicStats } from '../lib/stats';
import { dayKey, streakFrom, lastNDays } from '../lib/drill';
import { Badge, BeltBadge, Button, Card, Progress, SectionTitle, Stat } from '../components/ui';

/** Belt dashboard: XP, per-school completion, quiz mastery, exports. */
export default function ProgressPage() {
  const { state, belt, sensei, reset } = useProgress();
  const [confirm, setConfirm] = useState(false);

  const totalLessons = TRACK_IDS.reduce((a, t) => a + TRACKS[t].parts.reduce((b, p) => b + p.units.length, 0) + (TRACKS[t].extras?.length ?? 0), 0);
  const stats = topicStats(state.quiz, ALL_QUESTIONS);
  const quizAnswered = Object.keys(state.quiz).length;
  const quizCorrect = Object.values(state.quiz).filter((q) => q.correct).length;
  const knownCards = Object.keys(state.flash).length;
  const streak = streakFrom(state.daily, dayKey(new Date()));

  const exportJson = () => {
    const payload = JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2);
    const blob = new Blob([payload], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'resilience-dojo-progress.json';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  const exportCsv = () => {
    const esc = (v: string) => `"${v.replaceAll('"', '""')}"`;
    const rows = ['kind,id,detail,timestamp'];
    for (const [id, at] of Object.entries(state.lessons)) rows.push([esc('lesson'), esc(id), esc(''), esc(at)].join(','));
    for (const [id, rec] of Object.entries(state.quiz)) rows.push([esc('quiz'), esc(id), esc(`choice=${rec.choice};correct=${rec.correct}`), esc(rec.at)].join(','));
    for (const [id, rec] of Object.entries(state.drills)) rows.push([esc('drill'), esc(id), esc(`poor=${rec.poor}`), esc(rec.at)].join(','));
    for (const [id, at] of Object.entries(state.flash)) rows.push([esc('flashcard'), esc(id), esc('known'), esc(at)].join(','));
    for (const [id, at] of Object.entries(state.tools)) rows.push([esc('tool'), esc(id), esc(''), esc(at)].join(','));
    const blob = new Blob([rows.join('\r\n')], { type: 'text/csv' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'resilience-dojo-progress.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  };

  return (
    <div>
      <SectionTitle sub="Everything is stored locally in your browser. Export before switching machines; import is available via the JSON file.">
        Your dojo record
      </SectionTitle>

      <Card className="mb-6">
        <div className="flex flex-wrap items-center gap-4">
          <BeltBadge xp={state.xp} size="text-lg" />
          <div className="flex-1 min-w-[220px]">
            <p className="font-bold">{state.xp} XP {sensei && <Badge tone="ok">Sensei</Badge>}</p>
            <div className="mt-2"><Progress value={belt.progress * 100} label="Progress to next belt" /></div>
            <p className="rd-muted mt-2 text-xs">
              {belt.next ? `${belt.next.min - state.xp} XP to ${belt.next.name} belt` : `Highest belt earned. Sensei marks full mastery at ${SENSEI_XP} XP.`}
            </p>
          </div>
        </div>
        {/* Belt ladder */}
        <ol className="mt-5 flex flex-wrap gap-2" aria-label="Belt ladder">
          {BELTS.map((b, i) => (
            <li key={b.name} className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${i <= belt.index ? 'border-indigo-400 text-ink' : 'rd-muted border-[color:var(--rd-line)] opacity-60'}`}>
              <span className="inline-block h-3 w-6 rounded-full border border-black/30" style={{ background: b.name === 'White' ? '#fff' : b.name === 'Black' ? '#1c1917' : b.color }} aria-hidden="true" />
              {b.name} <span className="rd-muted">{b.min}</span>
            </li>
          ))}
        </ol>
      </Card>

      <div className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Stat value={`${Object.keys(state.lessons).length}/${totalLessons}`} label="lessons complete" />
        <Stat value={`${quizCorrect}/${ALL_QUESTIONS.length}`} label="quiz correct (first try tracked)" />
        <Stat value={`${Object.keys(state.drills).length}/${SCENARIOS.length + SIMS.length}`} label="drills & sims run" />
        <Stat value={`${knownCards}/${glossary.terms.length}`} label="flashcards known" />
      </div>

      <Card className="mb-6">
        <div className="flex flex-wrap items-center gap-6">
          <div>
            <p className="rd-muted text-xs uppercase tracking-wide">Daily drill</p>
            <p className="text-2xl font-extrabold">
              {streak.count}-day streak {streak.best > 0 && <span className="rd-muted text-sm font-normal">(best {streak.best})</span>}
            </p>
            <p className="rd-muted mt-1 text-xs">{Object.keys(state.daily).length} daily drills banked all-time</p>
          </div>
          <div className="flex gap-1" aria-hidden="true">
            {lastNDays(state.daily, 14).map((d) => (
              <span
                key={d.key}
                title={`${d.key}${d.done ? `: ${d.done.score}/${d.done.total}` : ' — no drill'}`}
                className={`h-6 w-6 rounded ${d.done ? 'bg-emerald-600' : 'border border-[color:var(--rd-line)]'}`}
              />
            ))}
          </div>
          <Link to="/drill" className="ml-auto rounded-lg border border-[color:var(--rd-line)] px-4 py-2 text-sm font-semibold hover:border-indigo-400">
            {state.daily[dayKey(new Date())] ? 'Review today' : 'Run today’s drill'}
          </Link>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {TRACK_IDS.map((t) => {
          const units = TRACKS[t].parts.flatMap((p) => p.units);
          const done = units.filter((u) => state.lessons[`${t}/${u.slug}`]).length;
          return (
            <Card key={t}>
              <div className="flex items-center justify-between">
                <h2 className="font-bold">{TRACKS[t].title}</h2>
                <Badge tone={t === 'dfir' ? 'dfir' : 'resilience'}>{Math.round((done / units.length) * 100)}%</Badge>
              </div>
              <div className="mt-3"><Progress value={(done / units.length) * 100} tone={t === 'dfir' ? 'sky' : 'indigo'} label={`${TRACKS[t].short} completion`} /></div>
              <p className="rd-muted mt-2 text-sm">{done} of {units.length} units · <Link className="underline text-indigo-300" to={`/school/${t}`}>continue</Link></p>
            </Card>
          );
        })}
      </div>

      <Card className="mt-4">
        <h2 className="font-bold">Quiz mastery by topic</h2>
        <p className="rd-muted mt-1 text-sm">First-correct answers earn XP once; a topic is mastered at ≥80% over ≥5 answered questions (+25 XP bonus).</p>
        <div className="mt-3 grid gap-x-6 gap-y-2 sm:grid-cols-2">
          {Object.keys(stats).length === 0 && <p className="rd-muted text-sm">No quiz attempts yet — <Link className="underline text-indigo-300" to="/quiz">take the quiz</Link>.</p>}
          {Object.entries(stats).map(([t, s]) => (
            <div key={t} className="flex items-center gap-3 text-sm">
              <span className="w-40 shrink-0 truncate font-semibold">{t}</span>
              <div className="flex-1"><Progress value={(100 * s.correct) / s.answered} tone={s.correct / s.answered >= 0.8 ? 'emerald' : 'amber'} label={`${t} accuracy`} /></div>
              <span className="rd-muted w-20 text-right">{Math.round((100 * s.correct) / s.answered)}% ({s.answered})</span>
            </div>
          ))}
        </div>
      </Card>

      <Card className="mt-4">
        <h2 className="font-bold">Tools used</h2>
        <p className="rd-muted mt-1 text-sm">{Object.keys(state.tools).length} of {TOOLS.length} tools tried. {state.readiness && `Last readiness check: ${state.readiness.score}%.`}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {TOOLS.map((t) => (
            <Link key={t.id} to={t.path} className={`rounded-lg border px-3 py-1.5 text-sm ${state.tools[t.id] ? 'border-emerald-500 text-emerald-400' : 'rd-muted border-[color:var(--rd-line)]'}`}>
              {state.tools[t.id] ? '✓ ' : ''}{t.title}
            </Link>
          ))}
        </div>
      </Card>

      <Card className="mt-4">
        <h2 className="font-bold">Export &amp; reset</h2>
        <div className="mt-3 flex flex-wrap gap-2">
          <Button variant="solid" onClick={exportJson}>Export progress (JSON)</Button>
          <Button onClick={exportCsv}>Export worksheet (CSV)</Button>
          {confirm ? (
            <>
              <Button variant="danger" onClick={() => { reset(); setConfirm(false); }}>Yes — wipe everything</Button>
              <Button onClick={() => setConfirm(false)}>Cancel</Button>
            </>
          ) : (
            <Button variant="danger" onClick={() => setConfirm(true)}>Reset progress…</Button>
          )}
        </div>
        <p className="rd-muted mt-2 text-xs">Reset clears XP, lessons, quiz records, drills and flashcards from this browser. Export first.</p>
      </Card>
    </div>
  );
}
