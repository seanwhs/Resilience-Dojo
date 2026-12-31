import { useMemo, useState } from 'react';
import { Badge, Card, SectionTitle } from '../components/ui';
import glossary from '../data/glossary.json';

interface Term {
  term: string;
  def: string;
  track: string;
}

/** Searchable merged glossary (BC/DR + DFIR vocabulary). */
export default function Glossary() {
  const [q, setQ] = useState('');
  const [track, setTrack] = useState('All');
  const terms = glossary.terms as Term[];

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return terms
      .filter((t) => track === 'All' || t.track === track)
      .filter((t) => !query || t.term.toLowerCase().includes(query) || t.def.toLowerCase().includes(query))
      .sort((a, b) => a.term.localeCompare(b.term));
  }, [q, track, terms]);

  return (
    <div>
      <SectionTitle sub={`${terms.length} terms across business continuity and digital forensics — the shared language both schools grade you on.`}>
        Glossary
      </SectionTitle>
      <Card className="!p-4">
        <div className="flex flex-wrap items-center gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Filter terms…"
            aria-label="Filter glossary"
            className="min-w-[220px] flex-1 rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-3 py-2"
          />
          {['All', 'resilience', 'dfir'].map((t) => (
            <button
              key={t}
              onClick={() => setTrack(t)}
              aria-pressed={track === t}
              className="rounded-lg border border-[color:var(--rd-line)] px-3 py-2 text-sm"
            >
              {t === 'All' ? 'All' : t === 'dfir' ? 'DFIR' : 'Resilience'}
            </button>
          ))}
        </div>
      </Card>
      <p className="rd-muted mt-3 text-sm" role="status">{filtered.length} term{filtered.length === 1 ? '' : 's'}</p>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        {filtered.map((t) => (
          <Card key={t.term} className="!p-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-bold">{t.term}</h2>
              <Badge tone={t.track === 'dfir' ? 'dfir' : 'resilience'}>{t.track === 'dfir' ? 'DFIR' : 'Res'}</Badge>
            </div>
            <p className="rd-muted mt-1 text-sm">{t.def}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
