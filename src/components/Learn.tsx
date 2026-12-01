import { BookOpen, CalendarDays } from 'lucide-react'
import { LINKS, ext } from '../lib/constants'
import { Reveal, SectionHeading } from './Reveal'

import { SERVICE_GROUPS, servicePath } from '../lib/services'

const articles = [
  { lang: 'English', title: 'SIP, lumpsum, SWP or STP: what is the difference?', text: 'A simple introduction to four ways people can structure mutual fund investments.' },
  { lang: 'Hindi', title: 'Emergency fund kyun zaroori hai?', text: 'Unexpected expenses ke liye ek practical savings cushion kaise banayein.' },
  { lang: 'Marathi', title: 'आर्थिक नियोजनाची सुरुवात कशी करावी?', text: 'तुमची उद्दिष्टे, कालावधी आणि जोखीम समजून घेण्याचा सोपा मार्ग.' },
]

export function Learn() {
  return (
    <section id="learn" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Learn" title="Clear explanations for everyday money decisions." />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {articles.map((a, i) => <Reveal key={a.title} delay={i * 0.08} className="h-full"><article className="flex h-full flex-col rounded-3xl border border-navy-900/[0.07] bg-white p-7 shadow-soft"><span className="inline-flex w-fit items-center gap-2 rounded-full bg-emerald-soft px-3 py-1 text-xs font-semibold text-emerald-deep"><BookOpen className="h-3.5 w-3.5" aria-hidden />{a.lang}</span><h3 className="mt-6 text-xl text-navy-900">{a.title}</h3><p className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/70">{a.text}</p></article></Reveal>)}
        </div>
        <div className="mt-7 flex flex-wrap items-center gap-4 rounded-3xl bg-gold-soft p-6 text-sm text-navy-900"><CalendarDays className="h-5 w-5 text-emerald-deep" aria-hidden /><span><strong>Due dates and guides:</strong> Due dates can change. Please verify the latest dates on official government portals or ask us before filing.</span><a href={LINKS.incometax} {...ext} className="font-medium text-emerald-deep underline">Income Tax portal</a></div>
        <div className="mt-8 flex flex-wrap gap-2">{[SERVICE_GROUPS[0].services[0], SERVICE_GROUPS[0].services[1], SERVICE_GROUPS[2].services[0]].map((service) => <a key={service.slug} href={servicePath(service.slug)} className="rounded-full border border-emerald-deep/20 px-4 py-2 text-sm font-medium text-emerald-deep hover:bg-emerald-soft">Explore {service.title}</a>)}</div>
      </div>
    </section>
  )
}
