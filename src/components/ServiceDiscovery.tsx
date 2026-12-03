import { ArrowRight, Building2, FileCheck2, Landmark, LineChart } from 'lucide-react'
import { SERVICE_GROUPS } from '../lib/services'
import { Reveal, SectionHeading } from './Reveal'

const categoryMeta = {
  'Tax and GST': { label: 'Tax & GST', icon: FileCheck2, description: 'Clear support for filing, registrations and compliance.' },
  Business: { label: 'Business Services', icon: Building2, description: 'Practical support for companies, audits and property decisions.' },
  NRI: { label: 'NRI Services', icon: Landmark, description: 'Cross-border tax coordination and guidance for NRIs.' },
  'Invest and Insure': { label: 'Investments & Protection', icon: LineChart, description: 'Build, protect and finance the life you are planning.' },
} as const

type Category = keyof typeof categoryMeta

const groups = [
  { key: 'Tax and GST' as Category, services: SERVICE_GROUPS[0].services },
  { key: 'Business' as Category, services: [
    ...SERVICE_GROUPS[1].services,
    { ...SERVICE_GROUPS[1].services[0], slug: 'pvt-ltd-company-formation', title: 'Pvt. Ltd. Company Formation', summary: 'Set up your company with a clear formation and compliance path.' },
    { ...SERVICE_GROUPS[1].services[0], slug: 'roc-compliance', title: 'ROC Compliance', summary: 'Stay on top of recurring company filings and statutory obligations.' },
  ] },
  { key: 'NRI' as Category, services: [
    { ...SERVICE_GROUPS[1].services[0], slug: 'uk-us-taxation', title: 'UK & US Taxation', summary: 'Coordinate UK and US tax support for individuals and NRIs.' },
  ] },
  { key: 'Invest and Insure' as Category, services: SERVICE_GROUPS[2].services },
]

export function ServiceDiscovery() {
  return (
    <section id="services" className="section bg-ivory-100">
      <div className="container-x">
        <SectionHeading eyebrow="Our services" title="Support for every important money decision." intro="Explore our services by category. Every card connects you directly with the consultation team." />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {groups.map(({ key, services }, groupIndex) => {
            const meta = categoryMeta[key]
            const Icon = meta.icon
            return (
              <Reveal key={key} delay={groupIndex * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-[2rem] border border-navy-900/[0.08] bg-white p-7 shadow-soft transition hover:-translate-y-1 hover:shadow-lift sm:p-8">
                  <div className="flex items-start gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep"><Icon className="h-6 w-6" aria-hidden /></span>
                    <div><p className="eyebrow">Category {groupIndex + 1}</p><h3 className="mt-1 font-serif text-2xl text-navy-900">{meta.label}</h3></div>
                  </div>
                  <p className="mt-5 text-sm leading-relaxed text-ink/65">{meta.description}</p>
                  <ul className="mt-6 grid gap-2.5">
                    {services.map((service) => <li key={service.slug}><a href="/consultation" className="group flex items-center justify-between gap-3 rounded-xl border border-navy-900/[0.07] px-4 py-3 text-sm font-medium text-navy-900 transition hover:border-emerald-deep/30 hover:bg-emerald-soft"><span>{service.title}</span><ArrowRight className="h-4 w-4 shrink-0 text-emerald-deep transition-transform group-hover:translate-x-1" aria-hidden /></a></li>)}
                  </ul>
                  <a href="/consultation" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-emerald-deep hover:underline">Book a consultation <ArrowRight className="h-4 w-4" aria-hidden /></a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
