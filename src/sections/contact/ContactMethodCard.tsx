import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Braces,
  Check,
  Copy,
  Dribbble,
  Github,
  Globe,
  Linkedin,
  Mail,
  Phone,
  type LucideIcon,
} from 'lucide-react';

import type { ContactMethod, ContactMethodKind } from '../../data/contact';
import { Card } from '../../components/ui/Card';

interface ContactMethodCardProps {
  method: ContactMethod;
}

const icons: Record<ContactMethodKind, LucideIcon> = {
  email: Mail,
  phone: Phone,
  linkedin: Linkedin,
  github: Github,
  leetcode: Braces,
  dribbble: Dribbble,
  web: Globe,
};

const linkTexts: Record<ContactMethodKind, string> = {
  email: 'Send email',
  phone: 'Call number',
  linkedin: 'Open LinkedIn profile',
  github: 'Open GitHub profile',
  leetcode: 'Open LeetCode profile',
  dribbble: 'Open Dribbble profile',
  web: 'View résumé',
};

const linkClassName =
  'inline-flex min-h-11 items-center gap-1.5 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary hover:underline hover:underline-offset-4';

async function copyTextToClipboard(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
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
 * Single verified contact method card.
 * External destinations open in a new tab with descriptive labels;
 * mailto: and tel: links render as plain same-tab anchors.
 */
export function ContactMethodCard({ method }: ContactMethodCardProps) {
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);
  const Icon = icons[method.kind];
  const linkText = linkTexts[method.kind];
  const label = method.external
    ? `${linkText} — ${method.label} (opens in new tab)`
    : `${linkText} — ${method.label}`;
  const copyValue =
    method.kind === 'email'
      ? method.href.replace(/^mailto:/, '')
      : method.kind === 'phone'
        ? method.value
        : null;
  const copyLabel = method.kind === 'phone' ? 'Copy number' : 'Copy email';

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async () => {
    if (!copyValue) {
      return;
    }
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = null;
    }
    const succeeded = await copyTextToClipboard(copyValue);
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
      <p className="mt-4 font-mono text-body-sm text-foreground-primary [overflow-wrap:anywhere]">
        {method.value}
      </p>
      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-6">
        {copyValue && (
          <button
            type="button"
            onClick={handleCopy}
            aria-live="polite"
            className="inline-flex min-h-11 items-center gap-1.5 rounded-full text-body-sm font-semibold text-foreground-secondary transition-colors duration-base ease-standard hover:text-foreground-primary"
          >
            {copied ? (
              <Check aria-hidden="true" className="size-4 shrink-0" />
            ) : (
              <Copy aria-hidden="true" className="size-4 shrink-0" />
            )}
            {copied ? 'Copied' : copyLabel}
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
