import type { ExperienceItem } from '../types';

/**
 * Work-experience registry — the single source of truth for the
 * Experience page timeline (rendered in registry order).
 * Entries are sourced from the downloadable résumé (public/resume.pdf);
 * dates are omitted where the résumé does not state them rather than
 * being invented.
 */
export const experience: readonly ExperienceItem[] = [
  {
    id: 'ibm-pbel-technical-intern',
    role: 'Technical Intern',
    company: 'IBM PBEL',
    employmentType: 'Internship',
    summary: 'AI/ML learning and project work.',
    highlights: [
      'Participating in IBM PBEL technical training with a focus on applied AI/ML concepts and project-based development.',
      'Selected an AI-Powered Healthcare Diagnosis Assistant as the project submission topic.',
    ],
  },
];
