import { githubProfile } from './github';
import { profile } from './profile';

export type ContactMethodKind =
  | 'email'
  | 'phone'
  | 'linkedin'
  | 'github'
  | 'leetcode'
  | 'dribbble'
  | 'web';

export interface ContactMethod {
  id: string;
  kind: ContactMethodKind;
  label: string;
  value: string;
  description: string;
  /** Destination URL (`mailto:` or `tel:` for direct channels). */
  href: string;
  /** External destinations open in a new tab with secure attributes. */
  external: boolean;
}

/**
 * Verified contact channels — the single source of truth for the Contact
 * page and Resume page. Every channel listed here was verified across the
 * uploaded résumé, GitHub profile, and portfolio configuration.
 */
export const contactMethods: readonly ContactMethod[] = [
  {
    id: 'email',
    kind: 'email',
    label: 'Email',
    value: profile.email,
    description: 'Primary inbox for internship opportunities, roles, and engineering enquiries.',
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    id: 'phone',
    kind: 'phone',
    label: 'Phone',
    value: profile.phone,
    description: 'Direct call or WhatsApp — Kanpur, Uttar Pradesh (Open to Remote & Relocation).',
    href: 'tel:+918737889954',
    external: false,
  },
  {
    id: 'linkedin',
    kind: 'linkedin',
    label: 'LinkedIn',
    value: profile.linkedinLabel,
    description: 'Professional profile, network, and career updates.',
    href: profile.linkedinUrl,
    external: true,
  },
  {
    id: 'github',
    kind: 'github',
    label: 'GitHub',
    value: `github.com/${githubProfile.username}`,
    description: 'Source code across 48 public repositories, full-stack apps, and ML projects.',
    href: githubProfile.url,
    external: true,
  },
  {
    id: 'leetcode',
    kind: 'leetcode',
    label: 'LeetCode',
    value: `leetcode.com/u/${profile.leetcodeHandle}`,
    description: 'Data structures and algorithms problem-solving profile.',
    href: profile.leetcodeUrl,
    external: true,
  },
  {
    id: 'resume',
    kind: 'web',
    label: 'Résumé',
    value: 'Full Stack & AI/ML PDFs + ATS Text',
    description: 'Downloadable one-page ATS PDFs, plain-text ATS copy, and print-ready summary.',
    href: '/resume',
    external: false,
  },
];
