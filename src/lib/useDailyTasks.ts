import { useCallback, useEffect, useState } from 'react';
import { toDayKey } from './date';
import { loadDone, saveDone } from './storage';

/** How often to check whether midnight has passed while the page stays open. */
export const DAY_CHECK_INTERVAL_MS = 30_000;

const systemNow = () => new Date();

interface DayState<T> {
  day: string;
  done: T[];
}

/** `key` is where progress is saved. It must stay the same for the life of the component. */
export function useDailyTasks<T extends string>(
  key: string,
  ids: readonly T[],
  getNow: () => Date = systemNow,
) {
  const [state, setState] = useState<DayState<T>>(() => {
    const day = toDayKey(getNow());
    return { day, done: loadDone(key, day, ids) };
  });

  useEffect(() => {
    saveDone(key, state.day, state.done);
  }, [key, state]);

  useEffect(() => {
    const checkDay = () => {
      const day = toDayKey(getNow());
      setState((prev) => (prev.day === day ? prev : { day, done: [] }));
    };
    const interval = window.setInterval(checkDay, DAY_CHECK_INTERVAL_MS);
    // Tablets often freeze background tabs, so also check when the page comes back.
    document.addEventListener('visibilitychange', checkDay);
    window.addEventListener('focus', checkDay);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', checkDay);
      window.removeEventListener('focus', checkDay);
    };
  }, [getNow]);

  const toggle = useCallback(
    (id: T) => {
      setState((prev) => {
        // If midnight passed before the periodic check ran, start the new day first.
        const day = toDayKey(getNow());
        const current = prev.day === day ? prev.done : [];
        const next = current.includes(id) ? current.filter((d) => d !== id) : [...current, id];
        // Keep the original task order so storage stays predictable.
        return { day, done: ids.filter((i) => next.includes(i)) };
      });
    },
    [ids, getNow],
  );

  const isDone = useCallback((id: T) => state.done.includes(id), [state.done]);

  return { day: state.day, done: state.done, toggle, isDone };
}
