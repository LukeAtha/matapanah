import type { Event } from './types';

export const EVENT_LIFECYCLES = [
  'upcoming',
  'ongoing',
  'completed',
  'cancelled',
] as const;

export type EventLifecycle = (typeof EVENT_LIFECYCLES)[number];

export function getEventLifecycle(
  event: Pick<
    Event,
    'publicationStatus' | 'executionStatus' | 'startAt' | 'endAt'
  >,
  now: Date = new Date(),
): EventLifecycle {
  if (event.publicationStatus === 'cancelled') return 'cancelled';
  if (
    event.publicationStatus === 'completed' ||
    event.executionStatus === 'completed' ||
    event.executionStatus === 'finished'
  ) {
    return 'completed';
  }

  const start = new Date(event.startAt).getTime();
  const end = new Date(event.endAt).getTime();
  const time = now.getTime();

  if (time >= end) return 'completed';
  if (time >= start) return 'ongoing';
  return 'upcoming';
}
