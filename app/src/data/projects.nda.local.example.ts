/**
 * Copy to projects.nda.local.ts for your private notes (gitignored).
 * This file is NOT imported by the app build.
 */
export type NdaProjectEntry = {
  /** Must match id in projects.public.ts */
  id: string
  realName: string
  playUrl?: string
  appStoreUrl?: string
  href?: string
  linkLabel?: string
  notes?: string
  researchNotes?: string
}

export const NDA_PROJECT_MAP: NdaProjectEntry[] = [
  {
    id: 'sensors',
    realName: 'Example — Smart sensor app',
    playUrl: 'https://play.google.com/store/apps/details?id=example',
    appStoreUrl: 'https://apps.apple.com/app/example/id000',
    researchNotes: 'BLE, Tuya SDK, MethodChannel plugin — use for engineering[] only, not public copy',
  },
]