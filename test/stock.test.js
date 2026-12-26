const test = require('node:test');
const assert = require('node:assert');
const { calculateRemaining } = require('../src/stock');

test('valid case: returns quantity minus sold', () => {
  assert.strictEqual(calculateRemaining(100, 30), 70);
});

test('invalid case: throws when sold exceeds quantity', () => {
  assert.throws(() => calculateRemaining(10, 20), /sold cannot exceed quantity/);
});
