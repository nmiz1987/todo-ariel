/** Remembers which child's list was open last. */
export const SELECTED_CHILD_KEY = 'morning-tasks-selected-child';

/** Each child's progress is saved under its own key, for example `ariel-morning-tasks-v1`. */
export function storageKey(childId: string): string {
  return `${childId}-morning-tasks-v1`;
}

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
 * Loads the completed task ids saved under `key` for the given day.
 * Data saved on any other day is ignored, so every day starts empty.
 */
export function loadDone<T extends string>(
  key: string,
  day: string,
  validIds: readonly T[],
): T[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!isStoredState(parsed) || parsed.date !== day) return [];
    return validIds.filter((id) => parsed.done.includes(id));
  } catch {
    return [];
  }
}

export function saveDone(key: string, day: string, done: readonly string[]): void {
  try {
    const state: StoredState = { date: day, done: [...done] };
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private mode, quota). The app keeps working in memory.
  }
}

/** Returns the child whose list was open last, or the first child if there is none. */
export function loadSelectedChild<T extends string>(childIds: readonly T[]): T {
  try {
    const saved = localStorage.getItem(SELECTED_CHILD_KEY);
    return childIds.find((id) => id === saved) ?? childIds[0];
  } catch {
    return childIds[0];
  }
}

export function saveSelectedChild(childId: string): void {
  try {
    localStorage.setItem(SELECTED_CHILD_KEY, childId);
  } catch {
    // Same as above: without storage the choice lasts until the page is closed.
  }
}
