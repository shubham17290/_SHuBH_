/**
 * Static portfolio content types (Phase 03 architecture).
 *
 * Conventions for data/*.ts files:
 * - Every entry carries a stable `id`; public pages link by `slug`.
 * - Dates are ISO strings (`YYYY-MM-DD`) so content stays serialisable
 *   and diff-friendly; formatting happens in the UI layer.
 * - Optional fields stay optional — fill only what a later, approved
 *   content phase actually provides. Nothing here invents user data.
 */
import type { RoutePath } from '../app/routes';

/* ------------------------------- Projects ------------------------------ */

export type ProjectStatus = 'planned' | 'in-progress' | 'completed';

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary: string;
  description?: string;
  /** Registry-defined category label used by Projects-page filtering (Phase 07). */
  category?: string;
  stack: readonly string[];
  role?: string;
  year?: number;
  featured?: boolean;
  status?: ProjectStatus;
  links?: readonly ProjectLink[];
  image?: string;
}

/* -------------------------------- Skills ------------------------------- */

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface SkillCategory {
  id: string;
  name: string;
  description?: string;
}

export interface Skill {
  id: string;
  name: string;
  /** References SkillCategory.id */
  categoryId: string;
  level?: SkillLevel;
  yearsExperience?: number;
}

/* ------------------------------ Experience ----------------------------- */

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  /** e.g. Full-time, Part-time, Contract — as recorded in the registry */
  employmentType?: string;
  /** ISO date (YYYY-MM-DD); omitted when not provided. */
  startDate?: string;
  /** ISO date, or null for a current role; omitted when not provided. */
  endDate?: string | null;
  summary: string;
  highlights?: readonly string[];
  technologies?: readonly string[];
}

/* ------------------------------ Education ------------------------------ */

export interface EducationItem {
  id: string;
  /** Omitted when no institution name has been provided/verified. */
  institution?: string;
  qualification: string;
  fieldOfStudy?: string;
  /** ISO date (YYYY-MM-DD); omitted when not provided. */
  startDate?: string;
  /** ISO date, null while in progress; omitted when not provided. */
  endDate?: string | null;
  description?: string;
}

/* ------------------------------- Journal ------------------------------- */

export type JournalEntryStatus = 'draft' | 'published';

export interface JournalEntry {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** ISO date (YYYY-MM-DD) */
  publishedAt: string;
  /** ISO date (YYYY-MM-DD) */
  updatedAt?: string;
  tags: readonly string[];
  readingTimeMinutes?: number;
  status?: JournalEntryStatus;
  /**
   * Article destination, when one exists: an absolute external URL
   * (http/https) or a site-relative internal route. Entries without
   * a URL render as unlinked previews — never fabricated (Phase 09).
   */
  url?: string;
}

/* ----------------------------- Navigation ------------------------------ */

/**
 * A navigation destination: either a registered internal route
 * (single source of truth — app/routes.ts) or an absolute external URL.
 */
export type NavigationItem =
  | {
      label: string;
      href: RoutePath;
      external?: false;
    }
  | {
      label: string;
      href: `http://${string}` | `https://${string}`;
      external: true;
    };
