// Run: node src/components/calculator/evaluate.test.ts
import assert from 'node:assert/strict';
import { evaluate } from './evaluate.ts';

assert.equal(evaluate('1+2*3'), 7);
assert.equal(evaluate('(1+2)×3'), 9);
assert.equal(evaluate('10÷4'), 2.5);
assert.equal(evaluate('8−3−2'), 3);
assert.equal(evaluate('-2^2'), -4);
assert.equal(evaluate('2^3^2'), 512);
assert.equal(evaluate('2^-1'), 0.5);
assert.equal(evaluate('--3'), 3);
assert.equal(evaluate('.5 + 1.5'), 2);
assert.equal(evaluate('1e3'), 1000);
for (const bad of ['', '1+', '(1', '1)', '1/0', 'abc', '1..2'])
  assert.throws(() => evaluate(bad), bad);
console.log('ok');
