/** Registry of interactive tools — used by Home, search, and the Practice hub. */

export interface ToolDef {
  id: string;
  title: string;
  blurb: string;
  track: 'resilience' | 'dfir' | 'both';
  path: string;
  minutes: string;
}

export const TOOLS: ToolDef[] = [
  { id: 'timeline', title: 'Recovery timeline', blurb: 'Slide RPO, RTO, WRT and MTPD; see the buffer rule break or hold.', track: 'resilience', path: '/tools/timeline', minutes: '3 min' },
  { id: 'bia-tool', title: 'Mini BIA', blurb: 'Score a process into a tier and get RTO/RPO targets plus dependency checks.', track: 'resilience', path: '/tools/bia-tool', minutes: '5 min' },
  { id: 'cost', title: 'DR cost ladder', blurb: 'Compare running cost against expected outage loss across four strategies.', track: 'resilience', path: '/tools/cost', minutes: '3 min' },
  { id: 'backup', title: '3-2-1-1-0 backup audit', blurb: 'Check your backup posture against the ransomware-proof pattern; get concrete gaps.', track: 'resilience', path: '/tools/backup', minutes: '4 min' },
  { id: 'severity', title: 'Incident severity triage', blurb: 'Six inputs, one verdict: SEV 1-4 with the first-hour checklist.', track: 'dfir', path: '/tools/severity', minutes: '3 min' },
  { id: 'deadlines', title: 'Reporting deadline planner', blurb: 'Stack GDPR, NIS2, DORA, SEC and Singapore clocks for one incident.', track: 'both', path: '/tools/deadlines', minutes: '3 min' },
  { id: 'tabletop', title: 'Tabletop simulator', blurb: 'Sixteen crisis drills with injects, scoring and after-action reviews.', track: 'both', path: '/tools/tabletop', minutes: '10 min' },
  { id: 'readiness', title: 'Readiness check', blurb: 'Twelve honest questions; a score, a verdict and your next three actions.', track: 'resilience', path: '/tools/readiness', minutes: '5 min' },
  { id: 'risk', title: 'Risk & ALE quantifier', blurb: 'SLE × ARO → ALE, residual risk after controls, and the payback case for the board.', track: 'resilience', path: '/tools/risk', minutes: '6 min' },
  { id: 'dependencies', title: 'Dependency mapper', blurb: 'Find single points of failure, supplier concentration, cycles and chain depth.', track: 'resilience', path: '/tools/dependencies', minutes: '8 min' },
  { id: 'strategy', title: 'Recovery strategy selector', blurb: 'Match the four DR postures to your RTO, RPO, budget and team capability.', track: 'resilience', path: '/tools/strategy', minutes: '4 min' },
  { id: 'ioc', title: 'IOC validator', blurb: 'Classify and format-check an indicator watchlist with first triage steps per type.', track: 'dfir', path: '/tools/ioc', minutes: '5 min' },
  { id: 'custody', title: 'Chain-of-custody builder', blurb: 'Log hand-offs and hashes; the audit flags gaps a defence counsel would probe.', track: 'dfir', path: '/tools/custody', minutes: '6 min' },
];

export const toolById = (id: string) => TOOLS.find((t) => t.id === id);
