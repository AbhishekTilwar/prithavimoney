import { motion } from 'framer-motion'
import { ArrowRight, BriefcaseBusiness, Building2, ShieldCheck } from 'lucide-react'
import { Reveal, SectionHeading } from './Reveal'
import { SERVICE_GROUPS, servicePath } from '../lib/services'

const categoryIcons = { 'Tax and GST': BriefcaseBusiness, 'Business and NRI': Building2, 'Invest and Insure': ShieldCheck }

export function Services() {
  return (
    <section id="services" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Services" title="Three clear ways we can help." intro="From tax and compliance to investing and protection, explore the service that fits your next step." />
        <section id="service-details" className="mt-14 space-y-14">
          {SERVICE_GROUPS.map((group, groupIndex) => {
            const CategoryIcon = categoryIcons[group.title]
            return <section key={group.title} id={group.title.toLowerCase().replace(/ /g, '-')} aria-labelledby={`group-${groupIndex}`}>
              <div className="flex items-start gap-4"><span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-navy-900 text-gold-light"><CategoryIcon className="h-5 w-5" aria-hidden /></span><div><h3 id={`group-${groupIndex}`} className="font-serif text-3xl text-navy-900">{group.title}</h3><p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/70">{group.description}</p></div></div>
              <ul className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{group.services.map((service, i) => { const Icon = service.icon; return <li key={service.slug}><Reveal delay={(i % 3) * .06} className="h-full"><motion.a href={servicePath(service.slug)} whileHover={{ y: -5 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }} className="group flex h-full flex-col rounded-3xl border border-navy-900/[0.07] bg-white p-6 shadow-soft transition-shadow hover:shadow-lift"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep group-hover:bg-navy-900 group-hover:text-gold-light"><Icon className="h-5 w-5" aria-hidden /></span><h4 className="mt-5 font-serif text-xl text-navy-900">{service.title}</h4><p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{service.summary}</p><span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-deep">View service <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden /></span></motion.a></Reveal></li> })}</ul>
            </section>
          })}
        </section>
      </div>
    </section>
  )
}
