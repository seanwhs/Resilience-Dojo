/**
 * Build-time content pipeline.
 * Scans public/content/**, computes reading times, and emits:
 *   public/content/manifest.json    — per-track lesson metadata
 *   public/content/search-index.json — ⌘K search entries
 *   public/content/downloads.json   — download centre manifest with sizes
 * Run automatically as part of `npm run build`.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const contentDir = path.join(root, 'public', 'content');
const downloadsDir = path.join(root, 'public', 'downloads');

const readMd = (file) => fs.readFileSync(file, 'utf8');
const firstH1 = (md) => (md.match(/^#\s+(.+)$/m)?.[1] ?? '').trim();
const wordCount = (md) => md.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
const stripMd = (md) =>
  md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/```/g, ' ')
    .replace(/[#>*`|\-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const minutes = (words) => Math.max(2, Math.round(words / 200));

/** Scan one directory of lessons. */
function scan(dir, urlPrefix) {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .sort()
    .map((f) => {
      const md = readMd(path.join(dir, f));
      const slug = f.replace(/\.md$/, '');
      const words = wordCount(md);
      return {
        slug: urlPrefix ? `${urlPrefix}/${slug}` : slug,
        title: firstH1(md) || slug,
        words,
        minutes: minutes(words),
      };
    });
}

// ---- manifest ----
const resilience = scan(path.join(contentDir, 'resilience'), null);
const dfir = scan(path.join(contentDir, 'dfir'), null);
const tutorials = scan(path.join(contentDir, 'tutorials'), 'tutorials');
const guides = scan(path.join(contentDir, 'guides'), 'guides');
const resDeep = scan(path.join(contentDir, 'resilience-deep'), 'resilience-deep');
const dfirDeep = scan(path.join(contentDir, 'dfir-deep'), 'dfir-deep');

const manifest = {
  generatedAt: new Date().toISOString(),
  tracks: { resilience, dfir, tutorials, guides, resilienceDeep: resDeep, dfirDeep },
};
fs.writeFileSync(path.join(contentDir, 'manifest.json'), JSON.stringify(manifest, null, 1) + '\n');

// ---- search index (lessons + glossary + tools + quiz topics) ----
const quizRes = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'quiz-resilience.json'), 'utf8'));
const quizDfir = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'quiz-dfir.json'), 'utf8'));
const glossary = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'glossary.json'), 'utf8'));

const toolsDefs = [
  { id: 'timeline', title: 'Recovery timeline', blurb: 'RPO RTO WRT MTPD buffer recovery timeline slide', track: 'resilience', path: '/tools/timeline' },
  { id: 'bia-tool', title: 'Mini BIA', blurb: 'business impact analysis tier scoring RTO RPO dependencies', track: 'resilience', path: '/tools/bia-tool' },
  { id: 'cost', title: 'DR cost ladder', blurb: 'cost downtime pilot light warm standby active-active', track: 'resilience', path: '/tools/cost' },
  { id: 'backup', title: '3-2-1-1-0 backup audit', blurb: 'backup immutable offsite ransomware audit posture', track: 'resilience', path: '/tools/backup' },
  { id: 'severity', title: 'Incident severity triage', blurb: 'severity SEV triage first hour incident checklist', track: 'dfir', path: '/tools/severity' },
  { id: 'deadlines', title: 'Reporting deadline planner', blurb: 'notification deadline GDPR NIS2 DORA CRA SEC 8-K MAS PDPA Cybersecurity Act', track: 'both', path: '/tools/deadlines' },
  { id: 'tabletop', title: 'Tabletop simulator', blurb: 'tabletop drill crisis scenario injects ransomware region flood dns ddos generator mfa supply chain', track: 'both', path: '/tools/tabletop' },
  { id: 'readiness', title: 'Readiness check', blurb: 'readiness score gaps actions governance', track: 'resilience', path: '/tools/readiness' },
  { id: 'risk', title: 'Risk & ALE quantifier', blurb: 'risk ALE SLE ARO residual control ROI payback register quantification', track: 'resilience', path: '/tools/risk' },
  { id: 'dependencies', title: 'Dependency mapper', blurb: 'dependency concentration single point of failure supplier cycle depth blast radius', track: 'resilience', path: '/tools/dependencies' },
  { id: 'strategy', title: 'Recovery strategy selector', blurb: 'DR posture backup restore pilot light warm standby active-active budget capability', track: 'resilience', path: '/tools/strategy' },
  { id: 'ioc', title: 'IOC validator', blurb: 'indicator IOC hash domain IP CVE MITRE watchlist triage classification', track: 'dfir', path: '/tools/ioc' },
  { id: 'custody', title: 'Chain-of-custody builder', blurb: 'chain of custody evidence hash seal transfer acquisition audit', track: 'dfir', path: '/tools/custody' },
];

const search = [];
const addEntry = (type, track, slug, p, title, text) =>
  search.push({ type, track, slug, path: p, title, text: stripMd(text).slice(0, 400) });

for (const [track, list] of [['resilience', resilience], ['dfir', dfir]]) {
  for (const e of list) {
    const md = readMd(path.join(contentDir, track, `${e.slug}.md`));
    addEntry('lesson', track, e.slug, `/learn/${track}/${e.slug}`, e.title, md.slice(0, 4000));
  }
}
for (const e of [...tutorials, ...guides, ...resDeep, ...dfirDeep]) {
  const md = readMd(path.join(contentDir, `${e.slug}.md`));
  const track = e.slug.startsWith('dfir') || e.slug.startsWith('tutorials') || e.slug.startsWith('guides') ? 'dfir' : 'resilience';
  addEntry('lesson', track, e.slug, `/learn/${track}/${e.slug}`, e.title, md.slice(0, 4000));
}
// Crisis Command simulations as searchable entries.
try {
  const { SIMS } = await import(new URL('../src/data/sims.ts', import.meta.url));
  for (const s of SIMS) {
    addEntry('sim', s.track, s.id, '/sim', s.name, `${s.blurb} playable crisis simulation phases decisions after-action debrief`);
  }
} catch (e) {
  console.warn('  (sims not indexed:', e.message, ')');
}
for (const t of glossary.terms) addEntry('glossary', t.track, t.term, '/glossary', t.term, t.def);
addEntry('tool', 'both', 'advanced', '/advanced', 'Advanced katas', 'advanced expert correlated failure identity recovery impact tolerance integrity forensics incident command');
addEntry('tool', 'both', 'drill', '/drill', 'Daily drill', 'daily drill five questions streak daily practice deterministic');
addEntry('tool', 'both', 'field', '/field', 'Field manual', 'field manual crisis cards printable one-pager ransomware first hour breach clock failover holding statement exercise');
for (const t of toolsDefs) addEntry('tool', t.track, t.id, t.path, t.title, t.blurb);
// Field manual cards — indexed from their markdown so titles and bodies are searchable.
const fieldDir = path.join(contentDir, 'field');
if (fs.existsSync(fieldDir)) {
  for (const f of fs.readdirSync(fieldDir).filter((f) => f.endsWith('.md')).sort()) {
    const slug = f.replace(/\.md$/, '');
    const md = readMd(path.join(fieldDir, f));
    addEntry('field', 'both', slug, `/field/${slug}`, firstH1(md).replace(/^Field card — /, ''), md.slice(0, 3000));
  }
}
for (const q of [...quizRes.items, ...quizDfir.items]) addEntry('quiz', q.track, q.id, '/quiz', q.question.slice(0, 80), q.topic);

fs.writeFileSync(path.join(contentDir, 'search-index.json'), JSON.stringify(search) + '\n');

// ---- downloads manifest ----
const downloadDefs = [
  { file: 'handbook.docx', label: 'Resilience handbook (editable DOCX)', kind: 'resilience', format: 'DOCX' },
  { file: 'templates.docx', label: 'Resilience template pack (DOCX)', kind: 'resilience', format: 'DOCX' },
  { file: 'main-book.pdf', label: 'Main Book — Digital Forensics & Incident Response (PDF)', kind: 'book', format: 'PDF' },
  { file: 'main-book.docx', label: 'Main Book (editable DOCX)', kind: 'book', format: 'DOCX' },
  { file: 'companion-workbook.pdf', label: 'Companion Workbook — labs & answer keys (PDF)', kind: 'book', format: 'PDF' },
  { file: 'companion-workbook.docx', label: 'Companion Workbook (editable DOCX)', kind: 'book', format: 'DOCX' },
  { file: 'slide-deck.pdf', label: 'Training slide deck (PDF)', kind: 'training', format: 'PDF' },
  { file: 'slide-deck.pptx', label: 'Training slide deck with speaker notes (PPTX)', kind: 'training', format: 'PPTX' },
  { file: 'trainer-guide.pdf', label: 'Trainer guide (PDF)', kind: 'training', format: 'PDF' },
  { file: 'trainer-guide.docx', label: 'Trainer guide (editable DOCX)', kind: 'training', format: 'DOCX' },
  { file: 'student-guide.pdf', label: 'Student guide (PDF)', kind: 'training', format: 'PDF' },
  { file: 'student-guide.docx', label: 'Student guide (editable DOCX)', kind: 'training', format: 'DOCX' },
];
const downloads = downloadDefs
  .filter((d) => fs.existsSync(path.join(downloadsDir, d.file)))
  .map((d) => ({ ...d, bytes: fs.statSync(path.join(downloadsDir, d.file)).size }));
fs.writeFileSync(path.join(contentDir, 'downloads.json'), JSON.stringify(downloads, null, 1) + '\n');

console.log(
  `library: ${resilience.length} resilience + ${dfir.length} dfir + ${tutorials.length} tutorials + ${guides.length} guides + ${resDeep.length} resilience deep-dives + ${dfirDeep.length} dfir deep-dives; ` +
    `search index ${search.length} entries; downloads ${downloads.length} files.`,
);
