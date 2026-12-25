/**
 * Shared ISO-date formatting for registry entries (Experience/Education).
 * Registry values are `YYYY-MM-DD` strings; display format is
 * "Mon YYYY" (e.g. Sep 2020). Values that are not real calendar dates —
 * wrong shape, out-of-range month/day (2024-13-01, 2024-02-30) — pass
 * through unchanged so bad data shows up visibly instead of being
 * silently rolled over to the next month by the Date constructor.
 */

/** Strict registry convention: zero-padded YYYY-MM-DD. */
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * True when year/month/day form a real calendar date. Constructing a
 * probe date and comparing its components rejects rollovers
 * (2024-02-30 → 1 March) that `new Date()` would otherwise accept
 * silently. setUTCFullYear is used instead of Date.UTC because the
 * latter maps years 0–99 into 1900–1999.
 */
function isRealCalendarDate(year: number, month: number, day: number): boolean {
  const probe = new Date();
  probe.setUTCFullYear(year, month - 1, day);
  return (
    probe.getUTCFullYear() === year &&
    probe.getUTCMonth() === month - 1 &&
    probe.getUTCDate() === day
  );
}

/** Parsed local-midnight date, or null unless `value` is a real YYYY-MM-DD. */
function parseIsoCalendarDate(value: string): Date | null {
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (!isRealCalendarDate(year, month, day)) {
    return null;
  }
  return new Date(`${value}T00:00:00`);
}

/** "Mon YYYY" (e.g. Sep 2020); non-dates pass through unchanged. */
export function formatMonthYear(value: string): string {
  const date = parseIsoCalendarDate(value);
  if (!date) {
    return value;
  }
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date);
}

/** Full display date for journal entries: "Mar 12, 2025". */
export function formatFullDate(value: string): string {
  const date = parseIsoCalendarDate(value);
  if (!date) {
    return value;
  }
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

/** "Sep 2020 — May 2024", or "Sep 2020 — Present" when endDate is null. */
export function formatDateRange(startDate: string, endDate: string | null): string {
  const start = formatMonthYear(startDate);
  const end = endDate ? formatMonthYear(endDate) : 'Present';
  return `${start} — ${end}`;
}
