import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

export function Reveal({ children, delay = 0, className = '', direction = 'up' }: { children: ReactNode; delay?: number; className?: string; direction?: 'up' | 'left' | 'right' | 'scale' }) {
  const initial = direction === 'left' ? { opacity: 0, x: -28 } : direction === 'right' ? { opacity: 0, x: 28 } : direction === 'scale' ? { opacity: 0, scale: .94 } : { opacity: 0, y: 24 }
  return <motion.div className={className} initial={initial} whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }} viewport={{ once: true, margin: '-70px' }} transition={{ duration: .75, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', dark = false, light = false }: {
  eyebrow: string; title: string; intro?: string; align?: 'left' | 'center'; dark?: boolean; light?: boolean
}) {
  return (
    <Reveal className={align === 'center' ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl'}>
      <p className={`eyebrow ${dark || light ? '!text-gold-light' : ''}`}>{eyebrow}</p>
      <h2 className={`h2 mt-4 ${dark || light ? '!text-ivory' : ''}`}>{title}</h2>
      {intro && <p className={`lead mt-5 ${dark || light ? '!text-ivory/70' : ''}`}>{intro}</p>}
    </Reveal>
  )
}
