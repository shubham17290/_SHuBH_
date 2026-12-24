import { githubProfile } from './github';

export type ContactMethodKind = 'github' | 'email' | 'linkedin' | 'web';

export interface ContactMethod {
  id: string;
  kind: ContactMethodKind;
  label: string;
  description: string;
  /** Destination URL (`mailto:` for email). */
  href: string;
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
const verifiedEmail: string | undefined = undefined;
const verifiedLinkedinUrl: string | undefined = undefined;

const methods: ContactMethod[] = [
  {
    id: 'github',
    kind: 'github',
    label: 'GitHub',
    description: 'Source code, repositories, and works in progress.',
    href: githubProfile.url,
    external: true,
  },
];

if (verifiedEmail) {
  methods.push({
    id: 'email',
    kind: 'email',
    label: 'Email',
    description: 'Direct email for enquiries and opportunities.',
    href: `mailto:${verifiedEmail}`,
    external: false,
  });
}

if (verifiedLinkedinUrl) {
  methods.push({
    id: 'linkedin',
    kind: 'linkedin',
    label: 'LinkedIn',
    description: 'Professional profile and career history.',
    href: verifiedLinkedinUrl,
    external: true,
  });
}

export const contactMethods: readonly ContactMethod[] = methods;
