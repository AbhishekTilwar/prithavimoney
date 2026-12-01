import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ImagePlus, Megaphone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Reveal } from './Reveal'

export interface Advertisement {
  src: string
  alt: string
  label: string
  title: string
  text: string
  href?: string
}

export const advertisements: Advertisement[] = [
  { src: '/ads/ad-1.jpg', alt: 'Featured financial update', label: 'Featured update', title: 'Share your latest financial offer', text: 'Use this space for a campaign, seasonal message, or client announcement.' },
  { src: '/ads/ad-2.jpg', alt: 'Financial education creative', label: 'Client education', title: 'Make important money topics easy to understand', text: 'Add an educational visual about tax, investing, insurance, or planning.' },
  { src: '/ads/ad-3.jpg', alt: 'Prithavi Money consultation creative', label: 'Connect with us', title: 'Turn attention into a conversation', text: 'Promote consultations, events, or a service you want clients to discover.' },
  { src: '/ads/ad-4.jpg', alt: 'Prithavi Money financial services creative', label: 'Financial services', title: 'Financial support under one roof', text: 'Explore practical support for your next financial decision.' },
]

function AdImage({ ad }: { ad: Advertisement }) {
  const [failed, setFailed] = useState(false)
  return <div className="relative flex aspect-[1/1.5] items-center justify-center overflow-hidden bg-gradient-to-br from-navy-900 via-navy-800 to-emerald-deep">
    {!failed && <img src={ad.src} alt={ad.alt} loading="lazy" className="absolute inset-0 h-full w-full object-contain p-2 transition duration-700 group-hover:scale-[1.02]" onError={() => setFailed(true)} />}
    {failed && <div className="relative flex flex-col items-center px-6 text-center text-ivory/80"><ImagePlus className="h-8 w-8 text-gold-light" strokeWidth={1.4} aria-hidden /><span className="mt-3 text-xs font-semibold uppercase tracking-[.2em]">Add advertisement image</span></div>}
    <div aria-hidden className="absolute -right-10 -top-10 h-32 w-32 rounded-full border border-gold-light/20" /><div aria-hidden className="absolute -bottom-16 -left-10 h-40 w-40 rounded-full border border-emerald-rich/30" />
  </div>
}

function AdCard({ ad }: { ad: Advertisement }) {
  const image = <AdImage ad={ad} />
  return ad.href ? <a href={ad.href} aria-label={ad.alt} className="block">{image}</a> : image
}

export function AdvertisementSection({ items = advertisements }: { items?: Advertisement[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStart = useRef<number | null>(null)
  const carousel = items.length > 3
  const next = () => setActive((current) => (current + 1) % items.length)
  const previous = () => setActive((current) => (current - 1 + items.length) % items.length)

  useEffect(() => {
    if (!carousel || paused) return
    const timer = window.setInterval(next, 4500)
    return () => window.clearInterval(timer)
  }, [carousel, paused, items.length])

  useEffect(() => {
    if (!carousel) return
    const onKey = (event: KeyboardEvent) => { if (event.key === 'ArrowLeft') previous(); if (event.key === 'ArrowRight') next() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [carousel, items.length])

  return <section id="advertisements" className="section bg-navy-950 text-ivory">
    <div className="container-x">
      <Reveal direction="left"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div className="max-w-2xl"><p className="eyebrow !text-gold-light">Client spotlight</p><h2 className="mt-4 font-serif text-3xl leading-tight text-ivory sm:text-4xl lg:text-[2.75rem]">Your message deserves a place in the spotlight.</h2><p className="mt-4 text-base leading-relaxed text-ivory/65 sm:text-lg">Use these flexible spaces for advertisements, announcements, festival greetings, offers, or educational campaigns.</p></div><span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium uppercase tracking-widest text-ivory/65"><Megaphone className="h-4 w-4 text-gold-light" aria-hidden /> Featured on home</span></div></Reveal>
      {carousel ? <div className="relative mt-12" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onTouchStart={(event) => { touchStart.current = event.touches[0].clientX }} onTouchEnd={(event) => { if (touchStart.current === null) return; const delta = event.changedTouches[0].clientX - touchStart.current; if (Math.abs(delta) > 40) delta < 0 ? next() : previous(); touchStart.current = null }} tabIndex={0} aria-roledescription="carousel" aria-label="Advertisement carousel">
        <div className="ad-viewport overflow-hidden rounded-3xl"><motion.div className="ad-track flex" animate={{ x: `calc(-${active} * (100% / var(--cards-visible)))` }} transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}>{[...items, ...items].map((ad, index) => <article key={`${ad.src}-${index}`} className="group w-full shrink-0 basis-full px-2 md:basis-1/2 lg:basis-1/3"><div className="finance-card overflow-hidden rounded-3xl border border-white/10 bg-white/[.06] shadow-lift"><AdCard ad={ad} /></div></article>)}</motion.div></div>
        <button type="button" onClick={previous} aria-label="Previous advertisement" className="absolute left-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-950/90 text-ivory shadow-lg backdrop-blur transition hover:border-gold-light hover:text-gold-light"><ArrowLeft className="h-5 w-5" /></button><button type="button" onClick={next} aria-label="Next advertisement" className="absolute right-0 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-navy-950/90 text-ivory shadow-lg backdrop-blur transition hover:border-gold-light hover:text-gold-light"><ArrowRight className="h-5 w-5" /></button>
        <div className="mt-5 flex justify-center gap-2">{items.map((item, index) => <button key={item.src} type="button" onClick={() => setActive(index)} aria-label={`Show advertisement ${index + 1}`} aria-current={index === active} className={`min-h-11 min-w-11 rounded-full p-4 transition-all before:block before:h-2.5 before:rounded-full ${index === active ? 'before:w-8 before:bg-gold-light' : 'before:w-2.5 before:bg-white/30 hover:before:bg-white/60'}`} />)}</div>
      </div> : <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((ad, index) => <Reveal key={ad.src} delay={index * .1} direction={index === 0 ? 'left' : index === 2 ? 'right' : 'up'}><motion.article whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 280, damping: 22 }} className="finance-card group overflow-hidden rounded-3xl border border-white/10 bg-white/[.06] shadow-lift"><AdCard ad={ad} /></motion.article></Reveal>)}</div>}
    </div>
  </section>
}
