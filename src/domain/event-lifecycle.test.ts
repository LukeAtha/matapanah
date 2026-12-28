import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getEventLifecycle } from './event-lifecycle.ts';

const baseEvent = {
  publicationStatus: 'published' as const,
  executionStatus: 'upcoming' as const,
  startAt: '2026-03-14T08:00:00+07:00',
  endAt: '2026-03-14T17:00:00+07:00',
};

test('upcoming before event start', () => {
  const now = new Date('2026-03-14T07:59:59+07:00');
  assert.equal(getEventLifecycle(baseEvent, now), 'upcoming');
});

test('ongoing at start and within event dates', () => {
  assert.equal(
    getEventLifecycle(baseEvent, new Date('2026-03-14T08:00:00+07:00')),
    'ongoing',
  );
  assert.equal(
    getEventLifecycle(baseEvent, new Date('2026-03-14T12:00:00+07:00')),
    'ongoing',
  );
});

test('completed at end and after event dates', () => {
  assert.equal(
    getEventLifecycle(baseEvent, new Date('2026-03-14T17:00:00+07:00')),
    'completed',
  );
  assert.equal(
    getEventLifecycle(baseEvent, new Date('2026-12-28T00:00:00+07:00')),
    'completed',
  );
});

test('cancelled publication status wins over dates', () => {
  const cancelled = { ...baseEvent, publicationStatus: 'cancelled' as const };
  assert.equal(
    getEventLifecycle(cancelled, new Date('2026-01-01T00:00:00+07:00')),
    'cancelled',
  );
  assert.equal(
    getEventLifecycle(cancelled, new Date('2026-12-28T00:00:00+07:00')),
    'cancelled',
  );
});

test('completed or finished execution status is normalized to completed', () => {
  const future = new Date('2026-01-01T00:00:00+07:00');
  assert.equal(
    getEventLifecycle(
      { ...baseEvent, executionStatus: 'completed' as const },
      future,
    ),
    'completed',
  );
  assert.equal(
    getEventLifecycle(
      { ...baseEvent, executionStatus: 'finished' as const },
      future,
    ),
    'completed',
  );
});
