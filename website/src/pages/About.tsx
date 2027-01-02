import { Link } from 'react-router-dom';
import { Card, SectionTitle, Badge } from '../components/ui';

/** About, licences, attributions and the honest disclaimer. */
export default function About() {
  return (
    <div className="max-w-3xl">
      <SectionTitle sub="A practice ground for business continuity, disaster recovery, operational resilience — and the forensics that starts when the incident is not an accident.">
        About Resilience Dojo
      </SectionTitle>

      <Card className="mb-4">
        <h2 className="text-xl font-bold">How to use the dojo</h2>
        <ol className="mt-2 list-decimal pl-6">
          <li>Read <Link className="text-indigo-300 underline" to="/learn/resilience/foundations">Foundations</Link>, then the BIA.</li>
          <li>Run the <Link className="text-indigo-300 underline" to="/tools/bia-tool">Mini BIA</Link> on a process you know.</li>
          <li>Set its targets on the <Link className="text-indigo-300 underline" to="/tools/timeline">Recovery timeline</Link>.</li>
          <li>Run a <Link className="text-indigo-300 underline" to="/tools/tabletop">tabletop drill</Link> with your team.</li>
          <li>Take command of a full crisis in <Link className="text-indigo-300 underline" to="/sim">Crisis Command</Link>.</li>
          <li>Take the <Link className="text-indigo-300 underline" to="/tools/readiness">readiness check</Link> and pick three actions.</li>
          <li>When you are ready for the incident side, enter the <Link className="text-indigo-300 underline" to="/school/dfir">DFIR school</Link> and open the <Link className="text-indigo-300 underline" to="/lab">Lab</Link>.</li>
        </ol>
      </Card>

      <Card className="mb-4">
        <h2 className="text-xl font-bold">What&apos;s new — v3.0, the Black Belt curriculum</h2>
        <ul className="mt-2 list-disc pl-6 text-sm">
          <li><b>Daily drill</b>: the same five questions worldwide every day, with streak tracking and XP — plus a streak dashboard on the Progress page.</li>
          <li><b>Field manual</b>: sixteen printable one-page crisis cards — the ransomware first hour, the breach clock, region failover, holding statements, exercise-in-90-minutes and more.</li>
          <li><b>Crisis Command</b> grew to <b>nine simulations</b>: a national blackout, a rogue AI agent, and a destructive wiper join the original six.</li>
          <li><b>362 quiz questions</b> (from 235) with six new topics, <b>174 glossary terms</b> (from 102), <b>24 tabletop drills</b> (from 16), <b>14 katas</b> (from 10).</li>
          <li><b>Six new researched deep dives</b> with sources: the CrowdStrike outage anatomy, OT/ICS resilience, cyber insurance &amp; war clauses, chaos engineering, and the artifact trail of a ransomware intrusion — plus a new curriculum unit, <i>OT, ICS &amp; physical process</i>.</li>
        </ul>
      </Card>

      <Card className="mb-4">
        <h2 className="text-xl font-bold">What&apos;s new — the Crisis Command expansion</h2>
        <ul className="mt-2 list-disc pl-6 text-sm">
          <li><b>Crisis Command</b>: six playable, phase-based incident simulations with a scored after-action review.</li>
          <li><b>Five new tools</b>: Risk &amp; ALE quantifier, dependency &amp; concentration mapper, recovery strategy selector, IOC validator, chain-of-custody builder.</li>
          <li><b>Nine researched deep dives</b> (2024-2026 facts, sources cited): DORA &amp; TLPT, ransomware economics, concentration risk (CrowdStrike, JLR), the regulation wave (NIS2, CPS 230, UK CSRB), the restore gap, AI &amp; resilience, cloud forensics, memory forensics, and the help-desk intrusion playbook.</li>
          <li><b>Sixteen tabletop drills</b> (from eleven), <b>235 quiz questions</b> (from 103), <b>102 glossary terms</b> (from 55), <b>ten advanced katas</b> (from six).</li>
        </ul>
      </Card>

      <Card className="mb-4">
        <h2 className="text-xl font-bold">Where the content comes from</h2>
        <p className="mt-2">
          The DFIR school is the complete curriculum of <b>DFIR Academy — Digital Forensics &amp; Incident Response: The Complete
          Practitioner&apos;s Course</b> by Sean Wong (12 modules, the build-along tutorial series, the DFIR Lab application, and the
          downloadable books and training kit), merged into this dojo with the original resilience curriculum.
        </p>
        <p className="mt-2">
          Everything here runs client-side. There is no account, no backend and no telemetry: progress lives in your browser&apos;s
          localStorage, and you can export it at any time from the <Link className="text-indigo-300 underline" to="/progress">progress dashboard</Link>.
        </p>
      </Card>

      <Card className="mb-4">
        <h2 className="text-xl font-bold">About the author</h2>
        <p className="mt-2">
          <b>Sean Wong</b> is an Enterprise Architect, AI-Native Full-Stack Developer and ACTA-certified Technical Trainer based in
          Singapore. He works at the intersection of agentic AI engineering and cybersecurity operations, designing secure,
          AI-augmented systems for high-stakes environments.
        </p>
      </Card>

      <Card className="mb-4">
        <h2 className="text-xl font-bold">Licenses &amp; attributions</h2>
        <ul className="mt-2 list-disc pl-6 text-sm">
          <li><b>Code</b> (site, tools, DFIR Lab app): MIT License.</li>
          <li><b>Docs &amp; content</b> (lessons, books, guides, slides): Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0).</li>
          <li><b>Upstream:</b> DFIR Academy — MIT (code) + CC BY-SA 4.0 (docs &amp; media), © 2026 Sean Wong.</li>
          <li>Runtime dependencies: React, React Router, marked, mermaid, Vite, TypeScript, Tailwind CSS — MIT/BSD per <i>THIRD_PARTY_NOTICES.md</i> in the repository.</li>
          <li>DFIR Lab evidence fixtures are synthetic. Any resemblance to real systems is didactic, not evidentiary.</li>
        </ul>
        <p className="rd-muted mt-3 text-sm">
          <Badge tone="accent">FOSS</Badge> Fonts are loaded from Google Fonts (OFL-licensed Bricolage Grotesque); the site works without them.
        </p>
      </Card>

      <Card>
        <h2 className="text-xl font-bold">Please note</h2>
        <p className="mt-2 text-sm">
          This is educational material, not legal, audit or professional advice. Tool thresholds and costs are invented for practice.
          Regulatory summaries (MAS, DORA, FCA/PRA, GDPR) are orientation, not the text of the law — check obligations against the
          current official text and your counsel.
        </p>
      </Card>
    </div>
  );
}
