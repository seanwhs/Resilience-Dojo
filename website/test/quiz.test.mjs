import test from 'node:test';
import assert from 'node:assert';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const banks = ['quiz-resilience.json', 'quiz-dfir.json'].map((f) =>
  JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', f), 'utf8')),
);

test('every quiz item carries id, track, topic, options, answer and rationale', () => {
  const ids = new Set();
  for (const bank of banks) {
    assert.ok(bank.items.length > 0);
    for (const q of bank.items) {
      assert.ok(q.id, 'missing id');
      assert.ok(!ids.has(q.id), `duplicate id ${q.id}`);
      ids.add(q.id);
      assert.ok(['resilience', 'dfir'].includes(q.track), `bad track on ${q.id}`);
      assert.ok(q.topic && q.topic.length > 0, `no topic on ${q.id}`);
      assert.ok(Array.isArray(q.options) && q.options.length >= 2 && q.options.length <= 4, `bad options on ${q.id}`);
      assert.ok(Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex < q.options.length, `bad answerIndex on ${q.id}`);
      assert.ok(typeof q.rationale === 'string' && q.rationale.trim().length > 5, `weak rationale on ${q.id}`);
    }
  }
});

test('merged bank has at least 200 questions across both schools', () => {
  const total = banks.reduce((a, b) => a + b.items.length, 0);
  assert.ok(total >= 360, `only ${total} questions — v3.0 gate is 360`);
});

test('no question reveals the answer in its options position order', () => {
  // Guard against the classic authoring bug of answerIndex always 0/1.
  const counts = [0, 0, 0, 0];
  for (const bank of banks) for (const q of bank.items) counts[q.answerIndex]++;
  assert.ok(counts[0] < bank_total(banks) * 0.7, 'answer index 0 is over-used');
});

function bank_total(banks) {
  return banks.reduce((a, b) => a + b.items.length, 0);
}
