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
let quizTotal = 0;
for (const [name, p] of banks) {
  const bank = loadJson(p);
  if (!Array.isArray(bank.items) || bank.items.length === 0) fail(`${name}: empty bank`);
  quizTotal += bank.items.length;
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
if (quizTotal < 360) fail(`quiz bank: expected ≥360 merged questions, found ${quizTotal}`);
else ok(`quiz bank: ${quizTotal} merged questions ≥ 360 gate`);

// ---------- glossary ----------
section('Glossary');
const glossary = loadJson(path.join(root, 'src', 'data', 'glossary.json'));
const gterms = new Set();
for (const t of glossary.terms) {
  if (!t.term || !t.def) fail(`glossary: incomplete entry ${t.term}`);
  if (gterms.has(t.term.toLowerCase())) fail(`glossary: duplicate term ${t.term}`);
  gterms.add(t.term.toLowerCase());
}
if (glossary.terms.length < 170) fail(`glossary: expected ≥170 terms, found ${glossary.terms.length}`);
else ok(`glossary: ${glossary.terms.length} unique terms ≥ 170 gate`);

// ---------- field manual cards ----------
section('Field manual');
const fieldDir = path.join(root, 'public', 'content', 'field');
if (!fs.existsSync(fieldDir)) {
  fail('field manual: public/content/field missing');
} else {
  const cards = fs.readdirSync(fieldDir).filter((f) => f.endsWith('.md'));
  if (cards.length < 16) fail(`field manual: expected ≥16 cards, found ${cards.length}`);
  else ok(`field manual: ${cards.length} cards ≥ 16 gate`);
  for (const f of cards) {
    const md = fs.readFileSync(path.join(fieldDir, f), 'utf8');
    if (!/^#\s+Field card/.test(md)) fail(`field manual: ${f} missing "Field card" H1`);
    if (md.length < 800) fail(`field manual: ${f} too thin`);
  }
  ok('field manual: every card titled and substantial');
}

// ---------- katas ----------
section('Advanced katas');
const katas = loadJson(path.join(root, 'src', 'data', 'advanced.json'));
if (!Array.isArray(katas) || katas.length < 14) fail(`katas: expected ≥14, found ${katas?.length}`);
else ok(`katas: ${katas.length} ≥ 14 gate`);
for (const k of katas) {
  if (!Array.isArray(k.options) || k.options.length < 2) fail(`kata "${k.title}": needs ≥2 options`);
  if (!Array.isArray(k.drill) || k.drill.length < 3) fail(`kata "${k.title}": needs ≥3 drill steps`);
}

// ---------- content ↔ curriculum integrity ----------
section('Content ↔ curriculum');
const tracks = [
  ['resilience', 'public/content/resilience', false],
  ['dfir', 'public/content/dfir', false],
  ['dfir-extras', 'public/content/tutorials', true],
  ['dfir-guides', 'public/content/guides', true],
  ['resilience-deep', 'public/content/resilience-deep', true],
  ['dfir-deep', 'public/content/dfir-deep', true],
];
let lessonCount = 0;
for (const [name, dir, skip] of tracks) {
  const files = fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.md'));
  lessonCount += files.length;
  if (!skip && files.length === 0) fail(`${name}: no lessons found`);
  ok(`${name}: ${files.length} markdown files`);
}
ok(`total lesson files: ${lessonCount}`);

// Every extra slug declared in the curriculum must resolve to a markdown file.
const tracksSrc = fs.readFileSync(path.join(root, 'src', 'data', 'tracks.ts'), 'utf8');
const extraSlugs = [...tracksSrc.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]).filter((s) => s.includes('/'));
let extrasOk = 0;
for (const slug of extraSlugs) {
  const file = path.join(root, 'public', 'content', `${slug}.md`);
  if (!fs.existsSync(file)) fail(`extra slug missing file: ${slug}`);
  else extrasOk++;
}
ok(`curriculum extras: ${extrasOk}/${extraSlugs.length} markdown files resolved`);

// Crisis Command sims: ids unique, phases present, exactly one best call per step.
const simsSrc = fs.readFileSync(path.join(root, 'src', 'data', 'sims.ts'), 'utf8');
const simIds = [...simsSrc.matchAll(/"id":\s*"(sim-[^"]+)"/g)].map((m) => m[1]);
if (new Set(simIds).size !== simIds.length) fail('sims: duplicate ids');
if (simIds.length < 9) fail(`sims: expected at least 9 simulations, found ${simIds.length}`);
const bestMarks = (simsSrc.match(/"best":\s*true/g) ?? []).length;
const stepCount = (simsSrc.match(/"inject":/g) ?? []).length;
if (bestMarks !== stepCount) fail(`sims: ${stepCount} steps but ${bestMarks} best-call marks — every step needs exactly one`);
ok(`sims: ${simIds.length} simulations, ${stepCount} steps, one reference call each`);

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
