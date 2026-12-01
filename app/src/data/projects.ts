/**
 * Public portfolio data only. NDA mappings live in projects.nda.local.ts (gitignored).
 */
export type { Project } from './projects.public'
export { PROJECTS } from './projects.public'
export {
  FEATURED_COUNT,
  FEATURED_PROJECTS,
  MORE_PROJECTS,
  hasProjectScreenshots,
  projectImages,
} from './projects.helpers'