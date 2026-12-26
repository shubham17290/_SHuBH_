import type { ExperienceItem } from '../types';

/**
 * Verified work-experience registry — includes confirmed roles only.
 */
export const experience: readonly ExperienceItem[] = [
  {
    id: 'ibm-ai-virtual-intern-2026',
    role: 'AI / Technical Virtual Intern',
    company: 'IBM — Project-Based Experiential Learning (PBEL)',
    location: 'Remote',
    employmentType: 'Virtual Internship',
    startDate: '2026-06-24',
    endDate: '2026-08-27',
    dateLabel: 'Jun 2026 — Aug 2026',
    summary:
      'Completed an Artificial Intelligence virtual internship through IBM’s Project-Based Experiential Learning (PBEL) program, applying Python, data analysis, and machine learning workflows to practical engineering tasks.',
    highlights: [
      'Performed data cleaning, exploratory data analysis (EDA), and data visualization using Python, Pandas, NumPy, and Matplotlib to uncover patterns in structured datasets.',
      'Applied supervised machine learning workflows, feature extraction, and evaluation pipelines on real-world text and tabular data.',
      'Built and deployed NewsGuard AI (IBM PBEL Final Project), an NLP-powered fake news detection web application combining TF-IDF vectorization, Scikit-learn Logistic Regression, and a Flask backend deployed on Vercel.',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Scikit-learn',
      'Flask',
      'TF-IDF',
      'Exploratory Data Analysis',
    ],
  },
];
