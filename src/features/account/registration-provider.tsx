'use client';

import { createContext, useContext, useCallback, useRef, useState, useEffect } from 'react';
import type { EntryMode, Registration, ReviewStatus } from '@/domain/types';
import type {
  EntryPaymentOutcome,
  EntryRegistrationResult,
  RegistrationDraft,
} from '@/domain/registration';
import {
  attemptEntryRegistration,
  getClassReservedCount,
} from '@/domain/registration';
import { readDemoStorage, writeDemoStorage } from '@/features/account/storage';

export interface SubmitEntryRegistrationInput {
  userId: string;
  eventId: string;
  classId: string;
  mode: EntryMode;
  feeIDR: number;
  capacity: number;
  baseReserved: number;
  paymentOutcome: EntryPaymentOutcome;
}

interface RegistrationContextValue {
  draft: RegistrationDraft | null;
  setDraft: (draft: RegistrationDraft | null) => void;
  registrations: Registration[];
  submitRegistration: (input: SubmitEntryRegistrationInput) => EntryRegistrationResult;
  updateReviewStatus: (registrationNumber: string, reviewStatus: ReviewStatus) => void;
  getUserRegistrations: (userId: string) => Registration[];
}

const RegistrationContext = createContext<RegistrationContextValue | null>(null);

export function RegistrationProvider({ children }: { children: React.ReactNode }) {
  const [draft, setDraft] = useState<RegistrationDraft | null>(null);
  // Hidrasi aman: baca storage melalui inisialisasi lambang useState, tidak pakai setState di dalam effect.
  const [registrations, setRegistrations] = useState<Registration[]>(() =>
    readDemoStorage<Registration[]>('registrations', []),
  );
  const registrationsRef = useRef<Registration[]>([]);

  useEffect(() => {
    registrationsRef.current = registrations;
    writeDemoStorage('registrations', registrations);
  }, [registrations]);

  const submitRegistration = useCallback(
    (input: SubmitEntryRegistrationInput): EntryRegistrationResult => {
      const current = registrationsRef.current;
      const reserved = getClassReservedCount(
        {
          id: input.classId,
          eventId: input.eventId,
          reserved: input.baseReserved,
        },
        current,
      );
      const result = attemptEntryRegistration({
        registrations: current,
        userId: input.userId,
        eventId: input.eventId,
        classId: input.classId,
        mode: input.mode,
        feeIDR: input.feeIDR,
        capacity: input.capacity,
        reserved,
        paymentOutcome: input.paymentOutcome,
      });

      if (result.ok && result.registration) {
        registrationsRef.current = result.registrations;
        setRegistrations(result.registrations);
      }

      return result;
    },
    [],
  );

  const getUserRegistrations = useCallback(
    (userId: string) => registrations.filter((r) => r.userId === userId),
    [registrations],
  );

  const updateReviewStatus = useCallback(
    (registrationNumber: string, reviewStatus: ReviewStatus) => {
      setRegistrations((prev) => {
        const next = prev.map((r) =>
          r.registrationNumber === registrationNumber ? { ...r, reviewStatus } : r,
        );
        registrationsRef.current = next;
        return next;
      });
    },
    [],
  );

  return (
    <RegistrationContext.Provider
      value={{
        draft,
        setDraft,
        registrations,
        submitRegistration,
        updateReviewStatus,
        getUserRegistrations,
      }}
    >
      {children}
    </RegistrationContext.Provider>
  );
}

export function useRegistration() {
  const ctx = useContext(RegistrationContext);
  if (!ctx) throw new Error('RegistrationProvider missing');
  return ctx;
}
