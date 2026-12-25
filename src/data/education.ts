import type { EducationItem } from '../types';

/**
 * Education registry. Only the verified qualification is listed:
 * institution and dates are intentionally omitted (never provided),
 * and the UI renders only the fields present.
 */
export const education: readonly EducationItem[] = [
  {
    id: 'btech-cse',
    qualification: 'B.Tech — Computer Science & Engineering',
  },
];
