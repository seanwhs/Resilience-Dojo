import { Link } from 'react-router-dom';
import { TRACKS, TRACK_IDS, type TrackId } from '../data/tracks';
import { TOOLS } from '../data/tools';
import { useProgress } from '../state/progress';
import { Badge, BeltBadge, Card, Progress } from '../components/ui';
import { beltFor } from '../data/belts';
import quizResilience from '../data/quiz-resilience.json';
import quizDfir from '../data/quiz-dfir.json';
import glossary from '../data/glossary.json';

const TOTAL_LESSONS = TRACK_IDS.reduce((a, t) => a + TRACKS[t].parts.reduce((b, p) => b + p.units.length, 0) + (TRACKS[t].extras?.length ?? 0), 0);
const TOTAL_QUIZ = quizResilience.items.length + quizDfir.items.length;

/** Where the learner should go next: first uncompleted lesson, else tools. */
function nextStep(state: ReturnType<typeof useProgress>['state']): { to: string; label: string } | null {
  for (const t of TRACK_IDS) {
    for (const unit of TRACKS[t].parts.flatMap((p) => p.units)) {
      if (!state.lessons[`${t}/${unit.slug}`]) return { to: `/learn/${t}/${unit.slug}`, label: unit.title };
    }
  }
  return null;
}

export default function Home() {
  const { state, belt, sensei } = useProgress();
  const next = nextStep(state);
  const completed = Object.keys(state.lessons).length;

  return (
    <div className="space-y-10">
      <section className="hero rounded-3xl p-8 md:p-12 text-white">
        <div className="flex flex-wrap items-center gap-3">
          <Badge tone="warn">Two schools · one dojo</Badge>
          <BeltBadge xp={state.xp} />
          {sensei && <Badge tone="ok">Sensei</Badge>}
        </div>
        <h1 className="mt-4 text-4xl font-extrabold md:text-5xl">When it breaks, know what to do.</h1>
        <p className="my-4 max-w-2xl text-lg text-indigo-100/90">
          Business continuity, disaster recovery and operational resilience — plus digital forensics &amp; incident response. Learned by doing: short lessons, live tools, crisis drills and a real forensics lab in your browser.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link to="/school/resilience" className="rounded-lg bg-amber-300 px-5 py-3 font-bold text-slate-900 hover:bg-amber-200">Start the Resilience school</Link>
          <Link to="/school/dfir" className="rounded-lg border border-white/70 px-5 py-3 font-bold hover:bg-white/10">Enter the DFIR school</Link>
          <Link to="/sim" className="rounded-lg border border-white/70 bg-black px-5 py-3 font-bold text-white hover:bg-slate-900">Crisis Command</Link>
          <Link to="/drill" className="rounded-lg border border-white/70 px-5 py-3 font-bold hover:bg-white/10">Today's drill</Link>
        </div>
      </section>

      {/* Crisis Command highlight */}
      <section className="rd-panel p-6" aria-labelledby="sim-h">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 id="sim-h" className="text-2xl font-bold">Crisis Command — playable incident simulations</h2>
            <p className="rd-muted mt-1 max-w-3xl text-sm">
              Nine multi-phase crises — ransomware, region loss, the 72-hour breach clock, supplier collapse, a bad update at global scale, the quiet leaver, a national blackout, a rogue AI agent, and the wiper that leaves nothing to ransom. Every call moves the clock, trust, budget and data integrity; every run ends with the reference play.
            </p>
          </div>
          <Link to="/sim" className="rounded-lg bg-indigo-600 px-5 py-3 font-bold text-white hover:bg-indigo-500">Take command</Link>
        </div>
      </section>

      {/* Daily drill + Field manual strip */}
      <section className="grid gap-4 md:grid-cols-2" aria-label="Daily practice">
        <Link to="/drill" className="rd-panel block p-6 hover:border-indigo-400">
          <h2 className="text-xl font-extrabold">Daily drill</h2>
          <p className="rd-muted mt-2 text-sm">Five questions a day, the same set worldwide, drawn from all {TOTAL_QUIZ}. Bank the result, keep the streak, let the compounding do the rest.</p>
          <p className="mt-3 text-sm font-semibold text-indigo-300">Open today's five →</p>
        </Link>
        <Link to="/field" className="rd-panel block p-6 hover:border-indigo-400">
          <h2 className="text-xl font-extrabold">Field manual</h2>
          <p className="rd-muted mt-2 text-sm">Sixteen printable crisis cards for 3 a.m.: the ransomware first hour, the breach clock, region failover, holding statements, the exercise-in-90-minutes.</p>
          <p className="mt-3 text-sm font-semibold text-indigo-300">Read the cards →</p>
        </Link>
      </section>

      {/* Continue-learning strip */}
      <Card>
        <div className="flex flex-wrap items-center gap-4">
          <div className="min-w-[220px] flex-1">
            <p className="text-sm rd-muted">Your training</p>
            <p className="mt-1 font-bold">
              {completed === 0 ? 'White belt, day one. Start with Foundations.' : `${completed} of ${TOTAL_LESSONS} lessons complete · ${state.xp} XP`}
            </p>
            {next && <p className="rd-muted mt-1 text-sm">Up next: <Link className="underline text-indigo-300" to={next.to}>{next.label}</Link></p>}
          </div>
          <div className="w-full sm:w-64">
            <Progress value={belt.progress * 100} label="Progress to next belt" />
            <p className="rd-muted mt-2 text-xs">
              {belt.next ? `${belt.next.min - state.xp} XP to ${belt.next.name} belt` : 'Top of the ladder — keep the streak alive.'}
            </p>
          </div>
          <Link to="/progress" className="rounded-lg border border-[color:var(--rd-line)] px-4 py-2 text-sm font-semibold hover:border-indigo-400">Dashboard</Link>
        </div>
      </Card>

      {/* Schools */}
      <section aria-labelledby="schools-h">
        <h2 id="schools-h" className="mb-4 text-2xl font-bold">Two schools, one ladder</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {TRACK_IDS.map((t) => (
            <SchoolCard key={t} track={t} done={TRACKS[t].parts.flatMap((p) => p.units).filter((u) => state.lessons[`${t}/${u.slug}`]).length} total={TRACKS[t].parts.reduce((a, p) => a + p.units.length, 0)} />
          ))}
        </div>
      </section>

      {/* Tools strip */}
      <section aria-labelledby="tools-h">
        <div className="mb-4 flex items-end justify-between">
          <h2 id="tools-h" className="text-2xl font-bold">Practise in the tools</h2>
          <Link to="/tools" className="text-sm underline text-indigo-300">All tools</Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.slice(0, 13).map((t) => (
            <Link key={t.id} to={t.path} className="rd-panel p-4 font-bold hover:border-indigo-400">
              {t.title}
              <span className="rd-muted block mt-1 text-xs font-normal">{t.blurb}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Numbers */}
      <section className="grid gap-3 sm:grid-cols-4" aria-label="Site contents">
        <Card className="text-center"><div className="text-2xl font-extrabold">{TOTAL_LESSONS}</div><div className="rd-muted text-sm">lessons &amp; guides</div></Card>
        <Card className="text-center"><div className="text-2xl font-extrabold">{TOOLS.length}</div><div className="rd-muted text-sm">interactive tools</div></Card>
        <Card className="text-center"><div className="text-2xl font-extrabold">{TOTAL_QUIZ}</div><div className="rd-muted text-sm">quiz questions</div></Card>
        <Card className="text-center"><div className="text-2xl font-extrabold">{glossary.terms.length}</div><div className="rd-muted text-sm">glossary terms</div></Card>
      </section>
    </div>
  );
}

function SchoolCard({ track, done, total }: { track: TrackId; done: number; total: number }) {
  const t = TRACKS[track];
  return (
    <Link to={`/school/${track}`} className={`rd-panel block p-6 hover:border-indigo-400 ${track === 'dfir' ? 'hero-dfir' : ''}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-extrabold">{t.title}</h3>
        <Badge tone={track === 'dfir' ? 'dfir' : 'resilience'}>{total} units</Badge>
      </div>
      <p className="rd-muted mt-2 text-sm">{t.blurb}</p>
      <div className="mt-4"><Progress value={(done / Math.max(1, total)) * 100} tone={track === 'dfir' ? 'sky' : 'indigo'} label={`${t.short} progress`} /></div>
      <p className="rd-muted mt-2 text-xs">{done}/{total} complete</p>
    </Link>
  );
}
