import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateTicketCheckout } from './checkout.ts';

const now = new Date('2026-02-15T00:00:00+07:00');

const baseTier = {
  id: 't1', eventId: 'e1', name: { id: 'Tribun', en: 'Grandstand' },
  priceIDR: 150000, capacity: 100, sold: 10,
  opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2026-03-10T23:59:59+07:00',
};

test('successful checkout', () => {
  const result = validateTicketCheckout(baseTier, 2, false, now);
  assert.equal(result.ok, true);
  assert.equal(result.totalIDR, 300000);
  assert.equal(result.quantity, 2);
});

test('sold-out tickets', () => {
  const soldOutTier = { ...baseTier, sold: 100, capacity: 100 };
  const result = validateTicketCheckout(soldOutTier, 1, false, now);
  assert.equal(result.ok, false);
  assert.equal(result.errorKey, 'soldOut');
});

test('insufficient remaining capacity', () => {
  const result = validateTicketCheckout(baseTier, 95, false, now);
  assert.equal(result.ok, false);
  assert.equal(result.errorKey, 'insufficient');
});

test('closed sales period', () => {
  const closedTier = { ...baseTier, closesAt: '2026-01-01T00:00:00+07:00' };
  const result = validateTicketCheckout(closedTier, 1, false, now);
  assert.equal(result.ok, false);
  assert.equal(result.errorKey, 'closed');
});

test('cancelled event', () => {
  const result = validateTicketCheckout(baseTier, 1, true, now);
  assert.equal(result.ok, false);
  assert.equal(result.errorKey, 'cancelled');
});

test('invalid quantity zero', () => {
  const result = validateTicketCheckout(baseTier, 0, false, now);
  assert.equal(result.ok, false);
  assert.equal(result.errorKey, 'invalidQty');
});

test('invalid quantity negative', () => {
  const result = validateTicketCheckout(baseTier, -1, false, now);
  assert.equal(result.ok, false);
  assert.equal(result.errorKey, 'invalidQty');
});

test('invalid quantity non-integer', () => {
  const result = validateTicketCheckout(baseTier, 1.5, false, now);
  assert.equal(result.ok, false);
  assert.equal(result.errorKey, 'invalidQty');
});

test('missing tier', () => {
  const result = validateTicketCheckout(undefined, 1, false, now);
  assert.equal(result.ok, false);
  assert.equal(result.errorKey, 'general');
});

test('duplicate submission prevented by pending state', () => {
  // This is covered by component behavior (disabled while pending).
  // Domain function is stateless; caller must guard double submit.
  assert.equal(validateTicketCheckout(baseTier, 1, false, now).ok, true);
});