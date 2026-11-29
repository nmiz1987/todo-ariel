import { formatHebrewDate, toDayKey } from './date';

describe('toDayKey', () => {
  it('pads month and day using local time', () => {
    expect(toDayKey(new Date(2026, 0, 5, 23, 59))).toBe('2026-01-05');
    expect(toDayKey(new Date(2026, 10, 29, 0, 0))).toBe('2026-11-29');
  });
});

describe('formatHebrewDate', () => {
  it('formats the weekday and month in Hebrew', () => {
    const text = formatHebrewDate(new Date(2026, 10, 29));
    expect(text).toContain('נובמבר');
    expect(text).toContain('29');
    expect(text).toContain('ראשון');
  });
});
