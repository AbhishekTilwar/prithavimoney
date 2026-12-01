import { MapPin } from 'lucide-react'
import { ConsultButton } from './Button'
import { GraphMotif } from './GraphMotif'
import { Reveal } from './Reveal'
import { servicePath } from '../lib/services'

export function About() {
  return (
    <section id="about" className="section relative overflow-hidden">
      <div aria-hidden className="finance-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_70%)]" />
      <span aria-hidden className="rupee-watermark -bottom-10 -left-4 text-[20rem]">₹</span>
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <p className="eyebrow">About Prithavi Money</p>
          <h2 className="h2 mt-4">More Than Money. It&rsquo;s About Your Future.</h2>
          <div className="mt-5 space-y-3 text-sm leading-relaxed text-ink/70 sm:text-[15px]">
            <p>Financial planning isn&rsquo;t just about numbers. It&rsquo;s knowing where you are today, where you want to go, and the clear path between the two.</p>
            <p>Whether you&rsquo;re starting to invest or planning for major goals, every plan is built around you.</p>
            <p><strong className="font-semibold text-navy-900">All your financial services under one roof.</strong> In an emergency, one call is enough. No “dekhte hain” approach, just the best experience for every client.</p>
          </div>
          <div className="mt-8"><ConsultButton /></div>
          <a href={servicePath('mca-roc-audits')} className="mt-4 inline-flex text-sm font-medium text-emerald-deep hover:underline">Explore business and NRI services →</a>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative overflow-hidden rounded-[2rem] bg-navy-900 p-8 text-ivory shadow-lift sm:p-10" aria-hidden="true">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-gold/30" />
            <div className="absolute -right-6 -top-6 h-36 w-36 rounded-full border border-gold/20" />
            <p className="text-xs uppercase tracking-[0.22em] text-gold-light">Today &rarr; Tomorrow</p>
            <p className="mt-10 max-w-[14ch] font-serif text-3xl leading-tight sm:text-4xl">A clear path between <span className="italic text-gold-light">here</span> and <span className="italic text-gold-light">there</span>.</p>
            <div className="relative mt-10">
              <GraphMotif className="h-24 w-full" />
              <span className="absolute bottom-1 left-0 h-3 w-3 rounded-full border-2 border-gold-light bg-navy-900" />
              <span className="pulse-ring absolute right-0 top-0 h-4 w-4 rounded-full bg-gold-light shadow-[0_0_18px_#d9c08f]" />
            </div>
            <div className="mt-2 flex justify-between text-[11px] uppercase tracking-widest text-ivory/50"><span>Where you are</span><span>Where you want to be</span></div>
          </div>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-deep/20 bg-emerald-soft px-4 py-2 text-sm font-medium text-emerald-deep">
            <MapPin className="h-4 w-4" aria-hidden /> Based in Ulhasnagar, Maharashtra
          </p>
        </Reveal>
      </div>
    </section>
  )
}
