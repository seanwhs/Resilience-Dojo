import test from 'node:test'
import assert from 'node:assert'
import { tier } from '../src/logic.ts'
test('tiers follow impact', () => { assert.equal(tier(200000, 0, 1, 1), 0); assert.equal(tier(0, 0, 1, 1), 4); assert.equal(tier(5000, 0, 1, 3), 1) })
