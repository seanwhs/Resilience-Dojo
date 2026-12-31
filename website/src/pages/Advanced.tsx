import { useState } from 'react';
import { Button, Card, SectionTitle } from '../components/ui';
import units from '../data/advanced.json';

/** Advanced katas, open to every rank. */
export default function Advanced() {
  return (
    <div className="space-y-4">
      <SectionTitle sub="Ten katas for people who know the basics. Read, work the drill, then make the call. Open to every rank.">
        Advanced katas
      </SectionTitle>
      {units.map((u) => <Kata key={u.title} unit={u} />)}
    </div>
  );
}

function Kata({ unit }: { unit: (typeof units)[number] }) {
  // The first option in the data is correct; shuffle once per visit.
  const [options] = useState(() => [...unit.options].sort(() => Math.random() - 0.5));
  const [picked, setPicked] = useState<string | null>(null);
  return (
    <Card>
      <h2 className="text-xl font-bold">{unit.title}</h2>
      <p className="mt-2 max-w-3xl">{unit.brief}</p>
      <h3 className="mt-3 font-bold">Drill</h3>
      <ul className="mt-1 list-disc pl-6 text-sm">{unit.drill.map((d) => <li key={d}>{d}</li>)}</ul>
      <p className="mt-4 font-semibold">{unit.question}</p>
      {options.map((o) => (
        <Button key={o} className="mt-2 block w-full text-left" aria-pressed={picked === o} onClick={() => setPicked(o)}>{o}</Button>
      ))}
      {picked && (
        <p role="status" className="mt-3 text-sm">
          <strong>{picked === unit.options[0] ? 'Correct. ' : `Not quite. Best call: ${unit.options[0]}. `}</strong>{unit.why}
        </p>
      )}
    </Card>
  );
}
