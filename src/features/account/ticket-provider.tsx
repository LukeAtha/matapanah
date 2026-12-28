'use client';

import { createContext, useContext, useCallback, useRef, useState, useEffect } from 'react';
import type { Ticket } from '@/domain/types';
import { generateTicketNumber } from '@/domain/ticket';
import { readDemoStorage, writeDemoStorage } from '@/features/account/storage';

interface TicketContextValue {
  tickets: Ticket[];
  addTicket: (reg: Omit<Ticket, 'ticketNumber' | 'createdAt'>) => Ticket;
  getUserTickets: (userId: string) => Ticket[];
}

const TicketContext = createContext<TicketContextValue | null>(null);

export function TicketProvider({ children }: { children: React.ReactNode }) {
  // Hidrasi aman: baca storage melalui inisialisasi lambang useState, tidak pakai setState di dalam effect.
  const [tickets, setTickets] = useState<Ticket[]>(() =>
    readDemoStorage<Ticket[]>('tickets', []),
  );
  const ticketsRef = useRef<Ticket[]>([]);

  useEffect(() => {
    ticketsRef.current = tickets;
    writeDemoStorage('tickets', tickets);
  }, [tickets]);

  const addTicket = useCallback(
    (reg: Omit<Ticket, 'ticketNumber' | 'createdAt'>) => {
      // Idempotensi: mencegah duplikasi transaksi tiket untuk user + event + tier yang sama setelah reload.
      const existing = ticketsRef.current.find(
        (t) =>
          t.userId === reg.userId &&
          t.eventId === reg.eventId &&
          t.tierId === reg.tierId,
      );
      if (existing) return existing;

      const ticket: Ticket = {
        ...reg,
        ticketNumber: generateTicketNumber(),
        createdAt: new Date().toISOString(),
      };
      setTickets((prev) => {
        const next = [...prev, ticket];
        ticketsRef.current = next;
        return next;
      });
      return ticket;
    },
    [],
  );

  const getUserTickets = useCallback(
    (userId: string) => tickets.filter((t) => t.userId === userId),
    [tickets],
  );

  return (
    <TicketContext.Provider value={{ tickets, addTicket, getUserTickets }}>
      {children}
    </TicketContext.Provider>
  );
}

export function useTicket() {
  const ctx = useContext(TicketContext);
  if (!ctx) throw new Error('TicketProvider missing');
  return ctx;
}
