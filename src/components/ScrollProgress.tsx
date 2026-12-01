import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin "growth line" that fills as the visitor scrolls the page. Decorative only. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-emerald-rich via-gold to-gold-light"
    />
  )
}
