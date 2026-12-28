import type { TicketTier } from './types';
import { ticketAvailability } from './availability.ts';

export interface CheckoutValidation {
  ok: boolean;
  errorKey?: string;
  tier?: TicketTier;
  quantity?: number;
  totalIDR?: number;
}

export function validateTicketCheckout(
  tier: TicketTier | undefined,
  quantity: number,
  eventCancelled: boolean,
  now: Date,
): CheckoutValidation {
  if (!tier) {
    return { ok: false, errorKey: 'general' };
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    return { ok: false, errorKey: 'invalidQty' };
  }

  const availability = ticketAvailability(tier, eventCancelled, now);
  if (availability === 'cancelled') {
    return { ok: false, errorKey: 'cancelled' };
  }
  if (availability === 'closed') {
    return { ok: false, errorKey: 'closed' };
  }
  if (availability !== 'open') {
    return { ok: false, errorKey: 'soldOut' };
  }

  const remaining = tier.capacity - tier.sold;
  if (quantity > remaining) {
    return { ok: false, errorKey: 'insufficient' };
  }

  return {
    ok: true,
    tier,
    quantity,
    totalIDR: tier.priceIDR * quantity,
  };
}