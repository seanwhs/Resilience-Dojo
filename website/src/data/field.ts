/** The Field Manual — one-page crisis cards, printable at 3 a.m. */

export interface FieldCard {
  slug: string;
  title: string;
  blurb: string;
  track: 'resilience' | 'dfir' | 'both';
}

/** Order = the print order. Keep slugs in sync with public/content/field/. */
export const FIELD_CARDS: FieldCard[] = [
  { slug: 'ransomware-first-hour', title: 'Ransomware: the first hour', blurb: 'Declare, isolate, freeze backups, capture evidence — the minute-by-minute card.', track: 'both' },
  { slug: 'region-failover', title: 'Region failover', blurb: 'Traffic first, data second; the trap checklist for the moment you cannot think.', track: 'resilience' },
  { slug: 'breach-clock-72h', title: 'The breach clock', blurb: 'GDPR, NIS2, DORA, SEC, PDPA and MAS clocks on one table — starts at awareness.', track: 'both' },
  { slug: 'supplier-collapse', title: 'Supplier collapse', blurb: 'Sever → invoke → freeze → evidence → manual mode → alternate tested small.', track: 'resilience' },
  { slug: 'holding-statement', title: 'Holding statements that hold', blurb: 'Acknowledge → bound → care → schedule. Three pre-approved versions.', track: 'resilience' },
  { slug: 'board-update', title: 'Board update: one page', blurb: 'Situation, impact, the decisions you need, plan, next checkpoint.', track: 'resilience' },
  { slug: 'exercise-day', title: 'Run a crisis exercise in 90 minutes', blurb: 'For first-time facilitators: objective, injects, blameless, five actions.', track: 'resilience' },
  { slug: 'ddos-playbook', title: 'DDoS first response', blurb: 'Shape, not size. Rehearsed reroute, protect checkout, degrade the rest.', track: 'resilience' },
  { slug: 'backup-restore-audit', title: 'Backup & restore assurance audit', blurb: 'The 3-2-1-1-0 questions plus the quarterly restore drill that finds the truth.', track: 'resilience' },
  { slug: 'first-response-evidence', title: 'DFIR first response', blurb: 'Order of volatility, custody rules, and the ten triage questions.', track: 'dfir' },
  { slug: 'phishing-triage', title: 'Phishing triage & the help-desk fraud call', blurb: 'Six header checks plus the out-of-band verification script for the convincing caller.', track: 'dfir' },
  { slug: 'insider-concern', title: 'Insider concern', blurb: 'Preserve before confrontation; counsel picks the lane; neutral comms.', track: 'dfir' },
  { slug: 'cert-expiry', title: 'Certificate & domain expiry', blurb: 'The most predictable outage: emergency renew path and the standing fixes.', track: 'resilience' },
  { slug: 'key-person', title: 'Key-person & bus factor', blurb: 'Artifacts → archaeologist → manual mode → runbook from the incident.', track: 'resilience' },
  { slug: 'data-corruption', title: 'Silent data corruption', blurb: 'Quarantine the writer, bound the window, clean-room replay, compensate downstream.', track: 'resilience' },
  { slug: 'ai-incident', title: 'AI system incident', blurb: 'Four failure classes, agent containment, and the AI-specific trap list.', track: 'both' },
];

export const fieldCard = (slug: string) => FIELD_CARDS.find((c) => c.slug === slug);
