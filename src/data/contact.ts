import { githubProfile } from './github';

export type ContactMethodKind = 'github' | 'email' | 'phone' | 'linkedin' | 'web';

export interface ContactMethod {
  id: string;
  kind: ContactMethodKind;
  label: string;
  description: string;
  /** Destination URL (`mailto:` for email, `tel:` for phone). */
  href: string;
  /** Optional human-readable value when href is a scheme link (e.g. formatted phone). */
  display?: string;
  /** External destinations open in a new tab with secure attributes. */
  external: boolean;
}

/**
 * Verified contact channels (Phase 10) — the single source of truth
 * for the Contact page. A method exists here only when its details
 * have been verified; unavailable channels stay unset and are simply
 * not rendered. The GitHub entry reuses the verified profile config
 * (data/github.ts) rather than duplicating its URL.
 */
/**
 * Verified email — the address on this repository's git author
 * identity. Replace this value if a different address should be
 * published; the Email card (with copy button) renders from it.
 */
const verifiedEmail: string | undefined = 'smourya1046@gmail.com';
/** Verified contact details from the downloadable résumé. */
const verifiedPhone: string | undefined = '+918737889954';
const verifiedLinkedinUrl: string | undefined =
  'https://www.linkedin.com/in/shubham-maurya-99325b380/';

const methods: ContactMethod[] = [];

if (verifiedEmail) {
  // Email leads the grid: it is the primary contact channel.
  methods.push({
    id: 'email',
    kind: 'email',
    label: 'Email',
    description: 'Direct email for enquiries and opportunities.',
    href: `mailto:${verifiedEmail}`,
    external: false,
  });
}

if (verifiedPhone) {
  methods.push({
    id: 'phone',
    kind: 'phone',
    label: 'Phone',
    description: 'Direct call for time-sensitive enquiries.',
    href: `tel:${verifiedPhone}`,
    display: '+91 87378 89954',
    external: false,
  });
}

if (verifiedLinkedinUrl) {
  methods.push({
    id: 'linkedin',
    kind: 'linkedin',
    label: 'LinkedIn',
    description: 'Professional profile and career updates.',
    href: verifiedLinkedinUrl,
    external: true,
  });
}

methods.push(
  {
    id: 'github',
    kind: 'github',
    label: 'GitHub',
    description: 'Source code, repositories, and works in progress.',
    href: githubProfile.url,
    external: true,
  },
  {
    id: 'resume',
    kind: 'web',
    label: 'Résumé',
    description:
      'A printable summary of experience, skills, selected projects and education.',
    href: '/resume',
    external: false,
  },
);

export const contactMethods: readonly ContactMethod[] = methods;
