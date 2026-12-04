import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { TrendingUp } from 'lucide-react'
import { useRef, type PointerEvent } from 'react'
import { introOffset } from '../lib/intro'
import { ConsultButton, WhatsAppButton } from './Button'

const words = ['Your', 'Money', 'Deserves', 'a', 'Better', 'Plan.']
const EASE = [0.22, 1, 0.36, 1] as const
const o = introOffset

const particles = [
  { glyph: '₹', left: '8%', size: 'text-3xl', delay: '0s', duration: '12s' },
  { glyph: '%', left: '22%', size: 'text-xl', delay: '3s', duration: '14s' },
  { glyph: '₹', left: '38%', size: 'text-2xl', delay: '6s', duration: '11s' },
  { glyph: '↗', left: '55%', size: 'text-2xl', delay: '1.5s', duration: '13s' },
  { glyph: '₹', left: '72%', size: 'text-4xl', delay: '8s', duration: '15s' },
  { glyph: '%', left: '88%', size: 'text-xl', delay: '4.5s', duration: '12s' },
]

function HeroVisual() {
  const bars = [38, 52, 46, 68, 60, 84, 96]
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 120, damping: 16 })
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [9, -9]), { stiffness: 120, damping: 16 })

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType === 'touch' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    px.set((event.clientX - rect.left) / rect.width - 0.5)
    py.set((event.clientY - rect.top) / rect.height - 0.5)
  }
  const onLeave = () => { px.set(0); py.set(0) }

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className="relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-[460px] [perspective:1100px]" aria-hidden="true">
      <motion.div className="absolute inset-0 rounded-full border border-gold/30" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: o + 0.1, duration: 1.2, ease: EASE }} />
      <div className="absolute inset-8 animate-[spin_40s_linear_infinite] rounded-full border border-dashed border-gold/20" />
      <motion.div style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="absolute inset-0">
        <div className="float-slow absolute inset-0 flex items-center justify-center">
          <div className="w-[78%] rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-lift backdrop-blur-md">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-ivory/60">
              <span>Goal plan</span><span className="text-gold-light">Illustrative</span>
            </div>
            <div className="mt-6 flex h-32 items-end gap-2">
              {bars.map((h, i) => (
                <motion.div
                  key={i}
                  className="flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-emerald-deep/70 to-emerald-rich/30"
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: o + 0.5 + i * 0.08, duration: 0.9, ease: EASE }}
                />
              ))}
            </div>
            <svg viewBox="0 0 300 60" className="mt-[-120px] h-24 w-full overflow-visible">
              <motion.path d="M0 52 C40 50 60 36 100 40 S160 18 200 24 S260 6 300 4" fill="none" stroke="#d9c08f" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: o + 0.9, duration: 1.8, ease: 'easeInOut' }} />
              <motion.circle cx="300" cy="4" r="4" fill="#d9c08f" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: o + 2.6, type: 'spring', stiffness: 300 }} />
              <motion.circle cx="300" cy="4" r="4" fill="none" stroke="#d9c08f" initial={{ scale: 1, opacity: 0 }} animate={{ scale: [1, 3.2], opacity: [0.7, 0] }} transition={{ delay: o + 2.8, duration: 1.8, repeat: Infinity, ease: 'easeOut' }} />
            </svg>
            <div className="mt-6 flex gap-2 text-[11px] text-ivory/70">
              {['Home', 'Education', 'Retirement'].map((t, i) => (
                <motion.span key={t} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: o + 1.6 + i * 0.1 }} className="rounded-full border border-white/15 px-3 py-1">{t}</motion.span>
              ))}
            </div>
          </div>
        </div>
        <motion.div style={{ transform: 'translateZ(60px)' }} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: o + 1.2, duration: 0.8, ease: EASE }} className="absolute -right-4 top-8">
          <div className="float-slow rounded-2xl border border-white/15 bg-navy-800/80 px-4 py-3 text-xs text-ivory/70 shadow-lift backdrop-blur-md" style={{ animationDelay: '-2s' }}><span className="block text-[10px] uppercase tracking-widest text-gold-light">Focus</span><strong className="mt-1 block font-serif text-lg text-ivory">Long-term growth</strong></div>
        </motion.div>
        <motion.div style={{ transform: 'translateZ(80px)' }} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: o + 1.4, duration: 0.8, ease: EASE }} className="absolute -left-2 bottom-10 sm:-left-6">
          <div className="float-slow flex items-center gap-3 rounded-2xl border border-white/15 bg-navy-800/80 px-4 py-3 text-xs text-ivory/70 shadow-lift backdrop-blur-md" style={{ animationDelay: '-5s' }}><span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-deep/80 text-ivory"><TrendingUp className="h-4 w-4" aria-hidden /></span><span><span className="block text-[10px] uppercase tracking-widest text-gold-light">Habit</span><strong className="block font-serif text-base text-ivory">Disciplined investing</strong></span></div>
        </motion.div>
        <motion.div style={{ transform: 'translateZ(100px)' }} initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: o + 1.6, type: 'spring', stiffness: 220, damping: 14 }} className="absolute -right-2 top-28">
          <div className="float-slow flex h-16 w-16 items-center justify-center rounded-full bg-gold/90 font-serif text-2xl text-navy-950 shadow-lift" style={{ animationDelay: '-7s' }}>₹</div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const orbY2 = useTransform(scrollYProgress, [0, 1], [0, -90])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 70])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const visualY = useTransform(scrollYProgress, [0, 1], [0, 120])

  return (
    <section ref={ref} id="home" className="on-dark relative isolate overflow-hidden bg-navy-900 pb-14 pt-28 sm:pb-32 sm:pt-40">
      <div aria-hidden className="absolute inset-0 -z-10 finance-grid [mask-image:linear-gradient(#000_55%,transparent)]">
        <motion.div style={{ y: orbY }} className="absolute -left-32 top-0 h-[480px] w-[480px] rounded-full bg-emerald-deep/25 blur-[120px]" />
        <motion.div style={{ y: orbY2 }} className="absolute -right-24 bottom-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[120px]" />
        <div className="pulse-ring absolute left-[42%] top-24 h-24 w-24 rounded-full border border-gold/30" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[420px] overflow-hidden">
        {particles.map((p, i) => <span key={i} className={`rise-particle ${p.size}`} style={{ left: p.left, animationDelay: p.delay, animationDuration: p.duration }}>{p.glyph}</span>)}
      </div>

      <div className="container-x grid items-center gap-8 sm:gap-14 lg:grid-cols-[1.15fr_1fr]">
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: o + 0.1, duration: 0.7 }} className="absolute left-5 top-24 hidden items-center gap-2 text-[10px] uppercase tracking-[.24em] text-ivory/50 sm:flex lg:left-8"><span className="relative flex h-1.5 w-1.5 rounded-full bg-emerald-rich shadow-[0_0_14px_#13805f]"><span className="absolute inset-0 animate-ping rounded-full bg-emerald-rich" /></span> Planning with purpose</motion.div>
        <motion.div style={{ y: copyY, opacity: copyOpacity }}>
          <motion.p initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: o + 0.2, duration: 0.7 }} className="eyebrow inline-flex items-center gap-3 !text-gold-light">
            <motion.span aria-hidden className="h-px w-10 origin-left bg-gold-light/70" initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: o + 0.3, duration: 0.9, ease: EASE }} />
            Personalized Financial Guidance
          </motion.p>
          <h1 className="mt-5 font-serif text-[2.75rem] font-normal leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
            {words.map((w, i) => (
              <span key={i} className="mr-[0.25em] inline-block overflow-hidden pb-[0.12em] align-bottom">
                <motion.span
                  className={`inline-block ${w === 'Better' || w === 'Plan.' ? 'text-shimmer italic' : ''}`}
                  initial={{ y: '115%', rotate: 4 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ delay: o + 0.25 + i * 0.09, duration: 0.9, ease: EASE }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: o + 0.9, duration: 0.7 }} className="mt-5 max-w-xl text-base leading-relaxed text-ivory/75 sm:mt-7 sm:text-lg">
            Personalized financial guidance designed to help you make confident decisions, build financial discipline, and plan for the future.
          </motion.p>
          <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: o + 1, duration: 0.7 }} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            <span>SIP</span><span aria-hidden className="h-1 w-1 rounded-full bg-gold/60" /><span>Income Tax</span><span aria-hidden className="h-1 w-1 rounded-full bg-gold/60" /><span>GST</span>
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: o + 1.1, duration: 0.7 }} className="mt-7 flex flex-col gap-3 sm:mt-10 sm:flex-row">
            <ConsultButton variant="gold">Book a Free Consultation</ConsultButton>
            <WhatsAppButton variant="ghostDark" className="hidden sm:inline-flex" />
          </motion.div>
        </motion.div>
        <motion.div style={{ y: visualY }}>
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: o + 0.3, duration: 1.1, ease: EASE }}>
            <HeroVisual />
          </motion.div>
        </motion.div>
      </div>

      <motion.a href="#services" aria-label="Scroll to services" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: o + 2 }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ivory/45 transition hover:text-gold-light sm:flex">
        Scroll
        <span className="flex h-9 w-5 justify-center rounded-full border border-current pt-1.5"><span className="scroll-cue-dot h-1.5 w-1 rounded-full bg-current" /></span>
      </motion.a>
    </section>
  )
}
