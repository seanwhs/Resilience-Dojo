import test from 'node:test';
import assert from 'node:assert/strict';
import { clocks, addMonth, addBusinessDays } from '../src/tools/deadlines.ts';

const at = (s) => new Date(s);
test('DORA initial notice is capped at 24h from awareness', () => {
  const [first] = clocks(['dora'], at('2026-03-02T00:00'), at('2026-03-02T23:00'));
  assert.equal(+first.due, +at('2026-03-03T00:00'));
});
test('business days skip the weekend; months clamp', () => {
  assert.equal(addBusinessDays(at('2026-01-01T12:00'), 4).getDate(), 7);
  assert.equal(addMonth(at('2026-01-31T12:00')).getDate(), 28);
});
test('clocks are sorted soonest first', () => {
  const list = clocks(['gdpr', 'mas', 'cii'], at('2026-03-02T09:00'), at('2026-03-02T09:00'));
  assert.equal(list[0].regime, 'MAS');
  assert.ok(list.every((c, i) => i === 0 || c.due >= list[i - 1].due));
});
