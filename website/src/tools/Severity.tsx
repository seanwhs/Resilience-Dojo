import { useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { severity, type SeverityInput } from './logic';

interface Question {
  key: keyof SeverityInput;
  title: string;
  options: { label: string; value: number }[];
}

const QUESTIONS: Question[] = [
  { key: 'systems', title: 'What is affected?', options: [{ label: 'Lab / dev only', value: 0 }, { label: 'Internal production', value: 1 }, { label: 'Customer-facing production', value: 2 }] },
  { key: 'data', title: 'What data is at risk?', options: [{ label: 'None / public', value: 0 }, { label: 'Sensitive internal', value: 1 }, { label: 'Regulated (PII, health, payment)', value: 2 }] },
  { key: 'spread', title: 'How far has it spread?', options: [{ label: 'Contained on one host', value: 0 }, { label: 'A few hosts / services', value: 1 }, { label: 'Propagating or org-wide', value: 2 }] },
  { key: 'ransom', title: 'Ransomware or data theft indicators?', options: [{ label: 'None seen', value: 0 }, { label: 'Unclear', value: 1 }, { label: 'Confirmed', value: 2 }] },
  { key: 'persistence', title: 'Could the attacker still have access?', options: [{ label: 'No signs of persistence', value: 0 }, { label: 'Persistence suspected', value: 1 }] },
  { key: 'regulated', title: 'Is a regulated service inside its impact tolerance?', options: [{ label: 'Yes / not regulated', value: 0 }, { label: 'No — tolerance breached or at risk', value: 1 }] },
];

const SEV_TONE: Record<number, string> = { 1: 'var(--rd-bad)', 2: '#fb923c', 3: 'var(--rd-warn)', 4: 'var(--rd-ok)' };

/** Incident severity triage: six inputs → SEV verdict + first-hour actions. */
export function SeverityTool() {
  const { awardTool } = useProgress();
  const [answers, setAnswers] = useState<Partial<SeverityInput>>({});
  const [touched, setTouched] = useState(false);
  const touch = (k: keyof SeverityInput, v: number) => {
    setAnswers((a) => ({ ...a, [k]: v }));
    if (!touched) {
      setTouched(true);
      awardTool('severity');
    }
  };
  const complete = QUESTIONS.every((q) => answers[q.key] !== undefined);
  const result = complete ? severity(answers as SeverityInput) : null;

  return (
    <Card>
      <h2 className="text-2xl font-bold">Incident severity triage</h2>
      <p className="rd-muted mt-1 text-sm">Answer six questions in the first minutes of an incident. Teaching heuristic — your severity matrix wins on the day.</p>
      <div className="mt-4 space-y-4">
        {QUESTIONS.map((q) => (
          <div key={q.key}>
            <p className="font-semibold">{q.title}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {q.options.map((o) => (
                <Button key={o.label} aria-pressed={answers[q.key] === o.value} onClick={() => touch(q.key, o.value)}>
                  {o.label}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {result && (
        <div role="status" className="mt-4 rounded-xl border-2 p-4" style={{ borderColor: SEV_TONE[result.sev] }}>
          <h3 className="text-xl font-bold">{result.label} <span className="rd-muted text-sm font-normal">(score {result.score})</span></h3>
          <h4 className="mt-3 font-bold">First actions</h4>
          <ol className="mt-1 list-decimal pl-6 text-sm">
            {result.actions.map((a) => <li key={a}>{a}</li>)}
          </ol>
          <p className="rd-muted mt-3 text-xs">Severity is dynamic: re-run triage when scope or evidence changes, and let the incident commander own the call.</p>
        </div>
      )}
    </Card>
  );
}
