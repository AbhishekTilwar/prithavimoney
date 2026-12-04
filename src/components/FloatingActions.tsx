import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUp, CalendarDays, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { introOffset } from '../lib/intro'
import { LINKS, ext } from '../lib/constants'

const EASE = [0.22, 1, 0.36, 1] as const

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false)
  const [showCta, setShowCta] = useState(false)
  useEffect(() => {
    const onScroll = () => { setShowTop(window.scrollY > 800); setShowCta(window.scrollY > 320) }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const toTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return <>
    <div className="fixed bottom-6 right-6 z-40 hidden flex-col items-end gap-3 lg:flex">
      <AnimatePresence>
        {showTop && <motion.button key="top" type="button" aria-label="Back to top" initial={{ opacity: 0, scale: 0.6, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.6, y: 16 }} whileHover={{ y: -3 }} onClick={toTop} className="flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/15 bg-ivory text-navy-900 shadow-soft"><ArrowUp className="h-5 w-5" /></motion.button>}
        {showCta && <motion.a key="cta" href={LINKS.consult} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 40 }} transition={{ duration: 0.45, ease: EASE }} className="group flex min-h-14 items-center gap-3 rounded-full border border-white/10 bg-navy-900 py-2 pl-5 pr-2 text-sm font-semibold text-ivory shadow-lift transition-colors hover:bg-emerald-deep"><span>Book a consultation</span><span className="ping-soft relative isolate flex h-10 w-10 items-center justify-center rounded-full bg-gold text-gold"><CalendarDays className="h-5 w-5 text-navy-900 transition-transform group-hover:rotate-12" aria-hidden /></span></motion.a>}
      </AnimatePresence>
    </div>

    <motion.div initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ delay: introOffset + 0.8, duration: 0.6, ease: EASE }} className="fixed inset-x-0 bottom-0 z-40 border-t border-navy-900/10 bg-ivory/95 p-3 backdrop-blur-lg lg:hidden" style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}>
      <div className="mx-auto grid max-w-lg grid-cols-[.8fr_1.2fr] gap-3">
        <a href={LINKS.whatsapp} {...ext} className="flex min-h-12 items-center justify-center gap-2 rounded-full border border-emerald-deep/20 bg-white px-3 text-sm font-semibold text-emerald-deep transition active:scale-95"><MessageCircle className="h-4 w-4" aria-hidden />WhatsApp</a>
        <a href={LINKS.consult} className="btn-shine flex min-h-12 items-center justify-center gap-2 rounded-full bg-navy-900 px-4 text-sm font-semibold text-ivory transition active:scale-95"><CalendarDays className="h-4 w-4" aria-hidden />Book a consultation</a>
      </div>
    </motion.div>
    <AnimatePresence>
      {showTop && <motion.button key="top-m" type="button" aria-label="Back to top" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} onClick={toTop} className="fixed right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-navy-900/15 bg-ivory text-navy-900 shadow-soft lg:hidden" style={{ bottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}><ArrowUp className="h-4 w-4" /></motion.button>}
    </AnimatePresence>
  </>
}
