/**
 * Downloadable résumé files — the single source of truth for every
 * résumé download on the site.
 *
 * - `resumeDownload` is the canonical root download (`/resume.pdf`,
 *   `public/resume.pdf`), kept byte-identical to the Full-Stack
 *   variant so every résumé entry point presents the same document.
 *   Replacing that file updates the canonical download with no code
 *   change (keep the two copies in sync when regenerating).
 * - `fullStackResume` / `softwareAiResume` are the role-tailored
 *   1-page A4 variants under `public/resume/`, offered side by side on
 *   the Résumé page.
 */
export const resumeDownload = {
  /** Public path of the canonical PDF file (see `public/resume.pdf`). */
  path: '/resume.pdf',
  /** Filename browsers save the canonical download as. */
  filename: 'Shubham_Maurya_Resume.pdf',
} as const;

export const fullStackResume = {
  path: '/resume/Shubham_Maurya_Full_Stack_Developer_Resume.pdf',
  filename: 'Shubham_Maurya_Full_Stack_Developer_Resume.pdf',
  label: 'Full Stack PDF (A4)',
} as const;

export const softwareAiResume = {
  path: '/resume/Shubham_Maurya_Software_AI_Developer_Resume.pdf',
  filename: 'Shubham_Maurya_Software_AI_Developer_Resume.pdf',
  label: 'Software / AI PDF (A4)',
} as const;

/** Role-tailored résumé variants, in display order. */
export const resumeVariants = [fullStackResume, softwareAiResume] as const;
