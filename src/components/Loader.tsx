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
    <motion.div role="status" aria-label="Loading Prithavi Money" className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-navy-950 px-6 text-center" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.5, ease: 'easeInOut' } }}>
      <div aria-hidden className="finance-grid absolute inset-0 opacity-30 [mask-image:radial-gradient(ellipse_at_center,#000,transparent_70%)]" />
      <motion.div aria-hidden className="absolute h-80 w-80 rounded-full bg-emerald-deep/25 blur-[100px] sm:h-[28rem] sm:w-[28rem]" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, ease: EASE_OUT }} />
      <button type="button" onClick={onDone} className="absolute right-5 top-5 z-10 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-ivory/70 transition hover:border-gold-light/60 hover:text-ivory">Skip intro</button>
      <div className="relative flex w-full max-w-md flex-col items-center">
        <motion.div className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ scale: 1.08, transition: { duration: 0.4, ease: 'easeIn' } }} transition={{ duration: 0.7, ease: EASE_OUT }}>
          <svg aria-hidden viewBox="0 0 144 144" className="absolute inset-0 -rotate-90">
            <circle cx="72" cy="72" r="68" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="1.5" />
            <motion.circle cx="72" cy="72" r="68" fill="none" stroke="#d9c08f" strokeWidth="2" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: SPLASH_MS / 1000 - 0.2, ease: 'easeInOut' }} />
          </svg>
          <motion.span initial={{ rotate: -8, scale: 0.9 }} animate={{ rotate: 0, scale: 1 }} transition={{ duration: 0.8, ease: EASE_OUT }}><Monogram className="h-24 w-24 sm:h-28 sm:w-28" tile /></motion.span>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.6, ease: EASE_OUT }}>
          <p className="mt-7 font-serif text-3xl tracking-tight text-ivory sm:text-4xl">Prithavi <span className="text-gold-light">Money</span></p>
          <p className="mt-3 text-sm leading-relaxed text-ivory/70 sm:text-base">Your financial journey, made clearer.</p>
          <p className="mt-5 text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-light/80">Investments · Tax · Protection</p>
        </motion.div>
      </div>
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
