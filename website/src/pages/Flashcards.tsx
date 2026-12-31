import { useMemo, useState } from 'react';
import { Button, Card, SectionTitle } from '../components/ui';
import glossary from '../data/glossary.json';
import { useProgress } from '../state/progress';

interface Card2 {
  term: string;
  def: string;
  track: string;
}

/** Flashcards over the merged glossary with known/again tracking. */
export default function Flashcards() {
  const { state, awardFlash } = useProgress();
  const cards = glossary.terms as Card2[];
  const tracks = ['All', 'resilience', 'dfir'];
  const [track, setTrack] = useState('All');
  const [onlyUnknown, setOnlyUnknown] = useState(false);
  const [i, setI] = useState(0);
  const [shown, setShown] = useState(false);

  const deck = useMemo(() => {
    const base = cards.filter((c) => track === 'All' || c.track === track);
    return onlyUnknown ? base.filter((c) => !state.flash[c.term]) : base;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [track, onlyUnknown, state.flash]);

  if (deck.length === 0) {
    return (
      <div>
        <SectionTitle sub="Flip through the merged glossary until every term is reflex.">Flashcards</SectionTitle>
        <Card>
          <p className="font-bold">Deck cleared 🎉</p>
          <p className="rd-muted mt-1 text-sm">No unknown cards in this filter. Loosen the filter or pick another school.</p>
          <Button className="mt-3" onClick={() => { setOnlyUnknown(false); setI(0); }}>Show all cards</Button>
        </Card>
      </div>
    );
  }

  const card = deck[i % deck.length];
  const go = (step: number) => {
    setI((v) => (v + step + deck.length) % deck.length);
    setShown(false);
  };
  const known = (k: boolean) => {
    if (k) awardFlash(card.term);
    go(1);
  };

  return (
    <div>
      <SectionTitle sub={`${cards.length} terms across BC/DR and DFIR. Mark a card known to bank it — unknown-first mode keeps the hard ones coming back.`}>
        Flashcards
      </SectionTitle>
      <Card>
        <div className="flex flex-wrap items-center gap-2">
          {tracks.map((t) => (
            <Button key={t} aria-pressed={track === t} onClick={() => { setTrack(t); setI(0); setShown(false); }}>
              {t === 'All' ? 'All' : t === 'dfir' ? 'DFIR' : 'Resilience'}
            </Button>
          ))}
          <Button aria-pressed={onlyUnknown} onClick={() => { setOnlyUnknown(!onlyUnknown); setI(0); setShown(false); }}>
            {onlyUnknown ? 'Unknown first: on' : 'Unknown first: off'}
          </Button>
          <span className="rd-muted ml-auto text-sm">{Object.keys(state.flash).length} known</span>
        </div>
        <p className="rd-muted mt-4 text-sm">Card {(i % deck.length) + 1} of {deck.length}{card.track !== 'All' ? ` · ${card.track}` : ''}</p>
        <p className="my-6 text-center text-2xl font-extrabold" aria-live="polite">{card.term}</p>
        <div role="status" className="min-h-[60px] rounded-xl border border-dashed border-[color:var(--rd-line)] p-4 text-center">
          {shown ? <p>{card.def}</p> : <p className="rd-muted">Answer hidden — recall it out loud, then reveal.</p>}
        </div>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <Button onClick={() => go(-1)}>Previous</Button>
          <Button variant={shown ? 'ghost' : 'solid'} onClick={() => setShown(!shown)}>{shown ? 'Hide answer' : 'Reveal answer'}</Button>
          {shown && (
            <>
              <Button onClick={() => known(false)}>Review again</Button>
              <Button variant="solid" onClick={() => known(true)}>I knew it · +5 XP</Button>
            </>
          )}
        </div>
      </Card>
    </div>
  );
}
