import {
  SELECTED_CHILD_KEY,
  loadDone,
  loadSelectedChild,
  saveDone,
  saveSelectedChild,
  storageKey,
} from './storage';

const KEY = storageKey('ariel');

const ids = ['a', 'b', 'c'] as const;

afterEach(() => vi.restoreAllMocks());

describe('loadDone', () => {
  it('returns an empty list when nothing is stored', () => {
    expect(loadDone(KEY, '2026-11-29', ids)).toEqual([]);
  });

  it('returns saved ids for the same day, in task order, ignoring unknown ids', () => {
    localStorage.setItem(KEY, JSON.stringify({ date: '2026-11-29', done: ['c', 'zzz', 'a'] }));
    expect(loadDone(KEY, '2026-11-29', ids)).toEqual(['a', 'c']);
  });

  it('ignores data from another day', () => {
    saveDone(KEY, '2026-11-28', ['a', 'b']);
    expect(loadDone(KEY, '2026-11-29', ids)).toEqual([]);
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
    localStorage.setItem(KEY, raw);
    expect(loadDone(KEY, '2026-11-29', ids)).toEqual([]);
  });

  it('returns an empty list when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(loadDone(KEY, '2026-11-29', ids)).toEqual([]);
  });
});

describe('saveDone', () => {
  it('writes the day and ids', () => {
    saveDone(KEY, '2026-11-29', ['b']);
    expect(JSON.parse(localStorage.getItem(KEY)!)).toEqual({ date: '2026-11-29', done: ['b'] });
  });

  it('does not throw when storage is full or blocked', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota');
    });
    expect(() => saveDone(KEY, '2026-11-29', ['a'])).not.toThrow();
  });
});

describe('storageKey', () => {
  it("keeps Ariel's original key, so existing progress is not lost", () => {
    expect(storageKey('ariel')).toBe('ariel-morning-tasks-v1');
  });

  it('separates the children', () => {
    saveDone(storageKey('ariel'), '2026-11-29', ['a']);
    saveDone(storageKey('ori'), '2026-11-29', ['b']);
    expect(loadDone(storageKey('ariel'), '2026-11-29', ids)).toEqual(['a']);
    expect(loadDone(storageKey('ori'), '2026-11-29', ids)).toEqual(['b']);
  });
});

describe('selected child', () => {
  const children = ['ariel', 'ori'] as const;

  it('defaults to the first child', () => {
    expect(loadSelectedChild(children)).toBe('ariel');
  });

  it('remembers the last choice', () => {
    saveSelectedChild('ori');
    expect(loadSelectedChild(children)).toBe('ori');
  });

  it('ignores an unknown child', () => {
    localStorage.setItem(SELECTED_CHILD_KEY, 'someone');
    expect(loadSelectedChild(children)).toBe('ariel');
  });

  it('falls back quietly when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    expect(() => saveSelectedChild('ori')).not.toThrow();
    expect(loadSelectedChild(children)).toBe('ariel');
  });
});
