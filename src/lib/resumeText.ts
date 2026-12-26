import { certifications } from '../data/certifications';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { skillCategories, skills } from '../data/skills';
import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProfileData,
  Project,
  Skill,
  SkillCategory,
} from '../types';
import { formatDateRange } from './dates';

export interface ResumeSourceData {
  profile: ProfileData;
  skillCategories: readonly SkillCategory[];
  skills: readonly Skill[];
  experience: readonly ExperienceItem[];
  projects: readonly Project[];
  education: readonly EducationItem[];
  certifications: readonly CertificationItem[];
}

export const defaultResumeSource: ResumeSourceData = {
  profile,
  skillCategories,
  skills,
  experience,
  projects,
  education,
  certifications,
};

const RESUME_PROJECT_IDS = ['orbos', 'blogspace', 'studysync', 'newsguard-ai', 'ai-telegram-assistant'] as const;

function selectResumeProjects(allProjects: readonly Project[]): readonly Project[] {
  const selected = RESUME_PROJECT_IDS.map((id) => allProjects.find((p) => p.id === id)).filter(
    (p): p is Project => p !== undefined,
  );
  return selected.length > 0 ? selected : allProjects.slice(0, 5);
}

/**
 * Generates clean, ATS-parseable plain text directly from the typed
 * portfolio registries — zero drift between the web résumé and copyable text.
 */
export function buildAtsPlainText(source: ResumeSourceData = defaultResumeSource): string {
  const { profile: p, skillCategories: cats, skills: allSkills, experience: exps, projects: allProjects, education: edus, certifications: certs } = source;

  const lines: string[] = [
    p.name.toUpperCase(),
    `${p.role} | ${p.headline}`,
    `Location: ${p.location} (${p.availability})`,
    `Phone: ${p.phone} | Email: ${p.email}`,
    `LinkedIn: ${p.linkedinUrl}`,
    `GitHub: ${p.githubUrl} | LeetCode: ${p.leetcodeUrl}`,
    `Portfolio: ${p.portfolioUrl}`,
    '',
    'PROFESSIONAL SUMMARY',
    `${p.summary} Seeking a Full Stack or Software/AI Developer Internship.`,
    '',
    'TECHNICAL SKILLS',
  ];

  for (const cat of cats) {
    const names = allSkills.filter((s) => s.categoryId === cat.id).map((s) => s.name);
    if (names.length > 0) {
      lines.push(`${cat.name}: ${names.join(', ')}`);
    }
  }

  if (exps.length > 0) {
    lines.push('', 'EXPERIENCE');
    for (const exp of exps) {
      const dateText =
        exp.dateLabel ??
        (exp.startDate ? formatDateRange(exp.startDate, exp.endDate ?? null) : undefined);
      const meta = [exp.company, exp.location, dateText].filter(Boolean).join(' | ');
      lines.push(`${exp.role} | ${meta}`);
      for (const h of exp.highlights ?? []) {
        lines.push(`- ${h}`);
      }
    }
  }

  const selectedProjects = selectResumeProjects(allProjects);
  if (selectedProjects.length > 0) {
    lines.push('', 'PROJECTS');
    selectedProjects.forEach((proj, idx) => {
      const links = (proj.links ?? []).map((l) => `${l.label}: ${l.url}`).join(' | ');
      lines.push(`${idx + 1}. ${proj.title}`);
      if (links) {
        lines.push(`   ${links}`);
      }
      lines.push(`   Stack: ${proj.stack.join(', ')}`);
      lines.push(`   - ${proj.summary}`);
      if (proj.description) {
        lines.push(`   - ${proj.description}`);
      }
    });
  }

  if (edus.length > 0) {
    lines.push('', 'EDUCATION');
    for (const edu of edus) {
      const qual = [edu.qualification, edu.fieldOfStudy].filter(Boolean).join(' in ');
      const dates = edu.dateLabel ?? (edu.startDate ? formatDateRange(edu.startDate, edu.endDate ?? null) : '');
      lines.push([qual, dates].filter(Boolean).join(' | '));
      const instParts = [edu.institution, edu.university, edu.grade].filter(Boolean);
      if (instParts.length > 0) {
        lines.push(instParts.join(' | '));
      }
      if (edu.coursework && edu.coursework.length > 0) {
        lines.push(`Relevant Coursework: ${edu.coursework.join(', ')}`);
      }
    }
  }

  if (certs.length > 0) {
    lines.push('', 'CERTIFICATIONS & TRAINING');
    for (const cert of certs) {
      const statusText = cert.status === 'in-progress' ? 'In Progress' : cert.year ?? 'Completed';
      lines.push(`- ${cert.title} (${statusText}) — ${cert.issuer}`);
    }
  }

  return `${lines.join('\n')}\n`;
}
