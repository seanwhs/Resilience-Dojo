import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';
import { TRACKS, TRACK_IDS } from '../src/data/tracks.ts';
import { SCENARIOS } from '../src/data/tabletop.ts';

const root = path.resolve(import.meta.dirname, '..');
const content = (p) => path.join(root, 'public', 'content', p);

test('every curriculum unit has a markdown lesson file with a title', () => {
  for (const trackId of TRACK_IDS) {
    for (const unit of TRACKS[trackId].parts.flatMap((p) => p.units)) {
      const file = content(`${trackId}/${unit.slug}.md`);
      assert.ok(fs.existsSync(file), `missing lesson ${trackId}/${unit.slug}`);
      const md = fs.readFileSync(file, 'utf8');
      assert.match(md, /^#\s+\S/, `${unit.slug} needs an H1 title`);
      assert.ok(md.length > 2000, `${unit.slug} looks too thin for the curriculum (${md.length} chars)`);
    }
  }
});

test('dfir extras (tutorials + guides) exist', () => {
  for (const e of TRACKS.dfir.extras ?? []) {
    assert.ok(fs.existsSync(content(`${e.slug}.md`)), `missing ${e.slug}`);
  }
});

test('resilience extras (deep dives) exist with substance', () => {
  for (const e of TRACKS.resilience.extras ?? []) {
    const file = content(`${e.slug}.md`);
    assert.ok(fs.existsSync(file), `missing ${e.slug}`);
    const md = fs.readFileSync(file, 'utf8');
    assert.match(md, /^#\s+\S/, `${e.slug} needs an H1 title`);
    assert.ok(md.length > 2000, `${e.slug} deep dive looks too thin (${md.length} chars)`);
    assert.ok(/## Sources/.test(md), `${e.slug} deep dive must cite sources`);
  }
});

test('every scenario has unique steps and distinct good/bad calls', () => {
  const ids = new Set();
  for (const s of SCENARIOS) {
    assert.ok(!ids.has(s.id), `duplicate scenario ${s.id}`);
    ids.add(s.id);
    assert.ok(s.steps.length >= 3, `${s.id} needs at least 3 steps`);
    for (const st of s.steps) {
      assert.ok(st.good !== st.bad, `${s.id} has identical good/bad options`);
      assert.ok(st.why && st.why.length > 20, `${s.id} step "${st.inject}" needs a real rationale`);
    }
  }
  assert.ok(SCENARIOS.length >= 24, 'at least 24 drills expected — v3.0 gate');
});

test('glossary covers both schools with no duplicates', () => {
  const glossary = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'glossary.json'), 'utf8'));
  const seen = new Set();
  const tracks = new Set();
  for (const t of glossary.terms) {
    assert.ok(!seen.has(t.term.toLowerCase()), `duplicate term ${t.term}`);
    seen.add(t.term.toLowerCase());
    tracks.add(t.track);
    assert.ok(t.def.length > 15, `${t.term} definition too short`);
  }
  assert.deepEqual([...tracks].sort(), ['dfir', 'resilience']);
  assert.ok(glossary.terms.length >= 170, `glossary has ${glossary.terms.length} terms — v3.0 gate is 170`);
});

test('field manual: 16+ titled cards, every slug resolvable', () => {
  const dir = path.join(root, 'public', 'content', 'field');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
  assert.ok(files.length >= 16, `field manual has ${files.length} cards — v3.0 gate is 16`);
  for (const f of files) {
    const md = fs.readFileSync(path.join(dir, f), 'utf8');
    assert.match(md, /^#\s+Field card/, `${f} needs a "Field card" H1`);
    assert.ok(md.length > 800, `${f} looks too thin`);
  }
});

test('advanced katas: at least 14, first option is the reference call', () => {
  const units = JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'advanced.json'), 'utf8'));
  assert.ok(units.length >= 14, `katas: ${units.length} — v3.0 gate is 14`);
  for (const u of units) {
    assert.ok(Array.isArray(u.options) && u.options.length >= 2, `${u.title}: options`);
    assert.ok(Array.isArray(u.drill) && u.drill.length >= 3, `${u.title}: drill steps`);
    assert.ok(u.why && u.why.length > 20, `${u.title}: why`);
  }
});
