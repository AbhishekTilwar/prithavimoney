import { ArrowRight, BriefcaseBusiness, LineChart } from 'lucide-react'
import { ALL_SERVICES, servicePath } from '../lib/services'
import { motion } from 'framer-motion'
import { GlowCard, Reveal, SectionHeading } from './Reveal'

const groups = [
  {
    label: 'Tax & Business',
    icon: BriefcaseBusiness,
    description: 'Practical tax, compliance and business support for individuals, NRIs and organisations.',
    services: ALL_SERVICES.filter((service) => service.category !== 'Invest and Insure'),
  },
  {
    label: 'Investments & Protection',
    icon: LineChart,
    description: 'Build, protect and finance the life you are planning.',
    services: ALL_SERVICES.filter((service) => service.category === 'Invest and Insure'),
  },
]

export function ServiceDiscovery() {
  return (
    <section id="services" className="section bg-ivory-100">
      <div className="container-x">
        <SectionHeading eyebrow="Our services" title="Support for every important money decision." intro="Explore tax and business support alongside investing, protection and borrowing—all in two clear categories." />
        <Reveal blur={false} className="mt-8 sm:mt-12"><div className="snap-row sm:grid-cols-2">
          {groups.map(({ label, icon: Icon, description, services }, groupIndex) => {
            return (
              <div key={label} className="h-full">
                <GlowCard as="article" className="group/card flex h-full flex-col rounded-[2rem] border border-navy-900/[0.08] bg-white p-5 shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep transition duration-500 group-hover/card:rotate-[8deg] group-hover/card:scale-110 group-hover/card:bg-navy-900 group-hover/card:text-gold-light"><Icon className="h-6 w-6" aria-hidden /></span>
                    <div><p className="eyebrow">Category {groupIndex + 1}</p><h3 className="mt-1 font-serif text-2xl text-navy-900">{label}</h3></div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-ink/65">{description}</p>
                  <ul className="mt-5 grid gap-2 sm:mt-6 sm:grid-cols-2 sm:gap-2.5">
                    {services.map((service, i) => <motion.li key={service.slug} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.5, delay: 0.15 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}><a href={servicePath(service.slug)} className="group flex min-h-11 items-center justify-between gap-3 rounded-xl border border-navy-900/[0.07] px-4 py-3 text-sm font-medium text-navy-900 transition hover:border-emerald-deep/30 hover:bg-emerald-soft"><span>{service.title}</span><ArrowRight className="h-4 w-4 shrink-0 text-emerald-deep transition-transform group-hover:translate-x-1" aria-hidden /></a></motion.li>)}
                  </ul>
                  <a href="/consultation" className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-sm font-semibold text-emerald-deep hover:underline">Book a consultation <ArrowRight className="h-4 w-4" aria-hidden /></a>
                </GlowCard>
              </div>
            )
          })}
        </div>
        <p className="mt-1 text-center text-[11px] uppercase tracking-widest text-ink/40 sm:hidden">Swipe for more categories →</p>
        </Reveal>
      </div>
    </section>
  )
}
