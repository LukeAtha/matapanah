import type { Availability } from './types';

export function ticketAvailability(
  tier: { capacity: number; sold: number; opensAt: string; closesAt: string },
  eventCancelled: boolean,
  now: Date,
): Availability {
  if (eventCancelled) return 'cancelled';
  if (tier.capacity <= 0) return 'not_offered';
  const open = new Date(tier.opensAt);
  const close = new Date(tier.closesAt);
  if (now < open) return 'not_open';
  if (now >= close) return 'closed';
  if (tier.sold >= tier.capacity) return 'full';
  return 'open';
}

export function entryAvailability(
  cls: { capacity: number; reserved: number; opensAt: string; closesAt: string },
  eventCancelled: boolean,
  now: Date,
): Availability {
  if (eventCancelled) return 'cancelled';
  if (cls.capacity <= 0) return 'not_offered';
  const open = new Date(cls.opensAt);
  const close = new Date(cls.closesAt);
  if (now < open) return 'not_open';
  if (now >= close) return 'closed';
  if (cls.reserved >= cls.capacity) return 'full';
  return 'open';
}