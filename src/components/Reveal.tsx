import { animate, motion, useInView, useReducedMotion, type Variants } from 'framer-motion'
import { useEffect, useRef, useState, type ElementType, type PointerEvent, type ReactNode } from 'react'

const EASE = [0.22, 1, 0.36, 1] as const

type Direction = 'up' | 'down' | 'left' | 'right' | 'scale'

const offsets: Record<Direction, { x?: number; y?: number; scale?: number }> = {
  up: { y: 32 },
  down: { y: -32 },
  left: { x: -40 },
  right: { x: 40 },
  scale: { scale: 0.92 },
}

/** Fades, slides and un-blurs content as it scrolls into view (once). */
export function Reveal({ children, delay = 0, className = '', direction = 'up', blur = true }: { children: ReactNode; delay?: number; className?: string; direction?: Direction; blur?: boolean }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, filter: blur ? 'blur(8px)' : 'blur(0px)', ...offsets[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

const containerVariants = (stagger: number, delayChildren: number): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: stagger, delayChildren } },
})

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: EASE } },
}

/** Parent that reveals its `StaggerItem` children one after another when scrolled into view. */
export function Stagger({ children, className = '', as = 'div', stagger = 0.09, delay = 0 }: { children: ReactNode; className?: string; as?: 'div' | 'ul' | 'ol'; stagger?: number; delay?: number }) {
  const Tag = motion[as]
  return (
    <Tag className={className} variants={containerVariants(stagger, delay)} initial="hidden" whileInView="show" viewport={{ once: true, margin: '0px 0px -10% 0px' }}>
      {children}
    </Tag>
  )
}

export function StaggerItem({ children, className = '', as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'li' | 'article' }) {
  const Tag = motion[as]
  return <Tag className={className} variants={itemVariants}>{children}</Tag>
}

/**
 * Counts up to a figure like "3,000+" or "₹20 Cr" when it scrolls into view.
 * Non-numeric text is kept as-is, so it is safe to use for any stat.
 */
export function CountUp({ value, className = '', duration = 1.8 }: { value: string; className?: string; duration?: number }) {
  const match = value.match(/^(\D*)(\d[\d,]*(?:\.\d+)?)(.*)$/)
  const reduced = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [display, setDisplay] = useState(() => (match && !reduced ? '0' : match?.[2] ?? ''))

  useEffect(() => {
    if (!match || reduced || !inView) return
    const target = parseFloat(match[2].replace(/,/g, ''))
    const decimals = match[2].includes('.') ? match[2].split('.')[1].length : 0
    const format = (n: number) => n.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })
    const controls = animate(0, target, { duration, ease: EASE, onUpdate: (v) => setDisplay(format(v)), onComplete: () => setDisplay(match[2]) })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, reduced, value])

  if (!match) return <span className={className}>{value}</span>
  return <span ref={ref} className={className} aria-label={value}><span aria-hidden>{match[1]}{display}{match[3]}</span></span>
}

/** Card with a soft highlight that follows the pointer. Pair with the `.glow` class in index.css. */
export function GlowCard({ children, className = '', as = 'div' }: { children: ReactNode; className?: string; as?: ElementType }) {
  const Tag = as
  const onMove = (event: PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }
  return <Tag onPointerMove={onMove} className={`glow ${className}`}>{children}</Tag>
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', dark = false, light = false }: {
  eyebrow: string; title: string; intro?: string; align?: 'left' | 'center'; dark?: boolean; light?: boolean
}) {
  const onDark = dark || light
  const center = align === 'center'
  return (
    <Reveal className={center ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow inline-flex items-center gap-3 ${onDark ? '!text-gold-light' : ''}`}>
        <motion.span aria-hidden className={`h-px w-8 origin-left ${onDark ? 'bg-gold-light/70' : 'bg-gold'}`} initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2, ease: EASE }} />
        {eyebrow}
      </p>
      <h2 className={`h2 mt-4 ${onDark ? '!text-ivory' : ''}`}>{title}</h2>
      {intro && <p className={`lead mt-5 ${onDark ? '!text-ivory/70' : ''}`}>{intro}</p>}
    </Reveal>
  )
}
