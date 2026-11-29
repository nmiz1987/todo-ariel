export const STORAGE_KEY = 'ariel-morning-tasks-v1';

interface StoredState {
  date: string;
  done: string[];
}

function isStoredState(value: unknown): value is StoredState {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.date === 'string' &&
    Array.isArray(v.done) &&
    v.done.every((item) => typeof item === 'string')
  );
}

/**
 * Loads the completed task ids for the given day.
 * Data saved on any other day is ignored, so every day starts empty.
 */
export function loadDone<T extends string>(day: string, validIds: readonly T[]): T[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!isStoredState(parsed) || parsed.date !== day) return [];
    return validIds.filter((id) => parsed.done.includes(id));
  } catch {
    return [];
  }
}

export function saveDone(day: string, done: readonly string[]): void {
  try {
    const state: StoredState = { date: day, done: [...done] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private mode, quota). The app keeps working in memory.
  }
}
