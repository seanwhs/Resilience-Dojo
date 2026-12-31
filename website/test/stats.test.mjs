import test from 'node:test';
import assert from 'node:assert';
import { topicStats } from '../src/lib/stats.ts';

const QUESTIONS = [
  { id: 'a', topic: 'Foundations' },
  { id: 'b', topic: 'Foundations' },
  { id: 'c', topic: 'Recovery' },
];

test('topicStats aggregates only answered questions', () => {
  const quiz = {
    a: { choice: 0, correct: true, at: '' },
    b: { choice: 1, correct: false, at: '' },
  };
  const s = topicStats(quiz, QUESTIONS);
  assert.equal(s.Foundations.answered, 2);
  assert.equal(s.Foundations.correct, 1);
  assert.equal(s.Recovery, undefined);
});

test('topicStats handles an empty record', () => {
  assert.deepEqual(topicStats({}, QUESTIONS), {});
});
