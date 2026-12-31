/** Incident reporting clocks. Teaching summary, checked December 2026. Not legal advice. */
export interface Clock { regime: string; step: string; due: Date }

const hours = (d: Date, n: number) => new Date(d.getTime() + n * 3_600_000);
const endOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59);
const days = (d: Date, n: number) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
/** One calendar month later, clamped to the month's last day. */
export const addMonth = (d: Date) => {
  const x = new Date(d);
  x.setDate(1); x.setMonth(x.getMonth() + 1);
  x.setDate(Math.min(d.getDate(), new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate()));
  return x;
};
/** Weekends skipped; public holidays are not. */
export const addBusinessDays = (d: Date, n: number) => {
  let x = d;
  while (n > 0) { x = days(x, 1); if (x.getDay() % 6 !== 0) n--; }
  return x;
};

type Step = [string, (aware: Date, decided: Date) => Date];
const dora = (a: Date, c: Date) => new Date(Math.min(+hours(c, 4), +hours(a, 24)));

export const REGIMES: { id: string; name: string; who: string; steps: Step[] }[] = [
  { id: 'gdpr', name: 'GDPR', who: 'Personal data breach, EU', steps: [['Notify the supervisory authority', (a) => hours(a, 72)]] },
  { id: 'nis2', name: 'NIS2', who: 'Essential and important entities, EU (check national law)', steps: [
    ['Early warning', (a) => hours(a, 24)], ['Incident notification', (a) => hours(a, 72)], ['Final report', (a) => addMonth(hours(a, 72))]] },
  { id: 'dora', name: 'DORA', who: 'EU financial entities, major ICT incident', steps: [
    ['Initial notification', dora], ['Intermediate report', (a, c) => hours(dora(a, c), 72)], ['Final report', (a, c) => addMonth(hours(dora(a, c), 72))]] },
  { id: 'cra', name: 'Cyber Resilience Act', who: 'Product makers, severe incident', steps: [
    ['Early warning', (a) => hours(a, 24)], ['Notification', (a) => hours(a, 72)], ['Final report', (a) => addMonth(hours(a, 72))]] },
  { id: 'sec', name: 'SEC Form 8-K', who: 'US-listed companies, material incident', steps: [['File Item 1.05', (_a, c) => endOfDay(addBusinessDays(c, 4))]] },
  { id: 'mas', name: 'MAS', who: 'Singapore financial institutions, reportable incident', steps: [
    ['Notify MAS', (a) => hours(a, 1)], ['Root cause and impact report', (a) => days(a, 14)]] },
  { id: 'cii', name: 'Cybersecurity Act (CII)', who: 'Singapore critical information infrastructure owners', steps: [
    ['Initial notification', (a) => hours(a, 2)], ['Supplementary details', (a) => hours(a, 72)], ['Final report', (a) => days(hours(a, 72), 30)]] },
  { id: 'pdpa', name: 'PDPA', who: 'Singapore notifiable data breach', steps: [['Notify the PDPC', (_a, c) => endOfDay(days(c, 3))]] },
];

export function clocks(ids: string[], aware: Date, decided: Date): Clock[] {
  return REGIMES.filter((r) => ids.includes(r.id))
    .flatMap((r) => r.steps.map(([step, f]) => ({ regime: r.name, step, due: f(aware, decided) })))
    .sort((x, y) => +x.due - +y.due);
}

export function toIcs(list: Clock[]): string {
  const t = (d: Date) => d.toISOString().replace(/[-:]|\.\d{3}/g, '');
  const events = list.map((c, i) => ['BEGIN:VEVENT', `UID:${i}-${+c.due}@resilience-dojo`, `DTSTAMP:${t(new Date())}`, `DTSTART:${t(c.due)}`, `SUMMARY:${c.regime}: ${c.step}`, 'END:VEVENT'].join('\r\n'));
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Resilience Dojo//EN', ...events, 'END:VCALENDAR'].join('\r\n');
}
