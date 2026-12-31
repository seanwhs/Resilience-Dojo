import test from 'node:test';
import assert from 'node:assert';
import { BELTS, beltFor, isSensei, XP } from '../src/data/belts.ts';

test('belt ladder is ordered and starts at zero', () => {
  assert.equal(BELTS[0].min, 0);
  for (let i = 1; i < BELTS.length; i++) assert.ok(BELTS[i].min > BELTS[i - 1].min, `belt ${BELTS[i].name} must exceed previous`);
});

test('beltFor pins thresholds', () => {
  assert.equal(beltFor(0).belt.name, 'White');
  assert.equal(beltFor(149).belt.name, 'White');
  assert.equal(beltFor(150).belt.name, 'Yellow');
  assert.equal(beltFor(400).belt.name, 'Orange');
  assert.equal(beltFor(800).belt.name, 'Green');
  assert.equal(beltFor(1300).belt.name, 'Blue');
  assert.equal(beltFor(1900).belt.name, 'Brown');
  assert.equal(beltFor(2600).belt.name, 'Black');
});

test('progress moves smoothly to the next belt', () => {
  const atZero = beltFor(75);
  assert.equal(atZero.next.name, 'Yellow');
  assert.ok(atZero.progress > 0 && atZero.progress < 1);
  const top = beltFor(5000);
  assert.equal(top.next, null);
  assert.equal(top.progress, 1);
});

test('sensei threshold is reachable', () => {
  assert.ok(!isSensei(0));
  assert.ok(isSensei(XP.lesson * 100 + XP.quizCorrect * 60 + XP.drill * 10));
});
