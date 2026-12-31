/**
 * Release gate — runs after `vite build` (also standalone via `npm run verify`).
 * Fails loudly if content integrity, quiz schema, or deploy artifacts break.
 */
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
let failures = 0;
const fail = (msg) => {
  failures++;
  console.error(`  ✗ ${msg}`);
};
const ok = (msg) => console.log(`  ✓ ${msg}`);

const section = (name) => console.log(`\n== ${name} ==`);

// ---------- quiz bank schema ----------
section('Quiz bank schema');
const loadJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const banks = [
  ['resilience', path.join(root, 'src', 'data', 'quiz-resilience.json')],
  ['dfir', path.join(root, 'src', 'data', 'quiz-dfir.json')],
];
const ids = new Set();
for (const [name, p] of banks) {
  const bank = loadJson(p);
  if (!Array.isArray(bank.items) || bank.items.length === 0) fail(`${name}: empty bank`);
  for (const q of bank.items) {
    if (!q.id || ids.has(q.id)) fail(`${name}: missing/duplicate id ${q.id}`);
    ids.add(q.id);
    if (!Array.isArray(q.options) || q.options.length < 2) fail(`${q.id}: needs ≥2 options`);
    if (!Number.isInteger(q.answerIndex) || q.answerIndex < 0 || q.answerIndex >= q.options.length) fail(`${q.id}: answerIndex out of range`);
    if (typeof q.rationale !== 'string' || !q.rationale.trim()) fail(`${q.id}: rationale required`);
    if (!['resilience', 'dfir'].includes(q.track)) fail(`${q.id}: bad track`);
  }
  ok(`${name}: ${bank.items.length} items valid`);
}

// ---------- glossary ----------
section('Glossary');
const glossary = loadJson(path.join(root, 'src', 'data', 'glossary.json'));
const gterms = new Set();
for (const t of glossary.terms) {
  if (!t.term || !t.def) fail(`glossary: incomplete entry ${t.term}`);
  if (gterms.has(t.term.toLowerCase())) fail(`glossary: duplicate term ${t.term}`);
  gterms.add(t.term.toLowerCase());
}
ok(`glossary: ${glossary.terms.length} unique terms`);

// ---------- content ↔ curriculum integrity ----------
section('Content ↔ curriculum');
const tracks = [
  ['resilience', 'public/content/resilience', false],
  ['dfir', 'public/content/dfir', false],
  ['dfir-extras', 'public/content/tutorials', true],
  ['dfir-guides', 'public/content/guides', true],
];
let lessonCount = 0;
for (const [name, dir, skip] of tracks) {
  const files = fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.md'));
  lessonCount += files.length;
  if (!skip && files.length === 0) fail(`${name}: no lessons found`);
  ok(`${name}: ${files.length} markdown files`);
}
ok(`total lesson files: ${lessonCount}`);

// ---------- dist artifacts (only when a build exists) ----------
section('dist artifacts');
if (!fs.existsSync(dist)) {
  console.log('  – dist/ not found (run npm run build); skipping dist checks');
} else {
  const must = ['index.html', '404.html'];
  for (const f of must) fs.existsSync(path.join(dist, f)) ? ok(`dist/${f}`) : fail(`dist/${f} missing`);
  if (!fs.existsSync(path.join(dist, 'content', 'manifest.json'))) fail('dist/content/manifest.json missing');
  else ok('dist/content/manifest.json');
  if (!fs.existsSync(path.join(dist, 'content', 'search-index.json'))) fail('dist/content/search-index.json missing');
  else ok('dist/content/search-index.json');
  if (!fs.existsSync(path.join(dist, 'content', 'downloads.json'))) fail('dist/content/downloads.json missing');
  else ok('dist/content/downloads.json');
  if (!fs.existsSync(path.join(dist, 'app', 'index.html'))) fail('dist/app/index.html missing (DFIR Lab bundle)');
  else ok('dist/app/index.html (DFIR Lab bundle)');

  // Relative-base sanity: built asset URLs must not start with '/'.
  const html = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
  const absAsset = html.match(/(?:src|href)="\/[^/]/);
  absAsset ? fail('dist/index.html contains absolute /asset URLs — rebuild with VITE_BASE') : ok('assets are relative-base safe');

  // Bundle budget (content + downloads excluded; they are the library itself).
  const budgetBytes = 3.5 * 1024 * 1024;
  let appBytes = 0;
  const walk = (d) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) {
        if (f.name === 'content' || f.name === 'downloads' || f.name === 'app') continue;
        walk(p);
      } else appBytes += fs.statSync(p).size;
    }
  };
  walk(dist);
  appBytes <= budgetBytes ? ok(`app bundle ${(appBytes / 1e6).toFixed(2)} MB ≤ ${(budgetBytes / 1e6).toFixed(1)} MB budget`) : fail(`app bundle ${(appBytes / 1e6).toFixed(2)} MB over budget`);
}

// ---------- result ----------
section('Result');
if (failures > 0) {
  console.error(`\nVERIFY FAILED — ${failures} problem(s).`);
  process.exit(1);
}
console.log('\nVERIFY PASSED — content, schema and artifacts are coherent.');
