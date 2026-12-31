import { Link } from 'react-router-dom';
import { TOOLS } from '../data/tools';
import { Badge, SectionTitle } from '../components/ui';

/** Practice hub for all interactive tools. */
export default function Tools() {
  return (
    <div>
      <SectionTitle sub="Every concept in the lessons has a tool here. Compute, break, rebuild — the numbers are teaching numbers; your business supplies the real ones.">
        Tools &amp; drills
      </SectionTitle>
      <div className="grid gap-4 md:grid-cols-2">
        {TOOLS.map((t) => (
          <Link key={t.id} to={t.path} className="rd-panel block p-5 hover:border-indigo-400">
            <div className="flex items-center justify-between">
              <h2 className="font-bold">{t.title}</h2>
              <Badge tone={t.track === 'dfir' ? 'dfir' : t.track === 'both' ? 'warn' : 'resilience'}>
                {t.track === 'dfir' ? 'DFIR' : t.track === 'both' ? 'Both' : 'Resilience'}
              </Badge>
            </div>
            <p className="rd-muted mt-2 text-sm">{t.blurb}</p>
            <p className="rd-muted mt-2 text-xs">~{t.minutes} · first use earns tool XP</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
