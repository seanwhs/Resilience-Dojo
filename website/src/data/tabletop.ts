/** Tabletop drill scenarios. Pure step data; the scoring engine is extracted for tests. */

export interface DrillStep {
  /** The situation injected at this point of the scenario. */
  inject: string;
  good: string;
  bad: string;
  /** Why the good call is right — shown in the after-action review. */
  why: string;
}

export interface Scenario {
  id: string;
  name: string;
  track: 'resilience' | 'dfir';
  blurb: string;
  steps: DrillStep[];
}

export const SCENARIOS: Scenario[] = [
  {
    id: 'ransomware-2am',
    name: 'Ransomware at 2 AM',
    track: 'dfir',
    blurb: 'Encryption is spreading. Restore or isolate? Call first or delete last?',
    steps: [
      { inject: 'Billing data is encrypting.', good: 'Isolate the hosts, keep them powered', bad: 'Wipe and rebuild now', why: 'Isolation stops spread and keeps the evidence the investigation needs.' },
      { inject: 'A ransom note arrives.', good: 'Call the insurer, counsel and response team', bad: 'Negotiate alone', why: 'Early calls protect insurance cover and your legal position.' },
      { inject: 'Backups exist.', good: 'Restore into a clean room and scan', bad: 'Restore straight to production', why: 'Backups may contain the intruder; a clean room stops re-encryption.' },
      { inject: 'A journalist calls asking about "the attack".', good: 'Stay calm, point to the agreed holding statement and next update time', bad: 'Explain everything you know so far', why: 'Unverified details harden into headlines; the comms lead owns statements.' },
    ],
  },
  {
    id: 'black-friday-region',
    name: 'Region down on Black Friday',
    track: 'resilience',
    blurb: 'Peak trading, primary region dark, DNS cached, customers watching.',
    steps: [
      { inject: 'The primary region is dark.', good: 'Declare and follow the failover runbook', bad: 'Wait for the provider', why: 'A clear, pre-agreed trigger saves hours of debate.' },
      { inject: 'DNS TTL was 24 hours.', good: 'Use the traffic manager / edge controls, and tell customers', bad: 'Promise recovery in minutes', why: 'Cached records outlast promises; control what you can and be honest.' },
      { inject: 'The primary returns.', good: 'Reconcile data, then fail back in a planned window', bad: 'Switch back at once', why: 'Rushing risks lost writes and split-brain corruption.' },
      { inject: 'Revenue is still 30% below normal after failover.', good: 'Trace the dependency map — one Tier-1 integration still points at the dead region', bad: 'Declare victory and close the bridge', why: 'Partial recovery is common; the dependency map finds the stragglers.' },
    ],
  },
  {
    id: 'payment-provider',
    name: 'Payment provider offline',
    track: 'resilience',
    blurb: 'Checkout is up but cards are declining. Revenue is leaking by the minute.',
    steps: [
      { inject: 'Card payments fail.', good: 'Activate the agreed fallback', bad: 'Retry every payment rapidly', why: 'Retries add load and duplicate charges.' },
      { inject: 'Support queues explode.', good: 'Publish a status page with next update time', bad: 'Stay silent until fixed', why: 'Honest, scheduled updates keep trust.' },
      { inject: 'Service returns.', good: 'Reconcile orders, then drain slowly', bad: 'Charge everything at once', why: 'Reconciliation avoids double charges and lost orders.' },
      { inject: 'The provider asks you to resend the failed batch.', good: 'Check which payments actually settled first', bad: 'Resend everything immediately', why: 'Blind resends create duplicate charges; verify, then send only the remainder.' },
    ],
  },
  {
    id: 'saas-breach',
    name: 'SaaS vendor breach',
    track: 'dfir',
    blurb: 'Your helpdesk SaaS was breached. Your data was in it.',
    steps: [
      { inject: 'The vendor confirms unauthorised access to your tenant.', good: 'Preserve their forensic report, rotate credentials and review tenant audit logs', bad: 'Delete the compromised accounts at once', why: 'Destruction before evidence capture loses the only copy of the truth.' },
      { inject: 'Support agents use the same password elsewhere.', good: 'Force resets and check those services for reuse damage', bad: 'Assume the policy prevented reuse', why: 'Credential reuse is how a vendor breach becomes your breach.' },
      { inject: 'Customer PII was stored in the tenant.', good: 'Start the regulator clock assessment with counsel (72h rule for personal data)', bad: 'Wait until you "understand it fully" to look at the deadline', why: 'The 72-hour clock starts at awareness; assessment and counsel come first.' },
      { inject: 'The vendor offers a free subscription month.', good: 'Ask for recovery evidence: what was restored, when, and how verified', bad: 'Accept and move on', why: 'Credits refund money, not service; evidence proves recovery.' },
    ],
  },
  {
    id: 'restore-fails',
    name: 'The restore fails',
    track: 'resilience',
    blurb: 'Ransomware contained, but the backup restore won\'t boot. Now what?',
    steps: [
      { inject: 'The full restore fails at 60% — checksum errors.', good: 'Fall back to the immutable copy and test-restore it first', bad: 'Retry the same corrupt restore repeatedly', why: 'Repeating a broken path wastes the recovery window; use the isolated copy.' },
      { inject: 'The immutable copy is 48 hours old.', good: 'Plan for RPO breach: identify what changed since, recover from source systems where possible', bad: 'Hide the gap from the business', why: 'Honest gaps get worked around; hidden ones compound.' },
      { inject: 'Someone proposes paying the attacker for a decrypter.', good: 'Route the decision through counsel, insurer and the response team', bad: 'Pay quickly to "just end it"', why: 'Payment decisions are legal, sanctions-checked, and don\'t guarantee keys.' },
      { inject: 'Systems are back; the backlog is 2 days of orders.', good: 'Run the work-recovery plan: prioritise, reconcile, and time-box the catch-up', bad: 'Let every team pull the backlog at once', why: 'Uncoordinated catch-up corrupts data and burns out the team.' },
    ],
  },
  {
    id: 'insider-exfil',
    name: 'Insider exfiltration',
    track: 'dfir',
    blurb: 'A resigned engineer copied the customer list. HR wants action, counsel wants evidence.',
    steps: [
      { inject: 'Manager reports USB copying on Friday.', good: 'Preserve the device and workstation; involve counsel and HR before any interview', bad: 'Confront the employee immediately', why: 'Confrontation tips them off; evidence discipline protects the case either way.' },
      { inject: 'You need their laptop image.', good: 'Acquire with hashes and chain of custody', bad: 'Have IT "just copy the folder"', why: 'An unverified copy may be inadmissible — process is the proof.' },
      { inject: 'Evidence suggests the list went to a competitor.', good: 'Hand the assessed facts to counsel for legal steps', bad: 'Email the competitor a warning', why: 'Contacting third parties mid-investigation can breach duties and spook evidence.' },
      { inject: 'Staff are gossiping about the investigation.', good: 'Publish a neutral reminder of the acceptable-use policy', bad: 'Share details to show you act fast', why: 'Confidentiality protects the process and the presumption of innocence.' },
    ],
  },
  {
    id: 'flood-office',
    name: 'Flood hits the office',
    track: 'resilience',
    blurb: 'Water is rising. People, place and paper are all in the blast radius.',
    steps: [
      { inject: 'Flood warning issued for tonight.', good: 'Account for people first: who can work remotely, who needs equipment tonight', bad: 'Move the servers to higher ground', why: 'Life safety first; hardware is replaceable.' },
      { inject: 'The office is unreachable.', good: 'Activate remote working and the alternate-site rota', bad: 'Wait for the building manager', why: 'Pre-agreed rota and kit make the switch a decision, not a project.' },
      { inject: 'Paper records are in the basement.', good: 'Salvage plan and reconstruction from digital sources; note what is lost', bad: 'Assume the cloud has everything', why: 'Hybrid estates keep hybrid records; know what exists only on paper.' },
      { inject: 'Staff ask about pay and safety.', good: 'HR leads a clear, regular staff comms channel', bad: 'Leave it to team leads ad hoc', why: 'Consistent messages prevent rumour-driven second crises.' },
    ],
  },
];

/** Dojo scoring: poor calls cost clock, trust, budget and data integrity. */
export interface DrillScore {
  hours: number;
  trust: number;
  budget: number;
  integrity: number;
  poor: number;
}

export function scoreDrill(choices: boolean[]): DrillScore {
  const poor = choices.filter((c) => !c).length;
  return {
    hours: choices.length + poor * 3,
    trust: Math.max(0, 100 - poor * 25),
    budget: Math.max(0, 100 - poor * 20),
    integrity: Math.max(0, 100 - poor * 15),
    poor,
  };
}

export function drillRating(score: DrillScore): string {
  if (score.poor === 0) return 'Flawless run. Every call matched the plan.';
  if (score.poor <= 1) return 'Solid run — one misstep. Review it below.';
  if (score.poor <= 2) return 'Rough run. The after-action actions matter here.';
  return 'Crisis badly handled — that is exactly why we rehearse.';
}
