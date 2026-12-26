import type { CertificationItem } from '../types';

/**
 * Verified certifications & structured training — derived from
 * confirmed email records and enrolled coursework only. Unverified
 * applications or incomplete/declined programs are never listed.
 */
export const certifications: readonly CertificationItem[] = [
  {
    id: 'ibm-ai-pbel',
    title: 'Artificial Intelligence Virtual Internship (PBEL)',
    issuer: 'IBM',
    status: 'completed',
    year: '2026',
    detail: 'Project-Based Experiential Learning in Python, data analysis, and machine learning workflows.',
  },
  {
    id: 'apna-mern-sigma-12',
    title: 'MERN Stack Development (Sigma Batch 12)',
    issuer: 'Apna College',
    status: 'in-progress',
    detail: 'Full-stack MongoDB, Express, React, and Node.js engineering track.',
  },
  {
    id: 'apna-dsa-cpp',
    title: 'Data Structures & Algorithms in C++',
    issuer: 'Apna College',
    status: 'in-progress',
    detail: 'Core algorithms, problem-solving patterns, and C++ data structures.',
  },
  {
    id: 'codewithharry-web-dev',
    title: 'Web Development',
    issuer: 'CodeWithHarry',
    status: 'completed',
    detail: 'Modern frontend and full-stack web development fundamentals.',
  },
  {
    id: 'codewithharry-python',
    title: 'Python Programming',
    issuer: 'CodeWithHarry',
    status: 'completed',
    detail: 'Core Python programming, scripting, and applied problem-solving.',
  },
];
