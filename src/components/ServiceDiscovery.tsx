import { ArrowRight, BriefcaseBusiness, Building2, ShieldCheck } from 'lucide-react'
import { SERVICE_GROUPS, servicePath } from '../lib/services'
import { Reveal } from './Reveal'

const icons = { 'Tax and GST': BriefcaseBusiness, 'Business and NRI': Building2, 'Invest and Insure': ShieldCheck }

export function ServiceDiscovery() {
  return (
    <section className="section bg-ivory-100">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Find your next step</p>
          <h2 className="h2 mt-4">Everything you need, organized simply.</h2>
          <p className="lead mt-5 max-w-2xl">Explore our three service groups or jump directly to a dedicated service page.</p>
        </Reveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {SERVICE_GROUPS.map((group, i) => {
            const Icon = icons[group.title]
            return (
              <Reveal key={group.title} delay={i * 0.08}>
                <div className="fin-card relative h-full rounded-3xl border border-navy-900/[0.07] bg-white p-6 pt-7 shadow-soft">
                  <span aria-hidden className="absolute inset-x-6 top-0 h-1 rounded-b-full bg-gradient-to-r from-emerald-rich via-gold to-gold-light" />
                  <div className="flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-navy-900 text-gold-light"><Icon className="h-5 w-5" /></span><h3 className="font-serif text-xl text-navy-900">{group.title}</h3></div>
                  <ul className="mt-5 space-y-2">
                    {group.services.map((service) => <li key={service.slug}><a href={servicePath(service.slug)} className="group flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm text-ink/75 hover:bg-emerald-soft hover:text-emerald-deep">{service.title}<ArrowRight className="h-4 w-4 opacity-50 transition-transform group-hover:translate-x-1" /></a></li>)}
                  </ul>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
