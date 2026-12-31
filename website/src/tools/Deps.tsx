import { useMemo, useState } from 'react';
import { Button, Card } from '../components/ui';
import { useProgress } from '../state/progress';
import { depAnalysis, DEP_SEED, type Service } from '../lib/deps';

/** Dependency & concentration mapper: find the failure surfaces in an estate. */
export function DepsTool() {
  const { awardTool } = useProgress();
  const [services, setServices] = useState<Service[]>(DEP_SEED);
  const [touched, setTouched] = useState(false);
  const touch = () => {
    if (!touched) {
      setTouched(true);
      awardTool('dependencies');
    }
  };
  const a = useMemo(() => depAnalysis(services), [services]);

  return (
    <Card>
      <h2 className="text-2xl font-bold">Dependency &amp; concentration mapper</h2>
      <p className="rd-muted mt-1 text-sm">
        Map the estate, then hunt the failure surfaces: hidden single points of failure, suppliers shared across Tier-1
        services, cycles that never recover in order, and chains so deep that a small break goes epic. Edit the demo estate to
        sketch yours.
      </p>

      <div className="mt-4 space-y-2">
        {services.map((s) => (
          <div key={s.id} className="rounded-xl border border-[color:var(--rd-line)] p-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm font-semibold"
                value={s.name}
                aria-label="Service name"
                onChange={(e) => {
                  touch();
                  setServices((sv) => sv.map((x) => (x.id === s.id ? { ...x, name: e.target.value } : x)));
                }}
              />
              <div className="flex gap-1">
                {([1, 2, 3] as const).map((t) => (
                  <Button
                    key={t}
                    aria-pressed={s.tier === t}
                    onClick={() => {
                      touch();
                      setServices((sv) => sv.map((x) => (x.id === s.id ? { ...x, tier: t } : x)));
                    }}
                  >
                    Tier {t}
                  </Button>
                ))}
              </div>
              <input
                className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm"
                value={s.supplier ?? ''}
                placeholder="Supplier / platform"
                aria-label="Supplier"
                onChange={(e) => {
                  touch();
                  setServices((sv) => sv.map((x) => (x.id === s.id ? { ...x, supplier: e.target.value } : x)));
                }}
              />
              <input
                className="rounded-lg border border-[color:var(--rd-line)] bg-[color:var(--rd-panel-2)] px-2 py-1 text-sm"
                value={s.region ?? ''}
                placeholder="Region / failure domain"
                aria-label="Region"
                onChange={(e) => {
                  touch();
                  setServices((sv) => sv.map((x) => (x.id === s.id ? { ...x, region: e.target.value } : x)));
                }}
              />
              <span className="rd-muted text-xs">deps: {s.dependencies.join(', ') || '—'}</span>
            </div>
            <div className="mt-2 flex flex-wrap gap-1">
              {services
                .filter((o) => o.id !== s.id)
                .map((o) => {
                  const on = s.dependencies.includes(o.id);
                  return (
                    <Button
                      key={o.id}
                      aria-pressed={on}
                      onClick={() => {
                        touch();
                        setServices((sv) =>
                          sv.map((x) =>
                            x.id === s.id ? { ...x, dependencies: on ? x.dependencies.filter((d) => d !== o.id) : [...x.dependencies, o.id] } : x,
                          ),
                        );
                      }}
                    >
                      {on ? '−' : '+'} {o.name}
                    </Button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-6 font-bold">Failure surfaces</h3>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        <Surface title="Single points of failure" tone={a.spofs.length > 0 ? 'warn' : 'ok'} items={a.spofs.map((s) => `${s.name} — underpins ${s.dependedOnBy.length} services`)} />
        <Surface title="Concentration (shared supplier or region across Tier-1)" tone={a.concentration.length > 0 ? 'warn' : 'ok'} items={a.concentration.map((c) => `${c.supplier}: ${c.services.join(', ')}`)} />
        <Surface title="Dependency cycles" tone={a.cycles.length > 0 ? 'bad' : 'ok'} items={a.cycles.map((c) => c.join(' → '))} />
        <Surface title="Unknown references" tone={a.missing.length > 0 ? 'bad' : 'ok'} items={a.missing.map((m) => `“${m}” is not in the map`)} />
        <Surface title="Tier-1 on one shared leg" tone={a.fragileTier1.length > 0 ? 'warn' : 'ok'} items={a.fragileTier1} />
        <div className="rd-panel p-4 text-sm">
          <b>Deepest chain: {a.maxDepth} hops.</b>
          <span className="rd-muted"> Every hop adds recovery time, forensic blind spots and a party you cannot call at 3 AM.</span>
        </div>
      </div>
    </Card>
  );
}

function Surface({ title, tone, items }: { title: string; tone: 'ok' | 'warn' | 'bad'; items: string[] }) {
  const toneText: Record<string, string> = { ok: '✅', warn: '⚠️', bad: '⛔' };
  return (
    <div className="rd-panel p-4 text-sm">
      <b>
        {toneText[tone]} {title}
      </b>
      {items.length === 0 ? (
        <p className="rd-muted mt-1">None found in the current map.</p>
      ) : (
        <ul className="mt-1 list-disc pl-5">
          {items.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
