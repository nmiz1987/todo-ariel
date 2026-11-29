import { STORAGE_KEY, loadDone, saveDone } from './storage';

const ids = ['a', 'b', 'c'] as const;

afterEach(() => vi.restoreAllMocks());

describe('loadDone', () => {
  it('returns an empty list when nothing is stored', () => {
    expect(loadDone('2026-11-29', ids)).toEqual([]);
  });

  it('returns saved ids for the same day, in task order, ignoring unknown ids', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: '2026-11-29', done: ['c', 'zzz', 'a'] }));
    expect(loadDone('2026-11-29', ids)).toEqual(['a', 'c']);
  });

  it('ignores data from another day', () => {
    saveDone('2026-11-28', ['a', 'b']);
    expect(loadDone('2026-11-29', ids)).toEqual([]);
  });

  it.each([
    ['not json', '{oops'],
    ['null', 'null'],
    ['a number', '42'],
    ['missing done', JSON.stringify({ date: '2026-11-29' })],
    ['done not an array', JSON.stringify({ date: '2026-11-29', done: 'a' })],
    ['non-string ids', JSON.stringify({ date: '2026-11-29', done: [1, 2] })],
    ['non-string date', JSON.stringify({ date: 20261129, done: ['a'] })],
  ])('returns an empty list for corrupt data (%s)', (_, raw) => {
    localStorage.setItem(STORAGE_KEY, raw);
    expect(loadDone('2026-11-29', ids)).toEqual([]);
  });

  it('returns an empty list when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(loadDone('2026-11-29', ids)).toEqual([]);
  });
});

describe('saveDone', () => {
  it('writes the day and ids', () => {
    saveDone('2026-11-29', ['b']);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual({ date: '2026-11-29', done: ['b'] });
  });

  it('does not throw when storage is full or blocked', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    expect(() => saveDone('2026-11-29', ['a'])).not.toThrow();
  });
});
