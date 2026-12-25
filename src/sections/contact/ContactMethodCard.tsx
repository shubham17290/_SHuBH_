import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Globe, Linkedin, Mail, Phone, type LucideIcon } from 'lucide-react';

import type { ContactMethod, ContactMethodKind } from '../../data/contact';
import { Card } from '../../components/ui/Card';

interface ContactMethodCardProps {
  method: ContactMethod;
}

const icons: Record<ContactMethodKind, LucideIcon> = {
  github: Github,
  email: Mail,
  phone: Phone,
  linkedin: Linkedin,
  web: Globe,
};

const linkTexts: Record<ContactMethodKind, string> = {
  github: 'Open GitHub profile',
  email: 'Send email',
  phone: 'Call',
  linkedin: 'Open LinkedIn profile',
  web: 'View résumé',
};

const linkClassName =
  'inline-flex min-h-11 items-center gap-1.5 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary hover:underline hover:underline-offset-4';

/**
 * Copy via the async Clipboard API, falling back to a temporary
 * textarea for contexts where it is unavailable (permissions,
 * insecure context). Returns whether the copy actually succeeded, so
 * the UI never shows "Copied" for a failed copy.
 */
async function copyTextToClipboard(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    // Off-screen but rendered: display:none makes selection a no-op.
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    let succeeded = false;
    try {
      succeeded = document.execCommand('copy');
    } catch {
      succeeded = false;
    }
    textarea.remove();
    return succeeded;
  }
}

/**
 * Single verified contact method (Phase 10-C).
 * External destinations open in a new tab with descriptive labels;
 * mailto: links render as plain same-tab anchors. Decorative
 * icons are hidden from assistive technology.
 */
export function ContactMethodCard({ method }: ContactMethodCardProps) {
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);
  const Icon = icons[method.kind];
  const linkText = linkTexts[method.kind];
  const label = method.external
    ? `${linkText} — ${method.label} (opens in new tab)`
    : `${linkText} — ${method.label}`;
  const emailAddress = method.kind === 'email' ? method.href.replace(/^mailto:/, '') : null;
  const phoneNumber = method.kind === 'phone' ? method.href.replace(/^tel:/, '') : null;
  const displayValue = emailAddress ?? method.display ?? phoneNumber;

  // Clear the pending "Copied" reset when the card unmounts, so no
  // state update fires on a dead component.
  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!emailAddress) {
      return;
    }
    // A rapid second click must not have the previous timer flash
    // "Copied" off milliseconds after the new copy.
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = null;
    }
    const succeeded = await copyTextToClipboard(emailAddress);
    if (!succeeded) {
      return;
    }
    setCopied(true);
    copiedTimerRef.current = window.setTimeout(() => {
      copiedTimerRef.current = null;
      setCopied(false);
    }, 2000);
  };

  return (
    <Card variant="interactive" padding="lg" className="flex h-full flex-col">
      <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
        <Icon aria-hidden="true" className="size-5" />
      </span>
      <h3 className="mt-5 text-h3">{method.label}</h3>
      <p className="mt-3 text-foreground-secondary">{method.description}</p>
      {displayValue && (
        <p className="mt-4 font-mono text-body-sm text-foreground-primary [overflow-wrap:anywhere]">
          {displayValue}
        </p>
      )}
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
        {emailAddress && (
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-live="polite"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full text-body-sm font-semibold text-foreground-secondary transition-colors duration-base ease-standard hover:text-foreground-primary"
          >
            {copied ? (
              <Check aria-hidden="true" className="size-4 shrink-0" />
            ) : (
              <Copy aria-hidden="true" className="size-4 shrink-0" />
            )}
            {copied ? 'Copied' : 'Copy email'}
          </button>
        )}
        {method.external ? (
          <a
            href={method.href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className={linkClassName}
          >
            {linkText}
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          </a>
        ) : (
          <a href={method.href} aria-label={label} className={linkClassName}>
            {linkText}
          </a>
        )}
      </div>
    </Card>
  );
}
