import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  FileText,
  Printer,
} from 'lucide-react';
import { MotionConfig } from 'framer-motion';

import { certifications } from '../data/certifications';
import { contactMethods } from '../data/contact';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillCategories, skills } from '../data/skills';
import { FadeIn } from '../sections/home/FadeIn';
import { Section } from '../components/layout/Section';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { getButtonClassName } from '../components/ui/buttonStyles';
import { formatDateRange } from '../lib/dates';
import { buildAtsPlainText } from '../lib/resumeText';

const RESUME_FEATURED_IDS = ['orbos', 'blogspace', 'studysync', 'newsguard-ai', 'ai-telegram-assistant'];

async function copyToClipboard(value: string): Promise<boolean> {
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
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    textarea.remove();
    return ok;
  }
}

/**
 * Interactive, ATS-friendly, print-ready Résumé hub derived directly from
 * the typed portfolio registries and downloadable 1-page A4 PDF files in
 * `/public/resume/`.
 */
export function ResumePage() {
  const [copiedAts, setCopiedAts] = useState(false);
  const [showAtsText, setShowAtsText] = useState(false);
  const copiedTimerRef = useRef<number | null>(null);

  const atsPlainText = buildAtsPlainText();
  const resumeProjects = RESUME_FEATURED_IDS.map((id) =>
    projects.find((project) => project.id === id),
  ).filter((project): project is (typeof projects)[number] => project !== undefined);

  const groups = skillCategories
    .map((category) => ({
      category,
      items: skills.filter((skill) => skill.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0);

  const email = contactMethods.find((method) => method.kind === 'email');
  const phone = contactMethods.find((method) => method.kind === 'phone');
  const linkedin = contactMethods.find((method) => method.kind === 'linkedin');
  const leetcode = contactMethods.find((method) => method.kind === 'leetcode');

  useEffect(() => {
    return () => {
      if (copiedTimerRef.current !== null) {
        window.clearTimeout(copiedTimerRef.current);
      }
    };
  }, []);

  const handleCopyAts = async () => {
    if (copiedTimerRef.current !== null) {
      window.clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = null;
    }
    const ok = await copyToClipboard(atsPlainText);
    if (!ok) {
      return;
    }
    setCopiedAts(true);
    copiedTimerRef.current = window.setTimeout(() => {
      copiedTimerRef.current = null;
      setCopiedAts(false);
    }, 2000);
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* Header & Quick Actions */}
      <Section spacing="lg" containerSize="lg" aria-labelledby="resume-title" className="print:py-0">
        <FadeIn className="max-w-4xl">
          <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
            Résumé · 1-Page A4 ATS Ready
          </p>
          <h1 id="resume-title" className="mt-5 text-display">
            Shubham <span className="ds-text-accent-gradient">Maurya</span>
          </h1>
          <p className="mt-2 text-h4 text-accent">{profile.headline}</p>
          <p className="mt-4 max-w-3xl text-body-lg text-foreground-secondary">
            {profile.summary}
          </p>

          {/* Verified Contact Row */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-body-sm text-foreground-secondary">
            <span>{profile.location} ({profile.availability})</span>
            {phone && (
              <a
                href={phone.href}
                className="inline-flex min-h-9 items-center font-semibold text-accent hover:underline hover:underline-offset-4"
              >
                {profile.phone}
              </a>
            )}
            {email && (
              <a
                href={email.href}
                className="inline-flex min-h-9 items-center font-semibold text-accent hover:underline hover:underline-offset-4"
              >
                {profile.email}
              </a>
            )}
            {linkedin && (
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-9 items-center gap-1 font-semibold text-accent hover:underline hover:underline-offset-4"
              >
                LinkedIn
                <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
              </a>
            )}
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-9 items-center gap-1 font-semibold text-accent hover:underline hover:underline-offset-4"
            >
              github.com/{profile.githubHandle}
              <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
            </a>
            {leetcode && (
              <a
                href={leetcode.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-9 items-center gap-1 font-semibold text-accent hover:underline hover:underline-offset-4"
              >
                LeetCode ({profile.leetcodeHandle})
                <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
              </a>
            )}
          </div>

          {/* Action Toolbar (hidden when printing) */}
          <div className="mt-8 flex flex-wrap gap-3 print:hidden">
            <a
              href="/resume/Shubham_Maurya_Full_Stack_Developer_Resume.pdf"
              download="Shubham_Maurya_Full_Stack_Developer_Resume.pdf"
              className={getButtonClassName('primary', 'md')}
            >
              <Download aria-hidden="true" />
              Full Stack PDF (A4)
            </a>
            <a
              href="/resume/Shubham_Maurya_Software_AI_Developer_Resume.pdf"
              download="Shubham_Maurya_Software_AI_Developer_Resume.pdf"
              className={getButtonClassName('outline', 'md')}
            >
              <Download aria-hidden="true" />
              Software / AI PDF (A4)
            </a>
            <button
              type="button"
              onClick={handleCopyAts}
              aria-live="polite"
              className={getButtonClassName('outline', 'md')}
            >
              {copiedAts ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
              {copiedAts ? 'ATS Text Copied' : 'Copy ATS Text'}
            </button>
            <a
              href={profile.atsTextPath}
              download="Shubham_Maurya_Resume_ATS.txt"
              className={getButtonClassName('outline', 'md')}
            >
              <FileText aria-hidden="true" />
              ATS Plain Text
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className={getButtonClassName('outline', 'md')}
            >
              <Printer aria-hidden="true" />
              Print / Save PDF
            </button>
          </div>
        </FadeIn>
      </Section>

      {/* Downloadable 1-Page PDF Variants (hidden in print) */}
      <Section
        variant="secondary"
        spacing="md"
        containerSize="lg"
        aria-labelledby="resume-downloads-heading"
        className="print:hidden"
      >
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Downloads</p>
          <h2 id="resume-downloads-heading" className="mt-4 text-h2">
            Tailored 1-Page ATS PDF Variants
          </h2>
          <p className="mt-3 max-w-2xl text-foreground-secondary">
            Both PDFs are single-column, 1-page A4, built with embedded Inter fonts
            and verified for clean ATS text extraction and clickable project links.
          </p>
        </FadeIn>

        <ul className="mt-8 grid gap-6 md:grid-cols-2">
          {profile.resumeVariants.map((variant) => (
            <li key={variant.id}>
              <FadeIn className="h-full">
                <Card variant="interactive" padding="lg" className="flex h-full flex-col">
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-card text-accent">
                      <FileText aria-hidden="true" className="size-4" />
                    </span>
                    <Badge variant="accent" size="sm">
                      {variant.format}
                    </Badge>
                  </div>
                  <h3 className="mt-5 text-h3">{variant.label}</h3>
                  <p className="mt-1.5 font-mono text-caption text-foreground-secondary uppercase">
                    {variant.targetAudience}
                  </p>
                  <p className="mt-3 flex-1 text-foreground-secondary">{variant.description}</p>
                  <div className="mt-6 flex flex-wrap gap-3 border-t border-line/60 pt-5">
                    <a
                      href={variant.pdfPath}
                      download={variant.pdfPath.split('/').pop()}
                      className={getButtonClassName('primary', 'sm')}
                    >
                      <Download aria-hidden="true" />
                      Download PDF
                    </a>
                    <a
                      href={variant.pdfPath}
                      target="_blank"
                      rel="noreferrer"
                      className={getButtonClassName('outline', 'sm')}
                    >
                      Open PDF
                      <ArrowUpRight aria-hidden="true" className="size-4" />
                    </a>
                  </div>
                </Card>
              </FadeIn>
            </li>
          ))}
        </ul>

        {/* Optional ATS Plain-Text Drawer */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setShowAtsText((prev) => !prev)}
            aria-expanded={showAtsText}
            className="inline-flex min-h-11 items-center gap-2 text-body-sm font-semibold text-accent transition-colors hover:text-foreground-primary hover:underline hover:underline-offset-4"
          >
            <FileText aria-hidden="true" className="size-4" />
            {showAtsText ? 'Hide ATS plain-text preview' : 'Preview ATS plain-text version'}
          </button>
          {showAtsText && (
            <Card variant="outline" padding="md" className="mt-4">
              <pre className="max-h-96 overflow-auto whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-foreground-secondary">
                {atsPlainText}
              </pre>
            </Card>
          )}
        </div>
      </Section>

      {/* Experience */}
      <Section spacing="md" containerSize="lg" aria-labelledby="resume-experience-heading" className="print:py-2">
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Experience</p>
          <h2 id="resume-experience-heading" className="mt-3 text-h2">
            Professional Experience
          </h2>
        </FadeIn>
        <ul className="mt-8 space-y-8">
          {experience.map((entry) => {
            const dateText =
              entry.dateLabel ??
              (entry.startDate
                ? formatDateRange(entry.startDate, entry.endDate ?? null)
                : undefined);
            return (
              <li
                key={entry.id}
                className="border-t border-accent/50 pt-6"
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <div>
                    <h3 className="text-h4">{entry.role}</h3>
                    <p className="mt-1 font-semibold text-accent">
                      {entry.company}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>
                  </div>
                  <p className="shrink-0 font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                    {dateText}
                  </p>
                </div>
                <p className="mt-3 max-w-3xl text-foreground-secondary">{entry.summary}</p>
                {entry.highlights && entry.highlights.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-foreground-secondary">
                    {entry.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      {/* Technical Skills */}
      <Section
        variant="secondary"
        spacing="md"
        containerSize="lg"
        aria-labelledby="resume-skills-heading"
        className="print:py-2"
      >
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Skills</p>
          <h2 id="resume-skills-heading" className="mt-3 text-h2">
            Technical Skills
          </h2>
        </FadeIn>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {groups.map((group) => (
            <FadeIn key={group.category.id}>
              <h3 className="font-mono text-overline text-foreground-secondary uppercase">
                {group.category.name}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${group.category.name} skills`}>
                {group.items.map((skill) => (
                  <li key={skill.id}>
                    <Badge variant="muted" size="sm">
                      {skill.name}
                    </Badge>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </Section>

      {/* Selected Projects */}
      <Section spacing="md" containerSize="lg" aria-labelledby="resume-projects-heading" className="print:py-2">
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Projects</p>
          <h2 id="resume-projects-heading" className="mt-3 text-h2">
            Selected Projects
          </h2>
        </FadeIn>
        <ul className="mt-8 space-y-4">
          {resumeProjects.map((project) => (
            <li key={project.id}>
              <FadeIn>
                <Card padding="md">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-h4">{project.title}</h3>
                    <p className="font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                      {[project.category, project.role].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <p className="mt-2 max-w-3xl text-foreground-secondary">{project.summary}</p>
                  {project.description && (
                    <p className="mt-2 max-w-3xl text-body-sm text-foreground-secondary">
                      {project.description}
                    </p>
                  )}
                  {project.stack.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                      {project.stack.map((tech) => (
                        <li key={tech}>
                          <Badge variant="muted" size="sm">
                            {tech}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  )}
                  {project.links && project.links.length > 0 && (
                    <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                      {project.links.map((link) => (
                        <a
                          key={`${link.label}-${link.url}`}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${link.label} for ${project.title} (opens in new tab)`}
                          className="inline-flex min-h-9 items-center gap-1.5 text-body-sm font-semibold text-accent hover:underline hover:underline-offset-4"
                        >
                          {link.label}
                          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                        </a>
                      ))}
                    </p>
                  )}
                </Card>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Section>

      {/* Education & Certifications */}
      <Section
        variant="secondary"
        spacing="md"
        containerSize="lg"
        aria-labelledby="resume-education-heading"
        className="print:py-2"
      >
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Education &amp; Credentials</p>
          <h2 id="resume-education-heading" className="mt-3 text-h2">
            Education &amp; Certifications
          </h2>
        </FadeIn>
        <ul className="mt-8 space-y-6">
          {education.map((entry) => {
            const degreeTitle = entry.fieldOfStudy
              ? `${entry.qualification} — ${entry.fieldOfStudy}`
              : entry.qualification;
            const dateDisplay =
              entry.dateLabel ??
              (entry.startDate ? formatDateRange(entry.startDate, entry.endDate ?? null) : null);

            return (
              <li
                key={entry.id}
                className="flex flex-col gap-1 border-t border-accent/50 pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div>
                  <h3 className="text-h4">{degreeTitle}</h3>
                  {entry.institution && (
                    <p className="mt-1 font-medium">
                      {entry.institution}
                      {entry.university ? ` · ${entry.university}` : ''}
                    </p>
                  )}
                  {entry.grade && (
                    <p className="mt-2">
                      <Badge variant="accent" size="sm">
                        {entry.grade}
                      </Badge>
                    </p>
                  )}
                  {entry.coursework && entry.coursework.length > 0 && (
                    <p className="mt-3 text-body-sm text-foreground-secondary">
                      Coursework: {entry.coursework.join(', ')}
                    </p>
                  )}
                </div>
                {dateDisplay && (
                  <p className="shrink-0 font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                    {dateDisplay}
                  </p>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-10 border-t border-line/70 pt-8">
          <h3 className="font-mono text-overline text-accent uppercase">
            Certifications &amp; Training
          </h3>
          <ul className="mt-4 space-y-2.5 text-body-sm text-foreground-secondary">
            {certifications.map((cert) => (
              <li key={cert.id} className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-foreground-primary">{cert.title}</span>
                <span>
                  — {cert.issuer} ({cert.status === 'in-progress' ? 'In Progress' : cert.year ?? 'Completed'})
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </MotionConfig>
  );
}
