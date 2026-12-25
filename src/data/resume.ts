/**
 * Downloadable résumé PDF. The file lives at `public/resume.pdf` and is
 * served from the site root (`/resume.pdf`), so replacing that file with
 * a newer résumé updates the download with no code change.
 */
export const resumeDownload = {
  /** Public path of the PDF file (see `public/resume.pdf`). */
  path: '/resume.pdf',
  /** Filename browsers save the download as. */
  filename: 'Shubham_Maurya_Resume.pdf',
} as const;
