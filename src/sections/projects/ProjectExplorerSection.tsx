import { useState } from 'react';
import { PackageOpen } from 'lucide-react';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { projects } from '../../data/projects';
import { Section } from '../../components/layout/Section';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';
import { ProjectCard } from './ProjectCard';
import {
  filterProjectsByCategory,
  getProjectCategories,
  type ProjectCategoryFilter,
} from './projectFiltering';

/**
 * Projects explorer (Phase 07-B/D): category filtering + responsive
 * card grid (or designed empty states) over the single projects
 * registry. Filter state is local to this section; the pure helpers
 * in projectFiltering.ts keep the logic directly testable.
 */
export function ProjectExplorerSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategoryFilter>(null);

  const categories = getProjectCategories(projects);
  const filtered = filterProjectsByCategory(projects, activeCategory);

  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="xl"
      aria-labelledby="projects-explorer-heading"
    >
      <FadeIn>
        <PageSectionHeading
          eyebrow="01 — All work"
          title="All projects"
          headingId="projects-explorer-heading"
          description="Filter by category, then follow each project to its repository or live demo."
        />
      </FadeIn>

      {projects.length === 0 ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <PackageOpen aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">No projects listed yet</h3>
            <p className="mt-3 max-w-2xl text-foreground-secondary">
              Projects will appear here as soon as verified entries are
              added to the project registry — complete with their
              technology stack and GitHub or live-demo links where
              available. Nothing has been filled in on speculation.
            </p>
          </Card>
        </FadeIn>
      ) : (
        <>
          <FadeIn delay={0.1}>
            <div
              role="group"
              aria-label="Filter projects by category"
              className="mt-10 flex flex-wrap gap-2"
            >
              <Button
                type="button"
                size="sm"
                variant={activeCategory === null ? 'primary' : 'outline'}
                aria-pressed={activeCategory === null}
                onClick={() => setActiveCategory(null)}
              >
                All Projects
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  type="button"
                  size="sm"
                  variant={activeCategory === category ? 'primary' : 'outline'}
                  aria-pressed={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                >
                  {category} (
                  {projects.filter((project) => project.category?.trim() === category).length})
                </Button>
              ))}
            </div>
            <p
              aria-live="polite"
              className="mt-4 font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase"
            >
              Showing {filtered.length} of {projects.length}{' '}
              {projects.length === 1 ? 'project' : 'projects'}
            </p>
          </FadeIn>

          {filtered.length === 0 ? (
            <FadeIn delay={0.1} className="mt-10">
              <Card variant="outline" padding="lg" className="border-dashed">
                <h3 className="text-h3">No projects in this category</h3>
                <p className="mt-3 max-w-xl text-foreground-secondary">
                  There are no registry entries under the selected
                  category right now. Showing every project is a good
                  place to continue.
                </p>
                <div className="mt-6">
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => setActiveCategory(null)}
                  >
                    Show all projects
                  </Button>
                </div>
              </Card>
            </FadeIn>
          ) : (
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((project, index) => (
                <li key={project.id}>
                  <FadeIn delay={index * 0.06} className="h-full">
                    <ProjectCard project={project} />
                  </FadeIn>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </Section>
  );
}
