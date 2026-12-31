import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TRACKS, type TrackId } from '../data/tracks';
import { renderLessonMarkdown } from '../components/LessonBody';
import { LessonBody } from '../components/LessonBody';
import { Badge, Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import NotFound from './NotFound';

const RIGOR_KEY = 'res.dojo.rigor';

interface Nav {
  prev: { to: string; title: string } | null;
  next: { to: string; title: string } | null;
  title: string | null;
}

/** Ordered navigation across parts + extras; extras keep their subdir path. */
function nav(track: TrackId, slug: string): Nav {
  const t = TRACKS[track];
  const seq: { slug: string; title: string }[] = [
    ...t.parts.flatMap((p) => p.units.map((u) => ({ slug: u.slug, title: u.title }))),
    ...(t.extras ?? []).map((e) => ({ slug: e.slug, title: e.title })),
  ];
  const i = seq.findIndex((s) => s.slug === slug);
  if (i === -1) return { prev: null, next: null, title: null };
  return {
    prev: i > 0 ? { to: `/learn/${track}/${seq[i - 1].slug}`, title: seq[i - 1].title } : null,
    next: i < seq.length - 1 ? { to: `/learn/${track}/${seq[i + 1].slug}`, title: seq[i + 1].title } : null,
    title: seq[i].title,
  };
}

export default function Lesson() {
  const { track: trackParam, '*': slugParam } = useParams();
  const track = trackParam as TrackId;
  const slug = slugParam ?? '';
  const key = `${track}/${slug}`;
  const { state, awardLesson } = useProgress();
  const [md, setMd] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);
  const [rigour, setRigour] = useState<boolean>(() => {
    try {
      return localStorage.getItem(RIGOR_KEY) === '1';
    } catch {
      return false;
    }
  });
  const n = useMemo(() => (TRACKS[track] ? nav(track, slug) : { prev: null, next: null, title: null }), [track, slug]);

  useEffect(() => {
    let live = true;
    setMd(null);
    setMissing(false);
    // Extras (tutorials/guides) carry their own subdirectory in the slug;
    // regular units live in content/<track>/<slug>.md.
    const path = slug.includes('/') ? slug : `${track}/${slug}`;
    fetch(`${import.meta.env.BASE_URL}content/${path}.md`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then(async (t) => {
        if (!live) return;
        setMd(await renderLessonMarkdown(t));
      })
      .catch(() => {
        if (live) setMissing(true);
      });
    return () => {
      live = false;
    };
  }, [slug]);

  useEffect(() => {
    try {
      localStorage.setItem(RIGOR_KEY, rigour ? '1' : '0');
    } catch {
      /* ignore */
    }
  }, [rigour]);

  if (!TRACKS[track] || !n.title || !slug) return <NotFound />;
  const complete = !!state.lessons[key];

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_260px]">
      <article className="min-w-0">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge tone={track === 'dfir' ? 'dfir' : 'resilience'}>{TRACKS[track].short}</Badge>
          <span className="rd-muted text-sm">{n.title}</span>
          {complete && <Badge tone="ok">✓ complete</Badge>}
        </div>

        {missing && <NotFound message={`No lesson file for “${slug}”.`} />}
        {!missing && !md && <Card><p className="rd-muted animate-pulse">Loading lesson…</p></Card>}
        {!missing && md && (
          <Card>
            <LessonBody html={md} rigour={rigour} />
          </Card>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-2 no-print">
          <Button
            variant={complete ? 'ghost' : 'solid'}
            onClick={() => awardLesson(key)}
            disabled={complete}
            aria-label={complete ? 'Lesson already marked complete' : 'Mark this lesson complete and earn XP'}
          >
            {complete ? '✓ Completed' : 'Mark complete · +30 XP'}
          </Button>
          <Button onClick={() => setRigour(!rigour)} aria-pressed={rigour}>
            {rigour ? 'Deep-dive: on' : 'Deep-dive: off'}
          </Button>
        </div>

        <nav className="mt-6 grid gap-3 sm:grid-cols-2 no-print" aria-label="Lesson navigation">
          {n.prev ? <Link to={n.prev.to} className="rd-panel p-4 text-sm hover:border-indigo-400"><span className="rd-muted block text-xs">← Previous</span>{n.prev.title}</Link> : <span />}
          {n.next ? <Link to={n.next.to} className="rd-panel p-4 text-sm hover:border-indigo-400"><span className="rd-muted block text-xs">Next →</span>{n.next.title}</Link> : <span />}
        </nav>
      </article>

      <aside className="no-print hidden lg:block">
        <Card className="sticky top-24 !p-4">
          <h2 className="text-sm font-bold uppercase tracking-wide rd-muted">On this page</h2>
          <p className="rd-muted mt-2 text-xs">Deep-dive sections (dashed boxes) show when the toggle is on. Everything renders offline once loaded.</p>
          <h3 className="mt-4 text-sm font-bold">Practice</h3>
          <ul className="mt-1 space-y-1 text-sm">
            {track === 'resilience' ? (
              <>
                <li><Link className="text-indigo-300 underline" to="/tools/timeline">Recovery timeline</Link></li>
                <li><Link className="text-indigo-300 underline" to="/tools/bia-tool">Mini BIA</Link></li>
                <li><Link className="text-indigo-300 underline" to="/tools/tabletop">Tabletop drill</Link></li>
              </>
            ) : (
              <>
                <li><Link className="text-indigo-300 underline" to="/lab">DFIR Lab</Link></li>
                <li><Link className="text-indigo-300 underline" to="/tools/severity">Severity triage</Link></li>
                <li><Link className="text-indigo-300 underline" to="/quiz?track=dfir">Module quiz</Link></li>
              </>
            )}
          </ul>
        </Card>
      </aside>
    </div>
  );
}
