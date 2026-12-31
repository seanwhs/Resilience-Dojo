import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { TRACKS, type TrackId } from '../data/tracks';
import { Badge, Card, Progress, SchoolMark, SectionTitle } from '../components/ui';
import { useProgress } from '../state/progress';
import NotFound from './NotFound';

interface ManifestEntry {
  slug: string;
  title: string;
  words: number;
  minutes: number;
}

interface Manifest {
  generatedAt: string;
  tracks: Record<string, ManifestEntry[]>;
}

/**
 * School overview: part-by-part unit list with completion state and reading
 * times from the content manifest (built by scripts/build-library.mjs).
 */
export default function Track({ track }: { track: TrackId }) {
  const { school } = useParams();
  const { state } = useProgress();
  const [manifest, setManifest] = useState<Manifest | null>(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}content/manifest.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((m) => setManifest(m))
      .catch(() => setManifest(null));
  }, []);

  if (school !== undefined && school !== track) return <NotFound />;
  const t = TRACKS[track];
  const units = t.parts.flatMap((p) => p.units);
  const done = units.filter((u) => state.lessons[`${track}/${u.slug}`]).length;
  const minutes = (slug: string) => manifest?.tracks[track]?.find((e) => e.slug === slug)?.minutes ?? null;

  return (
    <div>
      <div className={`${track === 'dfir' ? 'hero-dfir' : 'hero'} rounded-3xl p-8 text-white`}>
        <div className="flex items-center gap-3">
          <SchoolMark track={track} className="h-10 w-10" />
          <Badge tone={track === 'dfir' ? 'dfir' : 'resilience'}>{track === 'dfir' ? 'Forensics & response' : 'BC · DR · Op-Res'}</Badge>
        </div>
        <h1 className="mt-3 text-3xl font-extrabold md:text-4xl">{t.title}</h1>
        <p className="mt-1 text-indigo-100/90">{t.tagline}</p>
        <p className="mt-3 max-w-3xl text-indigo-100/80">{t.blurb}</p>
        <p className="mt-4 text-sm font-semibold">{done}/{units.length} units complete</p>
        <div className="mt-2 max-w-md"><Progress value={(done / Math.max(1, units.length)) * 100} tone={track === 'dfir' ? 'sky' : 'indigo'} label={`${t.short} completion`} /></div>
      </div>

      {t.parts.map((part) => (
        <section key={part.name} className="mt-8" aria-labelledby={`part-${part.name}`}>
          <h2 id={`part-${part.name}`} className="mb-3 text-xl font-bold">{part.name}</h2>
          <div className="grid gap-3 md:grid-cols-2">
            {part.units.map((u, i) => {
              const complete = !!state.lessons[`${track}/${u.slug}`];
              const m = minutes(u.slug);
              return (
                <Link key={u.slug} to={`/learn/${track}/${u.slug}`} className="rd-panel block p-5 hover:border-indigo-400">
                  <div className="flex items-center justify-between">
                    <span className="rd-muted text-xs font-semibold uppercase tracking-wide">
                      {track === 'dfir' && /^ch\d+$/.test(u.slug) ? `Module ${u.slug.slice(2)}` : u.slug}
                    </span>
                    <span className="flex items-center gap-2">
                      {m !== null && <span className="rd-muted text-xs">~{m} min</span>}
                      {complete && <Badge tone="ok">✓ done</Badge>}
                    </span>
                  </div>
                  <h3 className="mt-1 font-bold">{u.title}</h3>
                  <p className="rd-muted mt-1 text-sm">{u.blurb}</p>
                  <span className="mt-3 inline-block text-sm text-indigo-300 underline">{i === 0 && done === 0 ? 'Start here →' : 'Read →'}</span>
                </Link>
              );
            })}
          </div>
        </section>
      ))}

      {t.extras && (
        <section className="mt-10" aria-labelledby="extras-h">
          <h2 id="extras-h" className="mb-3 text-xl font-bold">Deep dives &amp; build-along series</h2>
          {['Build-along tutorials', 'Deep dives'].map((part) => (
            <div key={part} className="mb-4">
              <h3 className="rd-muted mb-2 text-sm font-semibold uppercase tracking-wide">{part}</h3>
              <div className="grid gap-3 md:grid-cols-3">
                {t.extras!.filter((e) => e.part === part).map((e) => (
                  <Card key={e.slug} className="!p-4">
                    <Link to={`/learn/${track}/${e.slug}`} className="font-bold hover:text-indigo-300">{e.title}</Link>
                    <p className="rd-muted mt-1 text-sm">{e.blurb}</p>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {track === 'dfir' && (
        <Card className="mt-10">
          <SectionTitle sub="Hash, carve, parse and correlate evidence entirely in your browser — the tutorial series builds exactly this app.">
            Put the modules into practice
          </SectionTitle>
          <div className="flex flex-wrap gap-3">
            <Link to="/lab" className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500">Open the DFIR Lab</Link>
            <Link to="/tools/severity" className="rounded-lg border border-[color:var(--rd-line)] px-4 py-2 font-semibold hover:border-indigo-400">Severity triage tool</Link>
            <Link to="/quiz?track=dfir" className="rounded-lg border border-[color:var(--rd-line)] px-4 py-2 font-semibold hover:border-indigo-400">DFIR quiz</Link>
          </div>
        </Card>
      )}
    </div>
  );
}
