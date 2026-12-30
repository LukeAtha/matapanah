export type LocalizedText = { id: string; en: string };

export type Discipline = { id: string; label: LocalizedText };

export type EventStatus = 'draft' | 'published' | 'cancelled' | 'completed';
export type ExecutionStatus = 'upcoming' | 'ongoing' | 'finished' | 'completed';

export type EventSession = { id: string; label: LocalizedText; startAt: string; endAt: string };

export type Event = {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  disciplineIds: string[];
  venue: string;
  city: string;
  timezone: string;
  startAt: string;
  endAt: string;
  sessions: EventSession[];
  publicationStatus: EventStatus;
  executionStatus: ExecutionStatus;
  registrationOpensAt?: string;
  registrationClosesAt?: string;
};

export type TicketTier = {
  id: string;
  eventId: string;
  name: LocalizedText;
  priceIDR: number;
  capacity: number;
  sold: number;
  opensAt: string;
  closesAt: string;
};

export type EntryMode = 'solo' | 'team';
export type EntryField = 'startNumber' | 'vehicle' | 'teamName' | 'memberCount';

export type EntryClass = {
  id: string;
  eventId: string;
  disciplineId: string;
  label: LocalizedText;
  feeIDR: number;
  capacity: number;
  reserved: number;
  opensAt: string;
  closesAt: string;
  mode: EntryMode;
  fields: EntryField[];
  requirements: LocalizedText;
};

export type Availability = 'not_offered' | 'not_open' | 'open' | 'full' | 'closed' | 'cancelled';

export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'free';
export type ReviewStatus = 'submitted' | 'approved' | 'rejected';

export type Registration = {
  registrationNumber: string;
  eventId: string;
  classId: string;
  userId: string;
  mode: EntryMode;
  feeIDR: number;
  paymentStatus: PaymentStatus;
  reviewStatus: ReviewStatus;
  createdAt: string;
};

export type Ticket = {
  ticketNumber: string;
  eventId: string;
  tierId: string;
  userId: string;
  quantity: number;
  totalIDR: number;
  paymentStatus: PaymentStatus;
  createdAt: string;
};

export type OrderStatus = 'pending' | 'paid' | 'failed';

export type Order = {
  orderNumber: string;
  productId: string;
  userId: string;
  quantity: number;
  size?: string;
  totalIDR: number;
  status: OrderStatus;
  createdAt: string;
};