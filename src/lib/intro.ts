/**
 * Decides which "intro" this page load should play. Evaluated once per full page load so the
 * splash, hero and route curtain all agree on timing.
 *
 *  - full:    first page of the browser session -> branded splash screen
 *  - curtain: arrived via an internal link      -> short curtain-lift (see Loader)
 *  - none:    reload, back/forward, reduced motion -> no overlay at all
 */
export type IntroMode = 'full' | 'curtain' | 'none'

export const SEEN_KEY = 'prithavi-money-loader-seen'
export const NAV_KEY = 'prithavi-money-nav'

function detect(): IntroMode {
  if (typeof window === 'undefined') return 'none'
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'none'
    const seen = sessionStorage.getItem(SEEN_KEY) === '1'
    const fromNav = sessionStorage.getItem(NAV_KEY) === '1'
    sessionStorage.removeItem(NAV_KEY)
    sessionStorage.setItem(SEEN_KEY, '1')
    if (!seen) return 'full'
    return fromNav ? 'curtain' : 'none'
  } catch {
    return 'none'
  }
}

export const INTRO_MODE: IntroMode = detect()

/** Splash length before the fade-out starts (ms). */
export const SPLASH_MS = 1400

/** Seconds the page content should wait before animating in, so it lands as the overlay lifts. */
export const introOffset = INTRO_MODE === 'full' ? 1.0 : INTRO_MODE === 'curtain' ? 0.5 : 0
