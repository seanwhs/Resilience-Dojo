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
          <li>Take the <Link className="text-indigo-300 underline" to="/tools/readiness">readiness check</Link> and pick three actions.</li>
          <li>When you are ready for the incident side, enter the <Link className="text-indigo-300 underline" to="/school/dfir">DFIR school</Link> and open the <Link className="text-indigo-300 underline" to="/lab">Lab</Link>.</li>
        </ol>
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
