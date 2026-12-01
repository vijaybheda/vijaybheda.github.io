import type { Project } from './projects.public'
import { PROJECTS } from './projects.public'

export function projectImages(project: Project): string[] {
  if (project.images && project.images.length > 0) return project.images
  if (project.image) return [project.image]
  return []
}

/** Real store / device screenshots only — SVG placeholders do not count. */
export function hasProjectScreenshots(project: Project): boolean {
  return projectImages(project).some((src) => !src.toLowerCase().endsWith('.svg'))
}

/** Featured work = projects with real screenshots. Everything else → Also shipped. */
export const FEATURED_PROJECTS = PROJECTS.filter(hasProjectScreenshots)

export const FEATURED_COUNT = FEATURED_PROJECTS.length

export const MORE_PROJECTS = PROJECTS.filter((p) => !hasProjectScreenshots(p))
