export const DEMO_STORAGE_VERSION = 'mp_demo_v2';

export type DemoStorageKey = 'user' | 'registrations' | 'tickets' | 'orders' | 'cart';

function storageKey(key: DemoStorageKey): string {
  return `${DEMO_STORAGE_VERSION}:${key}`;
}

export function readDemoStorage<T>(key: DemoStorageKey, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(storageKey(key));
    if (raw === null) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    localStorage.removeItem(storageKey(key));
    return fallback;
  }
}

export function writeDemoStorage<T>(key: DemoStorageKey, value: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(storageKey(key), JSON.stringify(value));
  } catch {
    // private mode / quota exceeded: abaikan secara halus
  }
}

export function removeDemoStorage(key: DemoStorageKey): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(storageKey(key));
}

export function clearDemoStorage(): void {
  if (typeof window === 'undefined') return;
  const toRemove: string[] = [];
  const prefix = `${DEMO_STORAGE_VERSION}:`;
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k && k.startsWith(prefix)) toRemove.push(k);
  }
  toRemove.forEach((k) => localStorage.removeItem(k));
}
