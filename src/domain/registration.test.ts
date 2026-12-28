import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  attemptEntryRegistration,
  generateRegistrationNumber,
  getClassReservedCount,
  isDuplicateRegistration,
  validateEntryData,
} from './registration.ts';
import type { EntryClass, Registration } from './types';

function makeClass(overrides: Partial<EntryClass> = {}): EntryClass {
  return {
    id: 'cl-1',
    eventId: 'ev-1',
    disciplineId: 'd-1',
    label: { id: 'Solo', en: 'Solo' },
    feeIDR: 100000,
    capacity: 10,
    reserved: 0,
    opensAt: '2026-01-01T00:00:00Z',
    closesAt: '2026-12-31T23:59:59Z',
    mode: 'solo',
    fields: [],
    requirements: { id: 'KTP', en: 'ID Card' },
    ...overrides,
  };
}

const baseClass = makeClass({ capacity: 10, reserved: 4 });

const baseAttempt = {
  registrations: [] as Registration[],
  userId: 'u-1',
  eventId: 'ev-1',
  classId: 'cl-1',
  mode: 'solo' as const,
  feeIDR: 100000,
  capacity: baseClass.capacity,
  reserved: baseClass.reserved,
  registrationNumber: 'REG-TEST-1',
  createdAt: '2026-01-01T00:00:00Z',
};

const existingActive: Registration = {
  registrationNumber: 'REG-EXIST-1',
  eventId: 'ev-1',
  classId: 'cl-1',
  userId: 'u-1',
  mode: 'solo',
  feeIDR: 100000,
  paymentStatus: 'paid',
  reviewStatus: 'submitted',
  createdAt: '2026-01-02T00:00:00Z',
};

test('generateRegistrationNumber is unique', () => {
  assert.ok(generateRegistrationNumber().startsWith('REG-'));
  const n1 = generateRegistrationNumber();
  const n2 = generateRegistrationNumber();
  assert.notEqual(n1, n2);
});

test('validateEntryData - solo', () => {
  const solo = makeClass({ mode: 'solo' });
  assert.equal(validateEntryData({ name: 'Budi' }, solo).ok, true);
  const empty = validateEntryData({ name: '' }, solo);
  assert.equal(empty.ok, false);
  assert.equal(empty.errors.name, 'nameRequired');
  const whitespace = validateEntryData({ name: '   ' }, solo);
  assert.equal(whitespace.ok, false);
  assert.equal(whitespace.errors.name, 'nameRequired');
});

test('validateEntryData - team', () => {
  const team = makeClass({ mode: 'team' });
  assert.equal(
    validateEntryData({ name: 'Budi', teamName: 'Tim A', memberCount: 3 }, team).ok,
    true,
  );
  const missingTeamName = validateEntryData(
    { name: 'Budi', teamName: '', memberCount: 3 },
    team,
  );
  assert.equal(missingTeamName.ok, false);
  assert.equal(missingTeamName.errors.teamName, 'teamNameRequired');
  const zeroMembers = validateEntryData(
    { name: 'Budi', teamName: 'Tim A', memberCount: 0 },
    team,
  );
  assert.equal(zeroMembers.ok, false);
  assert.equal(zeroMembers.errors.memberCount, 'memberCountMin');
});

test('validateEntryData returns stable field error codes', () => {
  const team = makeClass({ mode: 'team' });
  const result = validateEntryData(
    { name: '   ', teamName: '  ', memberCount: 0 },
    team,
  );
  assert.equal(result.ok, false);
  assert.deepEqual(result.errors, {
    name: 'nameRequired',
    teamName: 'teamNameRequired',
    memberCount: 'memberCountMin',
  });
});

test('isDuplicateRegistration only blocks active registrations', () => {
  const regs: Registration[] = [
    existingActive,
    {
      ...existingActive,
      registrationNumber: 'REG-APPROVED',
      reviewStatus: 'approved',
    },
    {
      ...existingActive,
      registrationNumber: 'REG-REJECTED',
      paymentStatus: 'failed',
      reviewStatus: 'rejected',
    },
  ];

  assert.equal(isDuplicateRegistration(regs, 'u-1', 'ev-1', 'cl-1'), true);
  assert.equal(isDuplicateRegistration(regs, 'u-2', 'ev-1', 'cl-1'), false);
  assert.equal(isDuplicateRegistration(regs, 'u-1', 'ev-2', 'cl-1'), false);
  assert.equal(isDuplicateRegistration([], 'u-1', 'ev-1', 'cl-1'), false);
});

test('failed payment creates no registration and does not reserve capacity', () => {
  const before = getClassReservedCount(baseClass, []);
  const result = attemptEntryRegistration({
    ...baseAttempt,
    paymentOutcome: 'failed',
  });

  assert.equal(result.ok, false);
  assert.equal(result.status, 'failed');
  assert.equal(result.errorCode, 'paymentFailed');
  assert.equal(result.registration, undefined);
  assert.equal(result.registrations.length, 0);
  assert.equal(result.reservedDelta, 0);
  assert.equal(getClassReservedCount(baseClass, result.registrations), before);
});

test('retry after failed payment is allowed and can succeed', () => {
  const failed = attemptEntryRegistration({
    ...baseAttempt,
    paymentOutcome: 'failed',
  });
  const retry = attemptEntryRegistration({
    ...baseAttempt,
    registrations: failed.registrations,
    paymentOutcome: 'paid',
  });

  assert.equal(retry.ok, true);
  assert.equal(retry.status, 'success');
  assert.equal(retry.registrations.length, 1);
});

test('successful retry creates paid registration with submitted review', () => {
  const failed = attemptEntryRegistration({
    ...baseAttempt,
    paymentOutcome: 'failed',
  });
  const retry = attemptEntryRegistration({
    ...baseAttempt,
    registrations: failed.registrations,
    paymentOutcome: 'paid',
  });

  assert.equal(retry.registration?.paymentStatus, 'paid');
  assert.equal(retry.registration?.reviewStatus, 'submitted');
  assert.equal(retry.registration?.registrationNumber, 'REG-TEST-1');
  assert.equal(retry.registration?.feeIDR, 100000);
});

test('free entry becomes paid status free with submitted review', () => {
  const result = attemptEntryRegistration({
    ...baseAttempt,
    feeIDR: 0,
    paymentOutcome: 'paid',
  });

  assert.equal(result.ok, true);
  assert.equal(result.registration?.paymentStatus, 'free');
  assert.equal(result.registration?.reviewStatus, 'submitted');
});

test('duplicate submission after success is rejected', () => {
  const first = attemptEntryRegistration({
    ...baseAttempt,
    paymentOutcome: 'paid',
  });
  const second = attemptEntryRegistration({
    ...baseAttempt,
    registrations: first.registrations,
    paymentOutcome: 'paid',
    registrationNumber: 'REG-TEST-2',
  });

  assert.equal(second.ok, false);
  assert.equal(second.status, 'duplicate');
  assert.equal(second.errorCode, 'duplicateRegistration');
  assert.equal(second.registration, undefined);
  assert.equal(second.registrations.length, 1);
  assert.equal(second.reservedDelta, 0);
});

test('capacity is deducted exactly once after success', () => {
  const before = getClassReservedCount(baseClass, []);
  const first = attemptEntryRegistration({
    ...baseAttempt,
    paymentOutcome: 'paid',
  });
  assert.equal(first.reservedDelta, 1);
  assert.equal(getClassReservedCount(baseClass, first.registrations), before + 1);

  const duplicate = attemptEntryRegistration({
    ...baseAttempt,
    registrations: first.registrations,
    paymentOutcome: 'paid',
  });
  assert.equal(duplicate.reservedDelta, 0);
  assert.equal(getClassReservedCount(baseClass, duplicate.registrations), before + 1);
});

test('existing active registration is rejected without changing capacity', () => {
  const existing = [existingActive];
  const reserved = getClassReservedCount(baseClass, existing);
  const result = attemptEntryRegistration({
    ...baseAttempt,
    registrations: existing,
    reserved,
    paymentOutcome: 'paid',
    registrationNumber: 'REG-TEST-3',
  });

  assert.equal(result.ok, false);
  assert.equal(result.status, 'duplicate');
  assert.equal(result.errorCode, 'duplicateRegistration');
  assert.equal(result.registrations.length, 1);
  assert.equal(result.reservedDelta, 0);
  assert.equal(getClassReservedCount(baseClass, result.registrations), reserved);
});

test('full class rejects a new successful payment', () => {
  const fullClass = makeClass({ capacity: 5, reserved: 5 });
  const result = attemptEntryRegistration({
    ...baseAttempt,
    capacity: fullClass.capacity,
    reserved: getClassReservedCount(fullClass, []),
    paymentOutcome: 'paid',
  });

  assert.equal(result.ok, false);
  assert.equal(result.status, 'full');
  assert.equal(result.errorCode, 'classFull');
  assert.equal(result.registrations.length, 0);
  assert.equal(result.reservedDelta, 0);
});
