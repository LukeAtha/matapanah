import type { Event, EventSession, Discipline, TicketTier, EntryClass } from '@/domain/types';

export const disciplines: Discipline[] = [
  { id: 'road-race', label: { id: 'Road Race', en: 'Road Race' } },
  { id: 'drag-bike', label: { id: 'Drag Bike', en: 'Drag Bike' } },
  { id: 'motocross', label: { id: 'Motocross', en: 'Motocross' } },
];

const mkSession = (id: string, label: { id: string; en: string }, start: string, end: string): EventSession => ({
  id, label, startAt: start, endAt: end,
});

export const events: Event[] = [
  {
    id: 'e1', slug: 'seri-pembuka-road-race-2026', title: { id: 'Seri Pembuka Road Race 2027', en: 'Road Race Opening Round 2027' },
    description: { id: 'Pembuka musim.', en: 'Season opener.' }, disciplineIds: ['road-race'],
    venue: 'Sentul International', city: 'Bogor', timezone: 'Asia/Jakarta',
    startAt: '2027-03-14T08:00:00+07:00', endAt: '2027-03-14T17:00:00+07:00',
    sessions: [mkSession('s1', { id: 'Latihan', en: 'Practice' }, '2027-03-14T08:00:00+07:00', '2027-03-14T10:00:00+07:00')],
    publicationStatus: 'published', executionStatus: 'upcoming',
    registrationOpensAt: '2026-02-01T00:00:00+07:00', registrationClosesAt: '2027-03-10T23:59:59+07:00',
  },
  {
    id: 'e2', slug: 'drag-bike-night-2026', title: { id: 'Drag Bike Night', en: 'Drag Bike Night' },
    description: { id: 'Balap malam.', en: 'Night race.' }, disciplineIds: ['drag-bike'],
    venue: 'Jl. Gatot Subroto', city: 'Jakarta', timezone: 'Asia/Jakarta',
    startAt: '2027-04-04T18:00:00+07:00', endAt: '2027-04-04T23:00:00+07:00',
    sessions: [], publicationStatus: 'published', executionStatus: 'upcoming',
  },
  {
    id: 'e3', slug: 'motocross-cup-final', title: { id: 'Motocross Cup Final', en: 'Motocross Cup Final' },
    description: { id: 'Final.', en: 'Final.' }, disciplineIds: ['motocross'],
    venue: 'Pangkalan', city: 'Bandung', timezone: 'Asia/Jakarta',
    startAt: '2025-11-20T09:00:00+07:00', endAt: '2025-11-20T16:00:00+07:00',
    sessions: [], publicationStatus: 'published', executionStatus: 'completed',
  },
  {
    id: 'e4', slug: 'drag-car-showcase', title: { id: 'Drag Car Showcase', en: 'Drag Car Showcase' },
    description: { id: 'Showcase.', en: 'Showcase.' }, disciplineIds: ['drag-bike'],
    venue: 'Ancol', city: 'Jakarta', timezone: 'Asia/Jakarta',
    startAt: '2026-05-01T10:00:00+07:00', endAt: '2026-05-01T15:00:00+07:00',
    sessions: [], publicationStatus: 'cancelled', executionStatus: 'upcoming',
  },
  {
    id: 'e5', slug: 'multi-discipline-festival', title: { id: 'Festival Multi Disiplin', en: 'Multi Discipline Festival' },
    description: { id: 'Festival.', en: 'Festival.' }, disciplineIds: ['road-race', 'motocross'],
    venue: 'Gelora', city: 'Surabaya', timezone: 'Asia/Jakarta',
    startAt: '2026-06-10T08:00:00+07:00', endAt: '2026-06-11T17:00:00+07:00',
    sessions: [], publicationStatus: 'published', executionStatus: 'upcoming',
  },
  {
    id: 'e6', slug: 'draft-event', title: { id: 'Draft Event', en: 'Draft Event' },
    description: { id: 'Draft.', en: 'Draft.' }, disciplineIds: ['road-race'],
    venue: 'X', city: 'Y', timezone: 'Asia/Jakarta',
    startAt: '2026-07-01T08:00:00+07:00', endAt: '2026-07-01T17:00:00+07:00',
    sessions: [], publicationStatus: 'draft', executionStatus: 'upcoming',
  },
];

export const ticketTiers: TicketTier[] = [
  { id: 't1', eventId: 'e1', name: { id: 'Tribun', en: 'Grandstand' }, priceIDR: 150000, capacity: 100, sold: 100, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2027-03-10T23:59:59+07:00' },
  { id: 't2', eventId: 'e1', name: { id: 'VIP', en: 'VIP' }, priceIDR: 500000, capacity: 20, sold: 5, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2027-03-10T23:59:59+07:00' },
  { id: 't3', eventId: 'e2', name: { id: 'Umum', en: 'General' }, priceIDR: 75000, capacity: 200, sold: 10, opensAt: '2026-03-01T00:00:00+07:00', closesAt: '2027-04-03T23:59:59+07:00' },
];

export const entryClasses: EntryClass[] = [
  { id: 'c1', eventId: 'e1', disciplineId: 'road-race', label: { id: 'Kelas 150cc', en: '150cc Class' }, feeIDR: 250000, capacity: 30, reserved: 5, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2027-03-10T23:59:59+07:00', mode: 'solo', fields: ['startNumber', 'vehicle'], requirements: { id: 'SIM C', en: 'License C' } },
  { id: 'c2', eventId: 'e1', disciplineId: 'road-race', label: { id: 'Kelas Tim', en: 'Team Class' }, feeIDR: 0, capacity: 10, reserved: 0, opensAt: '2026-02-01T00:00:00+07:00', closesAt: '2027-03-10T23:59:59+07:00', mode: 'team', fields: ['teamName', 'memberCount'], requirements: { id: 'Gratis', en: 'Free' } },
  { id: 'c3', eventId: 'e2', disciplineId: 'drag-bike', label: { id: 'Open 250cc', en: 'Open 250cc' }, feeIDR: 300000, capacity: 16, reserved: 16, opensAt: '2026-03-01T00:00:00+07:00', closesAt: '2027-04-03T23:59:59+07:00', mode: 'solo', fields: ['startNumber'], requirements: { id: '-', en: '-' } },
];

export const EVENT_IMAGES: Record<string, string> = {
  e1: '/images/rider-4.jpg',
  e2: '/images/rider-1.jpg',
  e3: '/images/rider-2.jpg',
  e4: '/images/rider-3.jpg',
  e5: '/images/hero-1.jpg',
};

export function getEventBySlug(slug: string) { return events.find((e) => e.slug === slug); }
export function getEventById(id: string) { return events.find((e) => e.id === id); }
export function getPublishedEvents() { return events.filter((e) => e.publicationStatus === 'published'); }
export function getPublicEvents() { return events.filter((e) => e.publicationStatus !== 'draft'); }
export function getTiersByEvent(eventId: string) { return ticketTiers.filter((t) => t.eventId === eventId); }
export function getTierById(id: string) { return ticketTiers.find((t) => t.id === id); }
export function getClassesByEvent(eventId: string) { return entryClasses.filter((c) => c.eventId === eventId); }
export function getClassById(id: string) { return entryClasses.find((c) => c.id === id); }