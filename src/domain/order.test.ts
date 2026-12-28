import { test } from 'node:test';
import assert from 'node:assert/strict';
import { generateOrderNumber } from './order.ts';

test('generateOrderNumber is unique and prefixed', () => {
  const n1 = generateOrderNumber();
  const n2 = generateOrderNumber();
  assert.ok(n1.startsWith('ORD-'));
  assert.ok(n2.startsWith('ORD-'));
  assert.notEqual(n1, n2);
});
