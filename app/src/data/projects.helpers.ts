import type { Project } from './projects.public'
import { PROJECTS } from './projects.public'

export function projectImages(project: Project): string[] {
  if (project.images && project.images.length > 0) return project.images
  if (project.image) return [project.image]
  return []
}

export const FEATURED_COUNT = 12

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured === true).slice(0, FEATURED_COUNT)

export const MORE_PROJECTS = PROJECTS.filter((p) => p.featured !== true)