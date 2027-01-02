import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Logo, BeltBadge } from './ui';
import { useProgress } from '../state/progress';
import SearchOverlay, { type SearchEntry } from './SearchOverlay';

const NAV: { to: string; label: string }[] = [
  { to: '/school/resilience', label: 'Resilience' },
  { to: '/school/dfir', label: 'DFIR' },
  { to: '/sim', label: 'Crisis Command' },
  { to: '/drill', label: 'Daily' },
  { to: '/field', label: 'Field manual' },
  { to: '/advanced', label: 'Katas' },
  { to: '/tools', label: 'Tools' },
  { to: '/quiz', label: 'Quiz' },
  { to: '/flashcards', label: 'Cards' },
  { to: '/glossary', label: 'Glossary' },
  { to: '/lab', label: 'Lab' },
  { to: '/downloads', label: 'Downloads' },
  { to: '/progress', label: 'Progress' },
  { to: '/about', label: 'About' },
];

/**
 * App chrome: sticky header with belt status, ⌘K search, day/night toggle.
 * Visits are not tracked here — the lesson reader records lesson completion.
 */
export function Layout({ children }: { children: React.ReactNode }) {
  const { state, theme, toggleTheme } = useProgress();
  const [searchOpen, setSearchOpen] = useState(false);
  const [index, setIndex] = useState<SearchEntry[] | null>(null);
  const location = useLocation();
  const mainRef = useRef<HTMLElement>(null);

  // Re-focus main content on navigation so keyboard users land in the page.
  useEffect(() => {
    mainRef.current?.focus();
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const openSearch = useCallback(() => {
    setSearchOpen(true);
    // Lazy-load the index on first open.
    if (!index) {
      fetch(`${import.meta.env.BASE_URL}content/search-index.json`)
        .then((r) => (r.ok ? r.json() : []))
        .then((entries) => setIndex(entries))
        .catch(() => setIndex([]));
    }
  }, [index]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openSearch]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="skip-link no-print">
        Skip to content
      </a>
      <header className="no-print sticky top-0 z-40 border-b border-[color:var(--rd-line)] bg-[color:var(--rd-panel)]/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3">
          <NavLink to="/" className="flex items-center gap-2 font-bold">
            <Logo />
            <span className="text-lg">Resilience&nbsp;Dojo</span>
          </NavLink>
          <span className="hidden sm:inline-flex"><BeltBadge xp={state.xp} /></span>
          <span className="ml-auto inline-flex items-center gap-2">
            <button
              onClick={openSearch}
              className="rounded-lg border border-[color:var(--rd-line)] px-3 py-1.5 text-sm rd-muted hover:text-ink hover:border-indigo-400"
              aria-label="Search lessons, tools and glossary (Command K)"
            >
              <span aria-hidden="true">⌕</span> Search <kbd className="ml-1 hidden rounded border border-[color:var(--rd-line)] px-1 text-xs sm:inline">⌘K</kbd>
            </button>
            <button onClick={toggleTheme} className="rounded-lg border border-[color:var(--rd-line)] px-3 py-1.5 text-sm" aria-label={`Switch to ${theme === 'dark' ? 'day' : 'night'} mode`}>
              {theme === 'dark' ? 'Day' : 'Night'}
            </button>
          </span>
          <nav aria-label="Primary" className="flex flex-wrap gap-1 text-sm">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-lg px-2.5 py-1.5 transition-colors ${isActive ? 'border border-indigo-400 bg-indigo-600/20 text-indigo-300 dark:text-indigo-200' : 'rd-muted hover:text-ink'}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main id="main" ref={mainRef} tabIndex={-1} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 outline-none">
        {children}
      </main>

      <footer className="no-print border-t border-[color:var(--rd-line)] bg-[color:var(--rd-panel)]/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 text-xs rd-muted">
          <span>© 2026 Sean Wong · Resilience Dojo</span>
          <span>MIT (code) · CC BY-SA 4.0 (docs)</span>
          <NavLink to="/about" className="underline hover:text-ink">
            Licenses &amp; attributions
          </NavLink>
          <span className="ml-auto">When it breaks, know what to do.</span>
        </div>
      </footer>

      {searchOpen && <SearchOverlay entries={index} onClose={() => setSearchOpen(false)} />}
    </div>
  );
}
