import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { NAV } from '../lib/constants'
import { ALL_SERVICES, SERVICE_GROUPS, serviceForPath, servicePath } from '../lib/services'
import { ConsultButton } from './Button'
import { Logo } from './Logo'

const EASE = [0.22, 1, 0.36, 1] as const
const SPY_IDS = ['home', 'about', 'services', 'contact']
const serviceMenuGroups = SERVICE_GROUPS.map((group) => group.title === 'Business and NRI'
  ? { ...group, services: [...group.services, ...ALL_SERVICES.filter((service) => service.slug === 'uk-us-taxation')] }
  : group)

const normalise = (p: string) => p.replace(/\/$/, '') || '/'

function ServicesMenu({ onNavigate, mobile = false, linkClass, indicator, onHover }: { onNavigate?: () => void; mobile?: boolean; linkClass?: string; indicator?: ReactNode; onHover?: (v: string | null) => void }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const ref = useRef<HTMLLIElement & HTMLDivElement>(null)
  const Root = (mobile ? 'div' : 'li') as 'li'

  useEffect(() => {
    if (!servicesOpen || mobile) return
    const onDown = (event: PointerEvent) => { if (!ref.current?.contains(event.target as Node)) setServicesOpen(false) }
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setServicesOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onKey) }
  }, [servicesOpen, mobile])

  const toggleClasses = mobile
    ? 'flex min-h-14 w-full items-center justify-between border-b border-navy-900/10 py-4 font-serif text-xl text-navy-900'
    : `nav-link inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors ${linkClass}`

  return <Root ref={ref} className={mobile ? '' : 'relative'} onMouseEnter={() => onHover?.('Services')} onMouseLeave={() => onHover?.(null)}>
    <button type="button" aria-expanded={servicesOpen} onClick={() => setServicesOpen((value) => !value)} className={toggleClasses}>
      Services <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`} />
    </button>
    {!mobile && indicator}
    <AnimatePresence>
      {servicesOpen && (mobile ? <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.35, ease: EASE }} className="overflow-hidden pb-4 pl-3">
        {serviceMenuGroups.map((group) => <div key={group.title} className="mt-4">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-deep">{group.title}</p>
          <div className="mt-2 grid grid-cols-1 gap-1 min-[400px]:grid-cols-2 min-[400px]:gap-2">{group.services.map((service) => <a key={service.slug} href={servicePath(service.slug)} onClick={onNavigate} className="flex min-h-11 items-center rounded-lg px-2 py-2 text-sm text-ink/75 active:bg-emerald-soft hover:bg-emerald-soft">{service.title}</a>)}</div>
        </div>)}
      </motion.div> : <motion.div initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8, scale: 0.98 }} transition={{ duration: 0.25, ease: EASE }} className="absolute left-1/2 top-full mt-4 w-[390px] -translate-x-1/2 rounded-2xl border border-navy-900/10 bg-ivory p-4 shadow-lift">
        <a href="/#services" onClick={() => setServicesOpen(false)} className="mb-3 block rounded-xl bg-navy-900 px-4 py-3 text-sm font-medium text-ivory">View all services</a>
        {serviceMenuGroups.map((group) => <div key={group.title} className="border-t border-navy-900/10 py-3">
          <p className="px-2 text-xs font-semibold uppercase tracking-widest text-emerald-deep">{group.title}</p>
          <ul className="mt-1 grid grid-cols-2 gap-1">{group.services.map((service) => <li key={service.slug}><a href={servicePath(service.slug)} onClick={() => setServicesOpen(false)} className="block rounded-lg px-2 py-2 text-xs leading-snug text-ink/75 hover:bg-emerald-soft hover:text-emerald-deep">{service.title}</a></li>)}</ul>
        </div>)}
      </motion.div>)}
    </AnimatePresence>
  </Root>
}

export function Navbar() {
  const path = normalise(window.location.pathname)
  // Pages whose first screen is a dark hero: the bar is transparent with light text until you scroll.
  const darkTop = path === '/' || path === '/about' || Boolean(serviceForPath(path))
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const [spy, setSpy] = useState<string | null>(null)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      // Tuck the bar away when reading downwards, bring it back on any upward scroll.
      if (y > 480 && y > last + 6) setHidden(true)
      else if (y < last - 6 || y <= 480) setHidden(false)
      last = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); html.style.overflow = previous }
  }, [open])

  // Scroll-spy for the one-page home layout.
  useEffect(() => {
    if (path !== '/') return
    const elements = SPY_IDS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setSpy(entry.target.id) })
    }, { rootMargin: '-45% 0px -50% 0px' })
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [path])

  const activeLabel = (() => {
    if (path === '/about') return 'About'
    if (path === '/learn') return 'Learn'
    if (serviceForPath(path)) return 'Services'
    if (path !== '/') return null
    return ({ home: 'Home', about: 'About', services: 'Services', contact: 'Contact' } as Record<string, string>)[spy ?? 'home'] ?? null
  })()
  const highlighted = hovered ?? activeLabel

  const onDark = darkTop && !scrolled && !open
  const linkClass = onDark ? 'text-ivory/80 hover:text-gold-light' : 'text-ink/70 hover:text-emerald-deep'
  const indicator = (label: string) => highlighted === label ? <motion.span layoutId="nav-indicator" aria-hidden transition={{ type: 'spring', stiffness: 420, damping: 34 }} className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full ${onDark ? 'bg-gold-light' : 'bg-gold'}`} /> : null

  return <motion.header initial={{ y: -80, opacity: 0 }} animate={{ y: hidden && !open ? '-100%' : 0, opacity: 1 }} transition={{ duration: 0.45, ease: EASE }} className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${scrolled || open ? 'bg-ivory/90 shadow-[0_1px_0_rgba(10,23,48,.08)] backdrop-blur-xl' : 'bg-transparent'}`}>
    <nav aria-label="Primary" className={`container-x flex items-center justify-between transition-[height] duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
      <a href="/#home" aria-label="Prithavi Money home" className="min-h-11 items-center inline-flex"><Logo light={onDark} /></a>
      <ul className="hidden items-center gap-8 lg:flex" onMouseLeave={() => setHovered(null)}>{NAV.map((item) => item.label === 'Services'
        ? <ServicesMenu key={item.label} linkClass={linkClass} onHover={setHovered} indicator={indicator('Services')} />
        : <li key={item.label} className="relative" onMouseEnter={() => setHovered(item.label)}><a href={item.href} className={`nav-link block py-2 text-sm font-medium transition-colors ${linkClass}`}>{item.label}</a>{indicator(item.label)}</li>)}</ul>
      <div className="hidden lg:block"><ConsultButton variant={onDark ? 'gold' : 'primary'} className="!px-5 !py-2.5 !text-sm">Book Free Consultation</ConsultButton></div>
      <div className="flex items-center gap-2 lg:hidden"><button type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((value) => !value)} className={`flex h-11 w-11 items-center justify-center rounded-full border shadow-sm transition-colors ${onDark ? 'border-white/25 bg-white/10 text-ivory' : 'border-navy-900/10 bg-ivory/70 text-navy-900'}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.span key={open ? 'x' : 'm'} initial={{ rotate: -90, opacity: 0, scale: 0.6 }} animate={{ rotate: 0, opacity: 1, scale: 1 }} exit={{ rotate: 90, opacity: 0, scale: 0.6 }} transition={{ duration: 0.2 }}>{open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</motion.span>
        </AnimatePresence>
      </button></div>
    </nav>
    <AnimatePresence>{open && <motion.div id="mobile-menu" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'calc(100dvh - 4rem)' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-y-auto overscroll-contain bg-ivory pb-[calc(1.5rem+env(safe-area-inset-bottom))] lg:hidden">
      <motion.ul initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }} className="container-x flex flex-col pb-6">{NAV.map((item) => {
        const variants = { hidden: { opacity: 0, x: -18 }, show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: EASE } } }
        return item.label === 'Services'
          ? <motion.li key={item.label} variants={variants}><ServicesMenu mobile onNavigate={() => setOpen(false)} /></motion.li>
          : <motion.li key={item.label} variants={variants}><a href={item.href} onClick={() => setOpen(false)} className={`flex min-h-14 items-center justify-between border-b border-navy-900/10 py-4 font-serif text-xl ${activeLabel === item.label ? 'text-emerald-deep' : 'text-navy-900'}`}>{item.label}{activeLabel === item.label && <span aria-hidden className="h-2 w-2 rounded-full bg-gold" />}</a></motion.li>
      })}
        <motion.li variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }} className="pt-5"><ConsultButton className="w-full">Book Free Consultation</ConsultButton></motion.li>
      </motion.ul>
    </motion.div>}</AnimatePresence>
  </motion.header>
}
