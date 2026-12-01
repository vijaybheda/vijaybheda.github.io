/**
 * Copy to projects.nda.local.ts for your private notes (gitignored).
 * This file is NOT imported by the app build.
 */
export type NdaProjectEntry = {
  /** Must match id in projects.public.ts */
  id: string
  realName: string
  href?: string
  linkLabel?: string
  notes?: string
}

export const NDA_PROJECT_MAP: NdaProjectEntry[] = [
  {
    id: 'news',
    realName: 'Example — News App',
    href: 'https://example.com',
    linkLabel: 'STORE',
    notes: 'Replace with your private mapping',
  },
]