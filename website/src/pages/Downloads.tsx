import { useEffect, useState } from 'react';
import { Badge, Card, SectionTitle } from '../components/ui';
import NotFound from './NotFound';

interface Entry {
  label: string;
  file: string;
  kind: 'resilience' | 'book' | 'training';
  format: string;
  bytes: number;
}

const KIND_LABEL: Record<Entry['kind'], string> = {
  resilience: 'Resilience school',
  book: 'DFIR books',
  training: 'DFIR training kit',
};

/** Download centre: books, workbook, guides, templates — all FOSS-licensed. */
export default function Downloads() {
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}content/downloads.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error('missing'))))
      .then((e: Entry[]) => setEntries(e))
      .catch(() => setFailed(true));
  }, []);

  const fmt = (b: number) => (b >= 1e6 ? `${(b / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1e3))} KB`);

  return (
    <div>
      <SectionTitle sub="Full-length books, the lab workbook, trainer and student guides, and the template pack — usable offline, in workshops, or as your own course skeleton.">
        Downloads
      </SectionTitle>
      {failed && <NotFound message="The download manifest is unavailable in this build." />}
      {entries && (
        <div className="space-y-8">
          {(['resilience', 'book', 'training'] as const).map((kind) => {
            const rows = entries.filter((e) => e.kind === kind);
            if (rows.length === 0) return null;
            return (
              <section key={kind} aria-labelledby={`dl-${kind}`}>
                <h2 id={`dl-${kind}`} className="mb-3 text-xl font-bold">{KIND_LABEL[kind]}</h2>
                <div className="grid gap-3 md:grid-cols-2">
                  {rows.map((e) => (
                    <Card key={e.file} className="!p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-bold">{e.label}</p>
                          <p className="rd-muted mt-1 text-xs">{e.format} · {fmt(e.bytes)}</p>
                        </div>
                        <a href={`${import.meta.env.BASE_URL}downloads/${e.file}`} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500" download>
                          Download
                        </a>
                      </div>
                    </Card>
                  ))}
                </div>
              </section>
            );
          })}
          <Card>
            <p className="text-sm rd-muted">
              All documents are released under CC BY-SA 4.0 (docs) / MIT (code). You may adapt and reuse them with attribution —
              see <Badge tone="accent">About</Badge> for the licence notice and upstream credits.
            </p>
          </Card>
        </div>
      )}
      {!entries && !failed && <Card><p className="rd-muted animate-pulse">Loading manifest…</p></Card>}
    </div>
  );
}
