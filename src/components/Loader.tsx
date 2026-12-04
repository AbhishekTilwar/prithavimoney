import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { INTRO_MODE, NAV_KEY, SPLASH_MS } from '../lib/intro'
import { Monogram } from './Logo'

const EASE_OUT = [0.22, 1, 0.36, 1] as const
const EASE_SLIDE = [0.76, 0, 0.24, 1] as const

/** Locks page scroll while an overlay is on screen. */
function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = 'hidden'
    return () => { html.style.overflow = previous }
  }, [active])
}

/** Intercepts internal link clicks so the page can be covered by a curtain before navigating. */
function useRouteCurtain(onLeave: () => void) {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = (event.target as Element | null)?.closest?.('a')
      if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
      let url: URL
      try { url = new URL(anchor.href, window.location.href) } catch { return }
      if (url.origin !== window.location.origin || !/^https?:$/.test(url.protocol)) return
      const here = window.location
      const normalise = (p: string) => p.replace(/\/$/, '') || '/'
      // Same page (hash jump or no-op): let the browser scroll natively.
      if (normalise(url.pathname) === normalise(here.pathname) && url.search === here.search) return
      event.preventDefault()
      onLeave()
      window.setTimeout(() => {
        try { sessionStorage.setItem(NAV_KEY, '1') } catch { /* navigation still works without the flag */ }
        window.location.assign(url.href)
      }, 520)
    }
    // If the page is restored from the back/forward cache, make sure no curtain is left covering it.
    const onShow = (event: PageTransitionEvent) => { if (event.persisted) window.location.reload() }
    document.addEventListener('click', onClick)
    window.addEventListener('pageshow', onShow)
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('pageshow', onShow) }
  }, [onLeave])
}

function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const timer = window.setTimeout(onDone, SPLASH_MS)
    return () => window.clearTimeout(timer)
  }, [onDone])

  return (
    <motion.div role="status" aria-label="Loading Prithavi Money" onClick={onDone} className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}>
      <div aria-hidden className="finance-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(circle_at_center,#000,transparent_65%)]" />
      <motion.div aria-hidden className="absolute h-72 w-72 rounded-full bg-emerald-deep/30 blur-[90px]" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: EASE_OUT }} />
      <motion.div className="relative flex h-36 w-36 items-center justify-center" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ scale: 1.12, transition: { duration: 0.5, ease: 'easeIn' } }} transition={{ duration: 0.7, ease: EASE_OUT }}>
        <svg aria-hidden viewBox="0 0 144 144" className="absolute inset-0 -rotate-90">
          <circle cx="72" cy="72" r="68" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="1" />
          <motion.circle cx="72" cy="72" r="68" fill="none" stroke="#d9c08f" strokeWidth="1.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: SPLASH_MS / 1000 - 0.2, ease: 'easeInOut' }} />
        </svg>
        <motion.span initial={{ rotate: -10 }} animate={{ rotate: 0 }} transition={{ duration: 0.8, ease: EASE_OUT }}><Monogram className="h-20 w-20" tile /></motion.span>
      </motion.div>
    </motion.div>
  )
}

/** Navy sheet that lifts away when arriving from another page (and covers the page when leaving). */
function Curtain({ onDone }: { onDone: () => void }) {
  useEffect(() => { const timer = window.setTimeout(onDone, 650); return () => window.clearTimeout(timer) }, [onDone])
  return (
    <motion.div aria-hidden className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950" initial={{ y: 0 }} animate={{ y: 0 }} exit={{ y: '-100%', transition: { duration: 0.65, ease: EASE_SLIDE, delay: 0.1 } }}>
      <motion.span initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.25 } }}><Monogram className="h-14 w-14" tile /></motion.span>
    </motion.div>
  )
}

export function Loader() {
  const [mode, setMode] = useState<'full' | 'curtain' | null>(INTRO_MODE === 'none' ? null : INTRO_MODE)
  const [leaving, setLeaving] = useState(false)
  const finish = useCallback(() => setMode(null), [])
  const leave = useCallback(() => setLeaving(true), [])

  useScrollLock(mode === 'full' || leaving)
  useRouteCurtain(leave)

  return (
    <>
      <AnimatePresence>
        {mode === 'full' && <Splash key="splash" onDone={finish} />}
        {mode === 'curtain' && <Curtain key="curtain" onDone={finish} />}
      </AnimatePresence>
      <AnimatePresence>
        {leaving && (
          <motion.div key="leaving" aria-hidden className="fixed inset-0 z-[100] flex items-center justify-center bg-navy-950" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.5, ease: EASE_SLIDE }}>
            <motion.span initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 0.3 }}><Monogram className="h-14 w-14" tile /></motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
