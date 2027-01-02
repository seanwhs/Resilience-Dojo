import test from 'node:test';
import assert from 'node:assert';
import { dailySet, dayKey, seedFrom, streakFrom, lastNDays } from '../src/lib/drill.ts';

const mkQ = (id, track) => ({ id, track, topic: 't', question: `q ${id}`, options: ['a', 'b'], answerIndex: 0, rationale: 'r' });
const POOL = [];
for (let i = 1; i <= 60; i++) POOL.push(mkQ(`rz-${String(i).padStart(2, '0')}`, 'resilience'));
for (let i = 1; i <= 60; i++) POOL.push(mkQ(`q-x-${String(i).padStart(2, '0')}`, 'dfir'));

test('dayKey is local YYYY-MM-DD with zero padding', () => {
  assert.equal(dayKey(new Date(2027, 0, 2)), '2027-01-02');
  assert.equal(dayKey(new Date(2026, 11, 31)), '2026-12-31');
});

test('seedFrom is deterministic', () => {
  assert.equal(seedFrom('2027-01-02'), seedFrom('2027-01-02'));
  assert.notEqual(seedFrom('2027-01-02'), seedFrom('2027-01-03'));
});

test('dailySet: same date, same set — everywhere, forever', () => {
  const a = dailySet('2027-01-02', POOL, 5);
  const b = dailySet('2027-01-02', POOL, 5);
  assert.deepEqual(a.map((q) => q.id), b.map((q) => q.id));
  assert.equal(a.length, 5);
});

test('dailySet: different dates draw different sets (over a month of days)', () => {
  const ids = new Set();
  for (let d = 1; d <= 30; d++) {
    for (const q of dailySet(`2027-01-${String(d).padStart(2, '0')}`, POOL, 5)) ids.add(q.id);
  }
  assert.ok(ids.size >= 60, `a month of drills should cover 60+ questions, covered ${ids.size}`);
});

test('dailySet: both schools get airtime', () => {
  for (let d = 1; d <= 10; d++) {
    const set = dailySet(`2027-02-${String(d).padStart(2, '0')}`, POOL, 5);
    const tracks = new Set(set.map((q) => q.track));
    assert.equal(tracks.size, 2, `day ${d}: both tracks expected, got ${[...tracks].join(',')}`);
  }
});

test('dailySet avoids recently answered questions when the pool allows', () => {
  const now = new Date().toISOString();
  const answered = { 'rz-01': { correct: true, at: now } };
  for (let d = 1; d <= 12; d++) {
    const set = dailySet(`2027-03-${String(d).padStart(2, '0')}`, POOL, 5, answered);
    assert.ok(!set.some((q) => q.id === 'rz-01'), `day ${d}: rz-01 answered today should be avoided`);
  }
});

test('streakFrom: consecutive days count, gaps break, best is remembered', () => {
  const done = {
    '2027-01-01': { score: 4, total: 5 },
    '2027-01-02': { score: 5, total: 5 },
    '2027-01-03': { score: 3, total: 5 },
    '2027-01-06': { score: 5, total: 5 },
  };
  const s = streakFrom(done, '2027-01-06');
  assert.equal(s.count, 1, 'today done: only today counts toward the run');
  assert.equal(s.best, 3, 'the 3-day run is the best');
  // Grace: a drill done yesterday keeps the streak alive until today's expires.
  const s2 = streakFrom(done, '2027-01-07');
  assert.equal(s2.count, 1, 'yesterday done, today pending: streak shows 1');
  assert.equal(s2.best, 3, 'best survives');
  const s3 = streakFrom(done, '2027-01-08');
  assert.equal(s3.count, 0, 'both today and yesterday expired: reset to zero');
  assert.equal(s3.best, 3, 'best survives the reset');
});

test('streakFrom: today-not-done keeps yesterday alive', () => {
  const done = {
    '2027-01-05': { score: 5, total: 5 },
    '2027-01-06': { score: 5, total: 5 },
  };
  const s = streakFrom(done, '2027-01-07');
  assert.equal(s.count, 2, 'yesterday anchors the streak until today expires');
});

test('streakFrom: empty map, malformed keys tolerated', () => {
  assert.deepEqual(streakFrom({}, '2027-01-07'), { count: 0, best: 0, last: null });
  assert.equal(streakFrom({ junk: 'x', '2027-01-07': { score: 1, total: 5 } }, '2027-01-07').count, 1);
});

test('lastNDays: trailing window, oldest first, today last', () => {
  const done = { '2027-01-06': { score: 5, total: 5 } };
  const cells = lastNDays(done, 3, new Date(2027, 0, 7));
  assert.deepEqual(cells.map((c) => c.key), ['2027-01-05', '2027-01-06', '2027-01-07']);
  assert.equal(cells[0].done, null);
  assert.equal(cells[1].done.total, 5);
  assert.equal(cells[2].done, null);
});
