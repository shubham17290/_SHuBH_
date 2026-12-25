import { describe, expect, it } from 'vitest';

import { formatFullDate, formatDateRange, formatMonthYear } from './dates';

describe('formatMonthYear', () => {
  it('formats a valid date as "Mon YYYY"', () => {
    expect(formatMonthYear('2020-09-01')).toBe('Sep 2020');
  });

  it('formats leap-day years correctly', () => {
    expect(formatMonthYear('2024-02-29')).toBe('Feb 2024');
  });

  it('passes non-existent calendar dates through instead of rolling over', () => {
    // new Date('2024-02-30') silently becomes 1 March — that must not
    // happen here; bad registry data has to stay visible.
    expect(formatMonthYear('2024-02-30')).toBe('2024-02-30');
    expect(formatMonthYear('2023-04-31')).toBe('2023-04-31');
    expect(formatMonthYear('2023-13-01')).toBe('2023-13-01');
    expect(formatMonthYear('2023-00-10')).toBe('2023-00-10');
  });

  it('passes non-conforming shapes through unchanged', () => {
    expect(formatMonthYear('garbage')).toBe('garbage');
    expect(formatMonthYear('2024')).toBe('2024');
    expect(formatMonthYear('2024-02')).toBe('2024-02');
    // Registry convention is zero-padded ISO; lenient shapes surface
    // visibly rather than being silently accepted.
    expect(formatMonthYear('2024-2-3')).toBe('2024-2-3');
  });
});

describe('formatFullDate', () => {
  it('formats a valid date as "Mon DD, YYYY"', () => {
    expect(formatFullDate('2025-03-12')).toBe('Mar 12, 2025');
  });

  it('passes non-existent dates through unchanged', () => {
    expect(formatFullDate('2025-02-30')).toBe('2025-02-30');
  });
});

describe('formatDateRange', () => {
  it('joins start and end months with an em dash', () => {
    expect(formatDateRange('2020-09-01', '2024-05-31')).toBe('Sep 2020 — May 2024');
  });

  it('renders "Present" for a null end date', () => {
    expect(formatDateRange('2020-09-01', null)).toBe('Sep 2020 — Present');
  });

  it('passes invalid input through on either side', () => {
    expect(formatDateRange('2020-02-31', 'not-a-date')).toBe('2020-02-31 — not-a-date');
  });
});
