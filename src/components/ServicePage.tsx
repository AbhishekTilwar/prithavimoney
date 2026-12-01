import { ArrowLeft, ArrowRight, CheckCircle2, FileText } from 'lucide-react'
import { Button, ConsultButton } from './Button'
import { CONTACT, LINKS, ext } from '../lib/constants'
import { type Service } from '../lib/services'

export function ServicePage({ service }: { service: Service }) {
  const Icon = service.icon
  const related = service.category
  return (
    <>
      <section className="on-dark relative overflow-hidden bg-navy-900 pb-20 pt-32 sm:pb-24 sm:pt-40">
        <div aria-hidden className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-emerald-deep/25 blur-[100px]" />
        <div className="container-x relative">
          <a href="/#service-details" className="inline-flex items-center gap-2 text-sm text-ivory/70 hover:text-gold-light"><ArrowLeft className="h-4 w-4" aria-hidden />All services</a>
          <div className="mt-10 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-light/30 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold-light"><Icon className="h-4 w-4" aria-hidden />{service.category}</span>
            <h1 className="mt-6 font-serif text-5xl font-normal leading-tight text-ivory sm:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ivory/75">{service.summary}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row"><ConsultButton variant="gold">Enquire about {service.title}</ConsultButton><Button href={LINKS.whatsapp} variant="ghostDark" icon="whatsapp">WhatsApp us</Button></div>
          </div>
        </div>
      </section>
      <main className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-20">
          <div className="space-y-12">
            <section><p className="eyebrow">Who needs it</p><p className="lead mt-4">{service.who}</p></section>
            <section><p className="eyebrow">How it works</p><ol className="mt-5 space-y-4">{service.steps.map((step, i) => <li key={step} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-soft text-sm font-semibold text-emerald-deep">{i + 1}</span><span className="pt-1 text-ink/80">{step}</span></li>)}</ol></section>
            <section><p className="eyebrow">Common questions</p><div className="mt-5 space-y-4">{service.faqs.map((faq) => <article key={faq.q} className="rounded-2xl border border-navy-900/10 p-5"><h2 className="font-sans text-base font-semibold tracking-normal text-navy-900">{faq.q}</h2><p className="mt-2 text-sm leading-relaxed text-ink/70">{faq.a}</p></article>)}</div></section>
          </div>
          <aside className="h-fit rounded-3xl bg-ivory-100 p-7 lg:sticky lg:top-24"><div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep"><FileText className="h-5 w-5" aria-hidden /></div><h2 className="mt-6 font-serif text-2xl text-navy-900">Documents to keep ready</h2><ul className="mt-5 space-y-3">{service.documents.map((document) => <li key={document} className="flex gap-2 text-sm leading-relaxed text-ink/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden />{document}</li>)}</ul><div className="mt-7 border-t border-navy-900/10 pt-6"><p className="text-sm leading-relaxed text-ink/65">Exact requirements vary by case. We will share a tailored checklist during consultation.</p><ConsultButton className="mt-5 w-full">Start an enquiry</ConsultButton></div></aside>
        </div>
      </main>
      <section className="border-t border-navy-900/10 bg-ivory-100 py-14"><div className="container-x flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><p className="eyebrow">Need another service?</p><h2 className="mt-2 font-serif text-2xl text-navy-900">Explore the {related} group.</h2></div><a href="/#service-details" className="inline-flex items-center gap-2 font-medium text-emerald-deep hover:underline">View all services <ArrowRight className="h-4 w-4" aria-hidden /></a></div></section>
      <footer className="bg-navy-950 py-8 text-center text-sm text-ivory/60"><p>{CONTACT.name} · Ulhasnagar, Maharashtra</p><a href={LINKS.maps} {...ext} className="mt-2 inline-block text-gold-light hover:underline">Open office location</a></footer>
    </>
  )
}
