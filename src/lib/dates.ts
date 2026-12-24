/**
 * Shared ISO-date formatting for registry entries (Experience/Education).
 * Registry values are `YYYY-MM-DD` strings; display format is
 * "Mon YYYY" (e.g. Sep 2020), with invalid values passed through
 * unchanged so bad data shows up visibly instead of throwing.
 */
export function formatMonthYear(value: string): string {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(date);
}

/**
 * Full display date for journal entries: "Mar 12, 2025".
 * Invalid values pass through unchanged, like formatMonthYear.
 */
export function formatFullDate(value: string): string {
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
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
