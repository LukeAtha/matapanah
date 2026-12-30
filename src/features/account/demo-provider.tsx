'use client';

import { createContext, useContext, useEffect, useState, useCallback, Fragment } from 'react';
import {
  readDemoStorage,
  removeDemoStorage,
  writeDemoStorage,
  clearDemoStorage,
} from './storage';

export type Role = 'guest' | 'user' | 'admin';
export type DemoUser = { id: string; name: string; role: Role };

type StoredUser = { role: Role; userId: string };

const DemoContext = createContext<{
  user: DemoUser | null;
  ready: boolean;
  login: (role: Role, name?: string) => void;
  logout: () => void;
  reset: () => void;
} | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null);
  const [ready, setReady] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  useEffect(() => {
    const id = setTimeout(() => {
      try {
        const parsed = readDemoStorage<StoredUser | null>('user', null);
        if (parsed?.role !== 'guest' && parsed?.userId) {
          setUser({ id: parsed.userId, name: parsed.userId, role: parsed.role });
        }
      } catch {
        removeDemoStorage('user');
      }
      setReady(true);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  const persist = useCallback((u: DemoUser | null) => {
    if (u) writeDemoStorage('user', { role: u.role, userId: u.id });
    else removeDemoStorage('user');
  }, []);

  const login = useCallback((role: Role, name?: string) => {
    const id = name || (role === 'admin' ? 'admin-demo' : 'user-demo');
    const u: DemoUser = { id, name: id, role };
    setUser(u);
    persist(u);
  }, [persist]);

  const logout = useCallback(() => {
    setUser(null);
    persist(null);
  }, [persist]);
  const reset = useCallback(() => {
    clearDemoStorage();
    setUser(null);
    setResetKey((k) => k + 1);
  }, []);

  return (
    <DemoContext.Provider value={{ user, ready, login, logout, reset }}>
      <Fragment key={resetKey}>{children}</Fragment>
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('DemoProvider missing');
  return ctx;
}
