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
  assert.ok(SCENARIOS.length >= 14, 'at least 14 drills expected');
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
});
