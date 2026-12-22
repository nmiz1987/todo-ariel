import { act, renderHook } from '@testing-library/react';
import { DAY_CHECK_INTERVAL_MS, useDailyTasks } from './useDailyTasks';
import { storageKey } from './storage';

const KEY = storageKey('ariel');

const ids = ['wake', 'teeth', 'shoes'] as const;

function setup(start: Date) {
  let now = start;
  const getNow = () => now;
  const hook = renderHook(() => useDailyTasks(KEY, ids, getNow));
  return {
    ...hook,
    setNow: (d: Date) => {
      now = d;
    },
  };
}

const stored = () => JSON.parse(localStorage.getItem(KEY)!);

afterEach(() => vi.useRealTimers());

it('starts empty and toggles tasks on and off, keeping task order', () => {
  const { result } = setup(new Date(2026, 10, 29, 7));
  expect(result.current.done).toEqual([]);
  expect(result.current.day).toBe('2026-11-29');

  act(() => result.current.toggle('shoes'));
  act(() => result.current.toggle('wake'));
  expect(result.current.done).toEqual(['wake', 'shoes']);
  expect(result.current.isDone('wake')).toBe(true);
  expect(result.current.isDone('teeth')).toBe(false);
  expect(stored()).toEqual({ date: '2026-11-29', done: ['wake', 'shoes'] });

  act(() => result.current.toggle('wake'));
  expect(result.current.done).toEqual(['shoes']);
});

it('restores progress for the same day after a reload', () => {
  localStorage.setItem(KEY, JSON.stringify({ date: '2026-11-29', done: ['teeth'] }));
  const { result } = setup(new Date(2026, 10, 29, 9));
  expect(result.current.done).toEqual(['teeth']);
});

it('starts a clean list on a new day', () => {
  localStorage.setItem(KEY, JSON.stringify({ date: '2026-11-28', done: ['teeth'] }));
  const { result } = setup(new Date(2026, 10, 29, 6));
  expect(result.current.done).toEqual([]);
});

it('resets at midnight while the page stays open', () => {
  vi.useFakeTimers();
  const { result, setNow } = setup(new Date(2026, 10, 29, 23, 59));
  act(() => result.current.toggle('wake'));

  act(() => vi.advanceTimersByTime(DAY_CHECK_INTERVAL_MS));
  expect(result.current.done).toEqual(['wake']);

  setNow(new Date(2026, 10, 30, 0, 0, 10));
  act(() => vi.advanceTimersByTime(DAY_CHECK_INTERVAL_MS));
  expect(result.current.done).toEqual([]);
  expect(result.current.day).toBe('2026-11-30');
  expect(stored()).toEqual({ date: '2026-11-30', done: [] });
});

it('resets when the page becomes visible or focused on a new day', () => {
  const { result, setNow } = setup(new Date(2026, 10, 29, 20));
  act(() => result.current.toggle('wake'));

  act(() => {
    document.dispatchEvent(new Event('visibilitychange'));
  });
  expect(result.current.done).toEqual(['wake']);

  setNow(new Date(2026, 10, 30, 7));
  act(() => {
    document.dispatchEvent(new Event('visibilitychange'));
  });
  expect(result.current.done).toEqual([]);

  act(() => result.current.toggle('teeth'));
  setNow(new Date(2026, 11, 1, 7));
  act(() => {
    window.dispatchEvent(new Event('focus'));
  });
  expect(result.current.done).toEqual([]);
  expect(result.current.day).toBe('2026-12-01');
});

it('starts the new day when a task is tapped right after midnight', () => {
  const { result, setNow } = setup(new Date(2026, 10, 29, 23));
  act(() => result.current.toggle('wake'));
  act(() => result.current.toggle('teeth'));

  setNow(new Date(2026, 10, 30, 0, 0, 5));
  act(() => result.current.toggle('teeth'));
  expect(result.current.day).toBe('2026-11-30');
  expect(result.current.done).toEqual(['teeth']);
});

it('removes its listeners on unmount', () => {
  const removeDoc = vi.spyOn(document, 'removeEventListener');
  const removeWin = vi.spyOn(window, 'removeEventListener');
  const { unmount } = setup(new Date(2026, 10, 29, 7));
  unmount();
  expect(removeDoc).toHaveBeenCalledWith('visibilitychange', expect.any(Function));
  expect(removeWin).toHaveBeenCalledWith('focus', expect.any(Function));
  removeDoc.mockRestore();
  removeWin.mockRestore();
});

it('uses the real clock by default', () => {
  const { result } = renderHook(() => useDailyTasks(KEY, ids));
  expect(result.current.day).toMatch(/^\d{4}-\d{2}-\d{2}$/);
});
