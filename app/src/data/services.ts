export type ServiceItem = {
  n: string
  title: string
  body: string
}

export type StackItem = {
  n: string
  title: string
  tag: string
  body: string
}

export const SERVICES: ServiceItem[] = [
  {
    n: '01',
    title: 'Flutter product engineering',
    body: 'End-to-end Flutter delivery with BLoC, VGV, and Clean Architecture. Feature modules stay reviewable after the deadline, and releases land on both stores with CI/CD you can trust.',
  },
  {
    n: '02',
    title: 'Hardware and native bridges',
    body: 'BLE, NFC, thermal printers, rugged scanners, and billing when the product talks to real devices. Kotlin and Swift MethodChannels where no vendor SDK exists.',
  },
  {
    n: '03',
    title: 'Performance, offline, and motion',
    body: 'Startup budgets, isolates, compression, and offline-first SQLite. Motion and micro-interactions that confirm every tap — polish users feel in premium consumer apps.',
  },
  {
    n: '04',
    title: 'Team leadership and enablement',
    body: 'Led four Flutter engineers under Scrum, mentored Android devs into production Flutter, and set rituals that survive client pressure and multi-flavour releases.',
  },
]

export const STACK: StackItem[] = [
  { n: '01', title: 'Flutter & Dart', tag: 'Core', body: 'One codebase, crafted for both platforms.' },
  { n: '02', title: 'BLoC · VGV · Clean Arch', tag: 'State', body: 'Predictable layers from widget to network.' },
  { n: '03', title: 'Kotlin · Swift bridges', tag: 'Native', body: 'MethodChannel and EventChannel without wrappers.' },
  { n: '04', title: 'BLE · NFC · printers', tag: 'Hardware', body: 'Protocol-level work when SDKs fall short.' },
  { n: '05', title: 'Firebase · SQLite · sockets', tag: 'Data', body: 'Offline-first sync and live dispatch paths.' },
  {
    n: '06',
    title: 'Stripe · TrueLayer · LettsPay',
    tag: 'Payments',
    body: 'Checkout, open banking, and payment rails wired into Flutter products with solid error and entitlement handling.',
  },
  {
    n: '07',
    title: 'RevenueCat · Qonversion · IAP',
    tag: 'Subscriptions',
    body: 'In-app subscriptions, entitlements, and paywall experiments across App Store and Play Billing.',
  },
  { n: '08', title: 'Fastlane · Shorebird · CI/CD', tag: 'Release', body: 'Multi-flavour builds and OTA Dart patches.' },
  { n: '09', title: 'Isolates · CustomPainter', tag: 'Perf', body: 'Heavy work off the UI thread; bespoke rendering.' },
  { n: '10', title: 'FlutterFlow + custom Flutter', tag: 'Builder', body: 'Rapid FlutterFlow delivery with native modules when the product outgrows the canvas — including LevelOut.' },
  { n: '11', title: 'AI-assisted engineering', tag: 'Craft', body: 'Spec-driven workflows and token-aware delivery.' },
]