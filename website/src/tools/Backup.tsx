import { useState } from 'react';
import { Button, Card, Progress } from '../components/ui';
import { useProgress } from '../state/progress';
import { BACKUP_CHECKS, backupAudit, type Tri } from './logic';

const OPTIONS: { label: string; value: Tri }[] = [
  { label: 'No', value: 0 },
  { label: 'Partly', value: 1 },
  { label: 'Yes, with evidence', value: 2 },
];

/** 3-2-1-1-0 backup posture audit. */
export function BackupTool() {
  const { awardTool, state } = useProgress();
  const [answers, setAnswers] = useState<Record<string, Tri>>(() => {
    // Nothing persisted for this tool yet — start all 'No'.
    return {};
  });
  const [touched, setTouched] = useState(false);
  const touch = (next: Record<string, Tri>) => {
    setAnswers(next);
    if (!touched) {
      setTouched(true);
      awardTool('backup');
    }
  };
  const v = backupAudit(answers);

  return (
    <Card>
      <h2 className="text-2xl font-bold">3-2-1-1-0 backup audit</h2>
      <p className="rd-muted mt-1 text-sm">
        3 copies, 2 media, 1 offsite, 1 immutable/air-gapped, 0 unverified restores. Answer honestly — saved only in this browser
        {state.tools.backup ? '' : ' (your first answer earns tool XP)'}.
      </p>
      <div className="mt-4 space-y-4">
        {BACKUP_CHECKS.map((c) => (
          <div key={c.id} className="border-b border-[color:var(--rd-line)] pb-3">
            <p className="font-semibold">{c.text}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {OPTIONS.map((o) => (
                <Button key={o.label} aria-pressed={answers[c.id] === o.value} onClick={() => touch({ ...answers, [c.id]: o.value })}>
                  {o.label}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div role="status" className="mt-4 rounded-xl border-2 border-indigo-500 p-4">
        <h3 className="text-xl font-bold">{v.percent}% — {v.headline}</h3>
        <div className="mt-3"><Progress value={v.percent} label="Backup posture score" /></div>
        {v.gaps.length > 0 && (
          <>
            <h4 className="mt-3 font-bold">Close these gaps</h4>
            <ul className="mt-1 list-disc pl-6 text-sm">
              {v.gaps.map((g) => <li key={g}>{g}</li>)}
            </ul>
          </>
        )}
      </div>
      <Button className="mt-4" onClick={() => touch({})}>Reset answers</Button>
    </Card>
  );
}
