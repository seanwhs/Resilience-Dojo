import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Badge, Button, Card, SectionTitle } from '../components/ui';
import { LessonBody, renderLessonMarkdown } from '../components/LessonBody';
import { FIELD_CARDS, fieldCard } from '../data/field';
import NotFound from './NotFound';

/**
 * The Field Manual — crisis cards for 3 a.m. Printable, dependency-free,
 * no lesson XP here: these are references, not curriculum.
 */
export default function Field() {
  return (
    <div className="space-y-4">
      <SectionTitle sub="Sixteen one-page crisis cards. Read them in daylight, print the ones your incident would need, and laminate the first three.">
        Field manual
      </SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {FIELD_CARDS.map((c) => (
          <Link key={c.slug} to={`/field/${c.slug}`} className="rd-panel block p-4 hover:border-indigo-400">
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-bold">{c.title}</h2>
              <Badge tone={c.track === 'dfir' ? 'dfir' : c.track === 'both' ? 'warn' : 'resilience'}>{c.track === 'both' ? 'both' : c.track}</Badge>
            </div>
            <span className="rd-muted mt-1 block text-xs">{c.blurb}</span>
          </Link>
        ))}
      </div>
      <Card className="no-print">
        <p className="rd-muted text-sm">
          Cards pair with the tools: the <Link className="underline text-indigo-300" to="/tools/deadlines">deadline planner</Link> behind the
          breach clock, the <Link className="underline text-indigo-300" to="/tools/backup">backup audit</Link> behind the restore card, and the{' '}
          <Link className="underline text-indigo-300" to="/tools/tabletop">tabletop simulator</Link> behind the exercise-day card.
        </p>
      </Card>
    </div>
  );
}

/** A single field card, rendered from markdown, with print and prev/next. */
export function FieldCardPage() {
  const { slug } = useParams();
  const card = slug ? fieldCard(slug) : undefined;
  const [html, setHtml] = useState<string | null>(null);
  const [missing, setMissing] = useState(false);

  useEffect(() => {
    if (!card) return;
    let live = true;
    setHtml(null);
    setMissing(false);
    fetch(`${import.meta.env.BASE_URL}content/field/${card.slug}.md`)
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.text();
      })
      .then(async (t) => {
        if (live) setHtml(await renderLessonMarkdown(t));
      })
      .catch(() => {
        if (live) setMissing(true);
      });
    return () => {
      live = false;
    };
  }, [card]);

  if (!card) return <NotFound message="No field card with that name." />;

  const idx = FIELD_CARDS.findIndex((c) => c.slug === card.slug);
  const prev = FIELD_CARDS[idx - 1];
  const next = FIELD_CARDS[idx + 1];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2 no-print">
        <Link to="/field" className="rd-muted text-sm underline hover:text-ink">← Field manual</Link>
        <span className="flex-1" />
        <Button onClick={() => window.print()} aria-label="Print this card">Print</Button>
      </div>
      {missing && <NotFound message={`No card file for “${card.slug}”.`} />}
      {!missing && !html && <Card><p className="rd-muted animate-pulse">Loading card…</p></Card>}
      {!missing && html && (
        <Card>
          <LessonBody html={html} rigour={false} />
        </Card>
      )}
      <nav className="mt-6 grid gap-3 sm:grid-cols-2 no-print" aria-label="Card navigation">
        {prev ? <Link to={`/field/${prev.slug}`} className="rd-panel p-4 text-sm hover:border-indigo-400"><span className="rd-muted block text-xs">← Previous card</span>{prev.title}</Link> : <span />}
        {next ? <Link to={`/field/${next.slug}`} className="rd-panel p-4 text-sm hover:border-indigo-400"><span className="rd-muted block text-xs">Next card →</span>{next.title}</Link> : <span />}
      </nav>
    </div>
  );
}
