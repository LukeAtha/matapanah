import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ticketAvailability, entryAvailability } from './availability.ts';

const now = new Date('2026-02-15T00:00:00+07:00');

test('ticket open', () => {
  assert.equal(ticketAvailability({ capacity: 10, sold: 2, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2026-03-01T00:00:00+07:00' }, false, now), 'open');
});

test('ticket full', () => {
  assert.equal(ticketAvailability({ capacity: 10, sold: 10, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2026-03-01T00:00:00+07:00' }, false, now), 'full');
});

test('ticket not open', () => {
  assert.equal(ticketAvailability({ capacity: 10, sold: 0, opensAt: '2026-03-01T00:00:00+07:00', closesAt: '2026-04-01T00:00:00+07:00' }, false, now), 'not_open');
});

test('ticket closed boundary', () => {
  const t = new Date('2026-03-01T00:00:00+07:00');
  assert.equal(ticketAvailability({ capacity: 10, sold: 0, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2026-03-01T00:00:00+07:00' }, false, t), 'closed');
});

test('ticket cancelled', () => {
  assert.equal(ticketAvailability({ capacity: 10, sold: 0, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2026-03-01T00:00:00+07:00' }, true, now), 'cancelled');
});

test('entry free (reserved 0) open', () => {
  assert.equal(entryAvailability({ capacity: 5, reserved: 0, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2026-03-01T00:00:00+07:00' }, false, now), 'open');
});

test('entry full', () => {
  assert.equal(entryAvailability({ capacity: 5, reserved: 5, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2026-03-01T00:00:00+07:00' }, false, now), 'full');
});