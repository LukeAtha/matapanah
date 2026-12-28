import type { EntryClass, EntryMode, Registration } from './types';

export interface RegistrationFormData {
  name: string;
  teamName?: string;
  memberCount?: number;
}

export interface RegistrationDraft {
  eventId: string;
  classId: string;
  mode: EntryMode;
  data: RegistrationFormData;
}

export function generateRegistrationNumber(): string {
  const ts = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `REG-${ts}-${rand}`;
}

export type EntryValidationErrorCode =
  | 'nameRequired'
  | 'teamNameRequired'
  | 'memberCountMin';

export type EntryValidationErrors = Partial<
  Record<'name' | 'teamName' | 'memberCount', EntryValidationErrorCode>
>;

export interface EntryValidationResult {
  ok: boolean;
  errors: EntryValidationErrors;
}

export function validateEntryData(
  data: RegistrationFormData,
  cls: EntryClass,
): EntryValidationResult {
  const errors: EntryValidationErrors = {};
  if (!data.name || !data.name.trim()) {
    errors.name = 'nameRequired';
  }
  if (cls.mode === 'team') {
    if (!data.teamName || !data.teamName.trim()) {
      errors.teamName = 'teamNameRequired';
    }
    if (!data.memberCount || data.memberCount < 1) {
      errors.memberCount = 'memberCountMin';
    }
  }
  return { ok: Object.keys(errors).length === 0, errors };
}

export function isDuplicateRegistration(
  registrations: Registration[],
  userId: string,
  eventId: string,
  classId: string,
): boolean {
  return registrations.some(
    (r) =>
      r.userId === userId &&
      r.eventId === eventId &&
      r.classId === classId &&
      (r.reviewStatus === 'submitted' || r.reviewStatus === 'approved'),
  );
}

export type EntryPaymentOutcome = 'paid' | 'failed';

export type EntryRegistrationErrorCode =
  | 'duplicateRegistration'
  | 'classFull'
  | 'paymentFailed';

export interface EntryRegistrationAttempt {
  registrations: Registration[];
  userId: string;
  eventId: string;
  classId: string;
  mode: EntryMode;
  feeIDR: number;
  capacity: number;
  reserved: number;
  paymentOutcome: EntryPaymentOutcome;
  registrationNumber?: string;
  createdAt?: string;
}

export interface EntryRegistrationResult {
  ok: boolean;
  status: 'success' | 'duplicate' | 'full' | 'failed';
  errorCode?: EntryRegistrationErrorCode;
  registration?: Registration;
  registrations: Registration[];
  reservedDelta: number;
}

export function isActiveRegistration(registration: Registration): boolean {
  return (
    registration.reviewStatus === 'submitted' ||
    registration.reviewStatus === 'approved'
  );
}

export function getClassReservedCount(
  cls: Pick<EntryClass, 'id' | 'eventId' | 'reserved'>,
  registrations: Registration[],
): number {
  const active = registrations.filter(
    (r) =>
      r.eventId === cls.eventId &&
      r.classId === cls.id &&
      isActiveRegistration(r),
  ).length;
  return cls.reserved + active;
}

export function attemptEntryRegistration(
  attempt: EntryRegistrationAttempt,
): EntryRegistrationResult {
  if (
    isDuplicateRegistration(
      attempt.registrations,
      attempt.userId,
      attempt.eventId,
      attempt.classId,
    )
  ) {
    return {
      ok: false,
      status: 'duplicate',
      errorCode: 'duplicateRegistration',
      registrations: attempt.registrations,
      reservedDelta: 0,
    };
  }

  if (attempt.reserved >= attempt.capacity) {
    return {
      ok: false,
      status: 'full',
      errorCode: 'classFull',
      registrations: attempt.registrations,
      reservedDelta: 0,
    };
  }

  if (attempt.paymentOutcome === 'failed') {
    return {
      ok: false,
      status: 'failed',
      errorCode: 'paymentFailed',
      registrations: attempt.registrations,
      reservedDelta: 0,
    };
  }

  const registration: Registration = {
    registrationNumber:
      attempt.registrationNumber ?? generateRegistrationNumber(),
    eventId: attempt.eventId,
    classId: attempt.classId,
    userId: attempt.userId,
    mode: attempt.mode,
    feeIDR: attempt.feeIDR,
    paymentStatus: attempt.feeIDR > 0 ? 'paid' : 'free',
    reviewStatus: 'submitted',
    createdAt: attempt.createdAt ?? new Date().toISOString(),
  };

  return {
    ok: true,
    status: 'success',
    registration,
    registrations: [...attempt.registrations, registration],
    reservedDelta: 1,
  };
}