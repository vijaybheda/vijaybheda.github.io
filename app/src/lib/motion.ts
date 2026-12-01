/** Easing aligned with editorial portfolio sites (smooth deceleration). */
export const easeOut = [0.22, 1, 0.36, 1] as const

export const revealTransition = {
  duration: 1,
  ease: easeOut,
} as const

export const lineTransition = {
  duration: 1.1,
  ease: easeOut,
} as const