import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export interface SearchEntry {
  type: 'lesson' | 'glossary' | 'tool' | 'quiz' | 'sim' | 'field';
  track?: string;
  slug?: string;
  path: string;
  title: string;
  text: string;
}

interface Hit extends SearchEntry {
  score: number;
}

/**
 * ⌘K search across lessons, glossary, tools and quiz topics.
 * Keyboard: ↑/↓ move, Enter opens, Esc closes. Plain substring scoring keeps
 * the index small enough to filter on every keystroke without a worker.
 */
export default function SearchOverlay({ entries, onClose }: { entries: SearchEntry[] | null; onClose: () => void }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => inputRef.current?.focus(), []);
  useEffect(() => setSel(0), [q]);

  const hits = useMemo<Hit[]>(() => {
    const query = q.trim().toLowerCase();
    if (!entries || !query) return [];
    const words = query.split(/\s+/);
    return entries
      .map((e) => {
        const title = e.title.toLowerCase();
        const text = e.text.toLowerCase();
        let score = 0;
        for (const w of words) {
          if (title.startsWith(w)) score += 12;
          else if (title.includes(w)) score += 6;
          else if (text.includes(w)) score += 2;
          else score -= 100; // every word must match somewhere
        }
        return { ...e, score };
      })
      .filter((e) => e.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 12);
  }, [q, entries]);

  const go = (hit?: Hit) => {
    const target = hit ?? hits[sel];
    if (!target) return;
    onClose();
    navigate(target.path);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
    else if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(s + 1, hits.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    else if (e.key === 'Enter') go();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 pt-24" role="dialog" aria-modal="true" aria-label="Site search" onClick={onClose}>
      <div className="rd-panel w-[min(92vw,640px)] overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKey}
          placeholder="Search lessons, terms, tools…"
          className="w-full border-b border-[color:var(--rd-line)] bg-transparent px-5 py-4 text-lg outline-none"
          aria-label="Search query"
        />
        <ul className="max-h-[50vh] overflow-y-auto py-2" role="listbox">
          {entries === null && <li className="px-5 py-3 rd-muted text-sm">Loading index…</li>}
          {entries !== null && q.trim() && hits.length === 0 && <li className="px-5 py-3 rd-muted text-sm">Nothing found for “{q}”.</li>}
          {hits.map((h, i) => (
            <li key={`${h.type}-${h.title}-${i}`}>
              <button
                onClick={() => go(h)}
                onMouseEnter={() => setSel(i)}
                className={`block w-full px-5 py-2.5 text-left text-sm ${i === sel ? 'bg-indigo-600/25' : ''}`}
                role="option"
                aria-selected={i === sel}
              >
                <span className="mr-2 inline-block rounded border border-[color:var(--rd-line)] px-1.5 py-0.5 text-xs rd-muted">{h.type}{h.track ? ` · ${h.track}` : ''}</span>
                <span className="font-semibold">{h.title}</span>
                <span className="rd-muted block truncate">{h.text.slice(0, 90)}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="rd-muted border-t border-[color:var(--rd-line)] px-5 py-2 text-xs">↑↓ choose · Enter open · Esc close</div>
      </div>
    </div>
  );
}
