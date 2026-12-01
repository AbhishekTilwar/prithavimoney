import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Monogram } from './Logo'

const LOADER_KEY = 'prithavi-money-loader-seen'

export function Loader() {
  const reducedMotion = useReducedMotion()
  const [show, setShow] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let seen = false
    try { seen = sessionStorage.getItem(LOADER_KEY) === '1' } catch { /* session storage may be unavailable */ }
    if (seen) { setReady(true); return }
    setShow(true)
    setReady(true)
    const timer = window.setTimeout(() => setShow(false), reducedMotion ? 80 : 850)
    return () => window.clearTimeout(timer)
  }, [reducedMotion])

  const dismiss = () => { try { sessionStorage.setItem(LOADER_KEY, '1') } catch { /* continue without persistence */ } setShow(false) }
  if (!ready) return null

  return <AnimatePresence>{show && <motion.div role="status" aria-label="Loading Prithavi Money" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : .35 }} className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy-950 px-6 text-center">
    <div aria-hidden className="absolute inset-0 finance-grid opacity-40" /><div aria-hidden className="pulse-ring absolute h-56 w-56 rounded-full border border-gold/20" />
    <motion.div initial={reducedMotion ? false : { scale: .85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: .5 }} className="relative"><Monogram className="h-20 w-20" tile /></motion.div>
    <motion.p initial={reducedMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : .15 }} className="relative mt-5 font-serif text-3xl text-ivory">Prithavi<span className="text-gold"> Money</span></motion.p>
    <p className="relative mt-3 max-w-xs text-sm leading-relaxed text-ivory/60">All your financial services under one roof. No “dekhte hain” culture.</p>
    {!reducedMotion && <div className="relative mt-6 h-1 w-40 overflow-hidden rounded-full bg-white/10"><motion.div className="h-full bg-gold" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: .75, ease: 'easeInOut' }} /></div>}
    <button type="button" onClick={dismiss} className="relative mt-8 min-h-11 rounded-full border border-white/20 px-5 py-2 text-sm text-ivory/75 transition hover:border-gold-light hover:text-gold-light">Skip intro</button>
  </motion.div>}</AnimatePresence>
}
