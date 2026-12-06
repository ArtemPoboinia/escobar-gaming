export const BREAKPOINTS = {
  tablet: 768,
  desktop: 1024,
} as const

export const TABLET_MEDIA_QUERY = `(min-width: ${BREAKPOINTS.tablet}px)`
