import test from 'node:test';
import assert from 'node:assert';
import { SIMS } from '../src/data/sims.ts';
import { flatSteps, bestIndex, simScore, simMisses } from '../src/lib/sim.ts';

test('every sim has 3 phases, >=6 steps, exactly one best call per step', () => {
  for (const sim of SIMS) {
    assert.equal(sim.phases.length, 3, `${sim.id}: 3 phases expected`);
    assert.ok(sim.debrief.length >= 3, `${sim.id}: debrief bullets needed`);
    const steps = flatSteps(sim);
    assert.ok(steps.length >= 6, `${sim.id}: too few steps (${steps.length})`);
    for (const step of steps) {
      assert.ok(step.choices.length >= 2, `${sim.id}: 2+ choices per step`);
      assert.equal(step.choices.filter((c) => c.best).length, 1, `${sim.id}: exactly one best call per step`);
      for (const c of step.choices) assert.ok(c.note && c.note.length > 20, `${sim.id}: every choice needs a teaching note`);
    }
  }
  assert.equal(new Set(SIMS.map((s) => s.id)).size, SIMS.length, 'unique sim ids');
  assert.ok(SIMS.length >= 9, 'at least 9 simulations — the Crisis Command v3.0 gate');
});

test('best calls are not always the first option', () => {
  const positions = SIMS.flatMap((s) => flatSteps(s).map((st) => bestIndex(st)));
  const atZero = positions.filter((p) => p === 0).length;
  assert.ok(atZero < positions.length * 0.7, 'best call position 0 is over-used');
  assert.ok(positions.some((p) => p === 1), 'some best calls sit at position 1');
});

test('flawless run grades S and keeps meters healthy', () => {
  const sim = SIMS[0];
  const steps = flatSteps(sim);
  const picks = steps.map((s) => bestIndex(s));
  const score = simScore(sim, picks);
  assert.equal(score.grade, 'S');
  assert.equal(score.bestPicks, steps.length);
  // The reference play is not free — good calls can still cost budget —
  // but flawless command keeps every meter at 90+.
  assert.ok(score.trust >= 90 && score.budget >= 90 && score.integrity >= 90, `meters: ${score.trust}/${score.budget}/${score.integrity}`);
  assert.ok(score.clock > 0, 'even perfect runs consume clock');
  assert.match(score.rating, /Flawless/);
});

test('all-worst picks degrade the grade and the meters', () => {
  const sim = SIMS[0];
  const steps = flatSteps(sim);
  const worst = steps.map((s) => {
    let worstIdx = 0;
    for (let i = 0; i < s.choices.length; i++) {
      const c = s.choices[i];
      const w = s.choices[worstIdx];
      if (c.effect.trust + c.effect.budget + c.effect.integrity - c.effect.clock < w.effect.trust + w.effect.budget + w.effect.integrity - w.effect.clock) worstIdx = i;
    }
    return worstIdx;
  });
  const score = simScore(sim, worst);
  assert.ok(['C', 'D'].includes(score.grade), `expected C/D, got ${score.grade}`);
  assert.ok(score.trust < 60 || score.integrity < 60, 'meters must take damage on worst calls');
  assert.equal(simMisses(sim, worst), steps.length);
});

test('simMisses maps picks to drill-style XP losses', () => {
  const sim = SIMS[1];
  const steps = flatSteps(sim);
  const perfect = steps.map((s) => bestIndex(s));
  assert.equal(simMisses(sim, perfect), 0);
  const oneOff = [...perfect];
  oneOff[0] = (oneOff[0] + 1) % steps[0].choices.length;
  assert.equal(simMisses(sim, oneOff), 1);
});
