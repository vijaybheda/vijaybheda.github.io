/**
 * Copy to projects.nda.local.ts for your private notes (gitignored).
 * This file is NOT imported by the app build.
 * Never put play.google.com / apps.apple.com URLs in projects.public.ts.
 */
export type NdaProjectEntry = {
  /** Must match id in projects.public.ts */
  id: string
  realName: string
  playUrl?: string
  appStoreUrl?: string
  developerUrl?: string
  href?: string
  linkLabel?: string
  notes?: string
  researchNotes?: string
}

export const NDA_PROJECT_MAP: NdaProjectEntry[] = [
  {
    id: 'news',
    realName: 'BS News / Business Standard',
    researchNotes: 'Screenshots in public/projects/news — UI may show publisher branding',
  },
  {
    id: 'fundraising',
    realName: 'Scoreboard FR',
    researchNotes: 'Screenshots in public/projects/fundraising',
  },
  {
    id: 'dispatch',
    realName: 'Roadside Assist (Toyota / 365 / …)',
    researchNotes: 'All 11 toyota screenshots under public/projects/dispatch',
  },
  {
    id: 'sensors',
    realName: 'SmartDry',
    researchNotes: 'Screenshots in public/projects/sensors',
  },
  {
    id: 'childcare',
    realName: 'KidsXap / Xap Smile (Guardian + Connect)',
    researchNotes: 'guardian_* + connect_* under public/projects/childcare',
  },
  {
    id: 'transit',
    realName: 'RideSystems',
    developerUrl: 'https://apps.apple.com/uy/developer/ride-systems/id455535366',
    playUrl: 'https://play.google.com/store/apps/details?id=com.ad.android.ridesystems.ridetraq',
    researchNotes: 'Store links for private reference only — not linked from the public site',
  },
  {
    id: 'maternal',
    realName: 'The Birth Code',
    playUrl: 'https://play.google.com/store/apps/details?id=com.thebirthcode.sqr',
    researchNotes: 'Store link private only — public site stays sector-named',
  },
  {
    id: 'property',
    realName: 'Vesper Capital',
    playUrl: 'https://play.google.com/store/apps/details?id=com.vesper.capitalapp',
    researchNotes: 'Store link private only — public site stays sector-named',
  },
  {
    id: 'nfc',
    realName: 'NFC Tag Writer & Reader',
  },
  {
    id: 'shift',
    realName: 'MyShift',
  },
  {
    id: 'ledger',
    realName: 'CreditLog',
  },
  {
    id: 'doctool',
    realName: 'Easy Invoice & Estimate Maker',
  },
  {
    id: 'docbundle',
    realName: 'Document suite (pdftojpg shots on site)',
  },
]
