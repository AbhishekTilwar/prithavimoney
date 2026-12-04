import { motion } from 'framer-motion'
import { ArrowUpRight, PenLine, Quote, Star } from 'lucide-react'
import { useState } from 'react'
import reviewsData from '../../reviews.json'
import { LINKS, ext } from '../lib/constants'
import { GlowCard, Reveal } from './Reveal'

type Review = (typeof reviewsData.reviews)[number]

function ReviewCard({ review, index }: { review: Review; index: number }) {
  const [expanded, setExpanded] = useState(false)
  const long = review.review.length > 170
  return (
    <GlowCard as="article" className="fin-card relative flex h-full flex-col overflow-hidden rounded-3xl border border-navy-900/10 bg-white p-5 shadow-soft sm:p-7">
      <Quote aria-hidden className="absolute -bottom-3 -right-1 h-16 w-16 text-gold/15 sm:h-20 sm:w-20" />
      <div className="relative flex items-center justify-between">
        <span className="flex gap-0.5 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>{Array.from({ length: review.rating }, (_, star) => <motion.span key={star} initial={{ opacity: 0, scale: 0, rotate: -40 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 + index * 0.1 + star * 0.07, type: 'spring', stiffness: 300, damping: 14 }}><Star className="h-4 w-4 fill-current" aria-hidden /></motion.span>)}</span>
        <span className="text-xs text-ink/45">{review.time}</span>
      </div>
      <div className="relative mt-4 flex-1">
        <p className={`text-sm leading-relaxed text-ink/75 ${expanded ? '' : 'line-clamp-mobile-5'}`}>&ldquo;{review.review}&rdquo;</p>
        {long && <button type="button" onClick={() => setExpanded((v) => !v)} aria-expanded={expanded} className="mt-1 min-h-9 text-xs font-semibold text-emerald-deep sm:hidden">{expanded ? 'Show less' : 'Read more'}</button>}
      </div>
      <div className="relative mt-4 flex items-center gap-3 border-t border-navy-900/10 pt-4">
        <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy-900 font-serif text-sm text-gold-light">{review.name.charAt(0)}</span>
        <div className="min-w-0"><p className="truncate text-sm font-semibold text-navy-900">{review.name}</p><p className="truncate text-xs text-emerald-deep">{review.service}</p></div>
      </div>
    </GlowCard>
  )
}

export function ReviewsSection() {
  const reviews = reviewsData.reviews.slice(0, 3)

  return <section className="section bg-ivory-100">
    <div className="container-x">
      <Reveal className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="max-w-2xl"><p className="eyebrow">Client reviews</p><h2 className="mt-3 font-serif text-3xl leading-tight text-navy-900 sm:text-5xl">{reviewsData.section_title}</h2><p className="mt-3 text-sm leading-relaxed text-ink/70 sm:mt-4 sm:text-base">{reviewsData.section_subtitle}</p></div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
          <a href={LINKS.writeReview} {...ext} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-navy-900 px-4 py-3 text-[13px] font-semibold text-ivory transition hover:bg-emerald-deep sm:px-5 sm:text-sm"><PenLine className="h-4 w-4" aria-hidden />Write a review</a>
          <a href={LINKS.googleReviews} {...ext} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy-900/15 bg-white px-4 py-3 text-[13px] font-semibold text-navy-900 transition hover:border-emerald-deep/40 hover:text-emerald-deep sm:px-5 sm:text-sm">See more <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
        </div>
      </Reveal>
      <Reveal blur={false} delay={0.1} className="mt-6 sm:mt-9">
        <div className="snap-row [--snap-w:86%] md:grid-cols-3">
          {reviews.map((review, index) => <div key={`${review.name}-${review.service}`} className="h-full"><ReviewCard review={review} index={index} /></div>)}
        </div>
      </Reveal>
    </div>
  </section>
}
