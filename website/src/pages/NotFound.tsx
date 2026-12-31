import { Link } from 'react-router-dom';
import { Card } from '../components/ui';

export default function NotFound({ message }: { message?: string }) {
  return (
    <Card className="mx-auto max-w-xl text-center">
      <h1 className="text-3xl font-extrabold">404 — off the mat</h1>
      <p className="rd-muted mt-2">{message ?? 'That route does not exist in this dojo.'}</p>
      <div className="mt-4 flex justify-center gap-3">
        <Link to="/" className="rounded-lg bg-indigo-600 px-4 py-2 font-semibold text-white hover:bg-indigo-500">Back to the dojo</Link>
        <Link to="/school/resilience" className="rounded-lg border border-[color:var(--rd-line)] px-4 py-2 font-semibold hover:border-indigo-400">Resilience school</Link>
        <Link to="/school/dfir" className="rounded-lg border border-[color:var(--rd-line)] px-4 py-2 font-semibold hover:border-indigo-400">DFIR school</Link>
      </div>
    </Card>
  );
}
