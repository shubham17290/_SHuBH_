import type { EducationItem } from '../types';

/**
 * Education registry. Details (institution, expected graduation and
 * CGPA) are sourced from the downloadable résumé (public/resume.pdf).
 */
export const education: readonly EducationItem[] = [
  {
    id: 'btech-cse',
    qualification: 'B.Tech — Computer Science & Engineering',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
    description: 'Expected 2027 · CGPA: 8.26/10',
  },
];
