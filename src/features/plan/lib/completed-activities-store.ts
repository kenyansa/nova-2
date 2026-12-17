const STORAGE_KEY = 'quest.completed-activities';

const EMPTY: ReadonlySet<string> = new Set();

const listeners = new Set<() => void>();

let cachedValue: string | null = null;
let cachedIds = EMPTY;
/** Keeps the page working when the browser blocks storage, such as in private mode. */
let memoryValue: string | null = null;

function read(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return memoryValue;
  }
}

function parse(value: string | null): ReadonlySet<string> {
  if (!value) return EMPTY;

  try {
    const ids: unknown = JSON.parse(value);

    return Array.isArray(ids) ? new Set(ids.filter((id) => typeof id === 'string')) : EMPTY;
  } catch {
    return EMPTY;
  }
}

/** Returns the same set until the stored value changes, as React requires. */
export function getSnapshot(): ReadonlySet<string> {
  const value = read();

  if (value !== cachedValue) {
    cachedValue = value;
    cachedIds = parse(value);
  }

  return cachedIds;
}

export function getServerSnapshot(): ReadonlySet<string> {
  return EMPTY;
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  // Fires when another tab changes the value.
  window.addEventListener('storage', listener);

  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', listener);
  };
}

export function toggleActivity(id: string): void {
  const ids = new Set(getSnapshot());

  if (!ids.delete(id)) {
    ids.add(id);
  }

  memoryValue = JSON.stringify([...ids]);

  try {
    window.localStorage.setItem(STORAGE_KEY, memoryValue);
  } catch {
    // Storage is blocked, so the value lasts until the page closes.
  }

  listeners.forEach((listener) => listener());
}
