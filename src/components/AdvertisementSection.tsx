import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { LINKS } from '../lib/constants'
import { Reveal, SectionHeading } from './Reveal'

const spotlights = [
  { src: '/ads/ad-1.jpg', alt: 'Income tax slab (New) image', title: 'Income Tax Slab (New)', text: 'Updated income tax slabs with detailed breakdown of tax rates and deductions.' },
  { src: '/ads/ad-2.jpg', alt: 'Income tax slab (Old) image', title: 'Income Tax Slab (Old)', text: 'Previous year income tax slabs for reference and comparison.' },
  { src: '/ads/ad-3.jpg', alt: 'SIP and step-up SIP investment plans image', title: 'SIP & Step-up SIP', text: 'Systematic Investment Plans with automatic step-up options to grow your wealth faster.' },
  { src: '/ads/ad-4.jpg', alt: 'GST registration process and requirements image', title: 'GST Registration', text: 'Complete guide to GST registration, compliance and filing for businesses.' },
  { src: '/ads/ad-5.jpg', alt: 'Mediclaim insurance coverage and benefits image', title: 'Mediclaim Insurance', text: 'Comprehensive health insurance coverage with zero sub-limits on room rent.' },
]

const INTERVAL_MS = 5000
const TICK_MS = 50

export function AdvertisementSection() {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const inView = useInView(sectionRef, { amount: 0.35 })
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [progress, setProgress] = useState(0)
  const [userPaused, setUserPaused] = useState(false)
  const [holding, setHolding] = useState(false)

  const autoplay = !reduced && !userPaused && !holding && inView
  const go = useCallback((next: number, dir?: number) => {
    const target = (next + spotlights.length) % spotlights.length
    setDirection(dir ?? (target >= index ? 1 : -1))
    setIndex(target)
    setProgress(0)
  }, [index])
  const step = useCallback((dir: number) => go(index + dir, dir), [go, index])

  // One ticking clock drives both the progress bar and the auto-advance.
  useEffect(() => {
    if (!autoplay) return
    const timer = window.setInterval(() => {
      setProgress((p) => {
        const next = p + (TICK_MS / INTERVAL_MS) * 100
        if (next >= 100) {
          setDirection(1)
          setIndex((i) => (i + 1) % spotlights.length)
          return 0
        }
        return next
      })
    }, TICK_MS)
    return () => window.clearInterval(timer)
  }, [autoplay])

  const item = spotlights[index]

  return (
    <section ref={sectionRef} id="client-spotlight" className="section overflow-hidden bg-navy-950 text-ivory">
      <div className="container-x">
        <SectionHeading eyebrow="Spotlight" title="Offers and guidance worth a look." intro="A closer look at our services and helpful financial information." light />

        <Reveal delay={0.1} className="mt-8 sm:mt-12">
          <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,26rem)_1fr] lg:gap-14">
            {/* Stage: one image at a time, shown whole on a soft blurred backdrop of itself */}
            <div
              className="relative mx-auto w-full max-w-[22rem] lg:max-w-none"
              onPointerEnter={(e) => e.pointerType === 'mouse' && setHolding(true)}
              onPointerLeave={() => setHolding(false)}
              onFocus={() => setHolding(true)}
              onBlur={() => setHolding(false)}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/10 bg-navy-900 shadow-lift sm:rounded-[2rem]" role="group" aria-roledescription="carousel" aria-label="Spotlight slides" aria-live={autoplay ? 'off' : 'polite'}>
                <AnimatePresence initial={false} custom={direction}>
                  <motion.a
                    key={item.src}
                    href={item.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${item.title} image full size`}
                    custom={direction}
                    variants={{
                      enter: (d: number) => ({ opacity: 0, x: d * 60, scale: 0.97 }),
                      center: { opacity: 1, x: 0, scale: 1 },
                      exit: (d: number) => ({ opacity: 0, x: d * -60, scale: 0.97 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.25}
                    onDragStart={() => setHolding(true)}
                    onDragEnd={(_, info) => { setHolding(false); if (Math.abs(info.offset.x) > 60) step(info.offset.x < 0 ? 1 : -1) }}
                    className="group absolute inset-0 block touch-pan-y"
                  >
                    <img src={item.src} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-2xl" draggable={false} />
                    <img src={item.src} alt={item.alt} draggable={false} className="relative h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.02] sm:p-4" />
                  </motion.a>
                </AnimatePresence>
                <span aria-hidden className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium tabular-nums text-ivory backdrop-blur">{index + 1} / {spotlights.length}</span>
              </div>
            </div>

            {/* Details + navigation */}
            <div>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={item.src} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }} className="text-center lg:text-left">
                  <h3 className="font-serif text-2xl text-ivory sm:text-3xl">{item.title}</h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ivory/65 sm:text-base lg:mx-0">{item.text}</p>
                </motion.div>
              </AnimatePresence>

              {/* Segmented progress: tap a segment to jump */}
              <div className="mt-5 flex items-center gap-1.5 sm:gap-2" role="group" aria-label="Choose spotlight">
                {spotlights.map((s, i) => (
                  <button key={s.src} type="button" aria-label={`Show ${s.title}`} aria-current={i === index} onClick={() => go(i)} className="group/seg flex h-6 flex-1 items-center">
                    <span className="relative h-1 w-full overflow-hidden rounded-full bg-white/15 transition-all group-hover/seg:h-1.5">
                      <span className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-emerald-rich to-gold-light" style={{ width: i < index ? '100%' : i === index ? `${reduced || userPaused ? 100 : progress}%` : '0%' }} />
                    </span>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <button type="button" aria-label="Previous spotlight" onClick={() => step(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-gold-light hover:text-gold-light active:scale-95"><ArrowLeft className="h-5 w-5" /></button>
                <button type="button" aria-label={userPaused ? 'Play slideshow' : 'Pause slideshow'} onClick={() => setUserPaused((v) => !v)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-gold-light hover:text-gold-light active:scale-95">{userPaused ? <Play className="h-4 w-4 fill-current" /> : <Pause className="h-4 w-4 fill-current" />}</button>
                <button type="button" aria-label="Next spotlight" onClick={() => step(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 transition hover:border-gold-light hover:text-gold-light active:scale-95"><ArrowRight className="h-5 w-5" /></button>
                <a href={LINKS.consult} className="ml-1 inline-flex min-h-11 items-center gap-2 rounded-full bg-gold px-5 text-sm font-semibold text-navy-950 transition hover:bg-gold-light">Enquire now <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
