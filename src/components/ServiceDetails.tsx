import { ArrowRight, CheckCircle2 } from 'lucide-react'
import { LINKS, ext } from '../lib/constants'
import { Reveal, SectionHeading } from './Reveal'

const groups = [
  { title: 'Tax & GST', services: ['Income Tax Returns (ITR)', 'GST returns, notices and appeals', 'MCA / ROC compliances', 'Company, Trust & Society work'] },
  { title: 'Business & NRI', services: ['Business and NRI tax consultancy', 'Loans and Credit Basket / CIBIL guidance', 'Stock audits', 'Real estate buying and selling (commission basis; no rentals)'] },
  { title: 'Invest & Insure', services: ['Mutual Funds: SIP, Lumpsum, SWP and STP', 'Health & Term Insurance', 'Vehicle Insurance: two-wheeler, four-wheeler, trucks and buses', 'Fixed Deposits, Bonds and Stock Broking'] },
]

const process = ['Share your requirement and basic documents', 'We review the situation and explain suitable options', 'We prepare, file or coordinate the next steps', 'You receive updates and ongoing support']

export function ServiceDetails() {
  return <section id="service-details" className="section"><div className="container-x"><SectionHeading eyebrow="Services" title="One roof for the work that keeps your finances moving." /><div className="mt-12 grid gap-5 lg:grid-cols-3">{groups.map((g, i) => <Reveal key={g.title} delay={i * 0.08}><article className="h-full rounded-3xl border border-navy-900/[0.07] bg-white p-7 shadow-soft"><p className="eyebrow">Group {i + 1}</p><h3 className="mt-3 text-2xl text-navy-900">{g.title}</h3><ul className="mt-6 space-y-3">{g.services.map(s => <li key={s} className="flex gap-2 text-[15px] leading-relaxed text-ink/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden />{s}</li>)}</ul><a href={LINKS.consult} {...ext} className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-emerald-deep hover:underline">Ask about this service <ArrowRight className="h-4 w-4" aria-hidden /></a></article></Reveal>)}</div><div className="mt-16 grid gap-10 rounded-[2rem] bg-emerald-soft p-8 sm:p-10 lg:grid-cols-[.8fr_1.2fr] lg:items-center"><div><p className="eyebrow">Every individual service includes</p><h3 className="mt-3 font-serif text-3xl text-navy-900">A clear next step, not a maze of paperwork.</h3></div><ol className="grid gap-4 sm:grid-cols-2">{process.map((p, i) => <li key={p} className="flex gap-3 text-[15px] text-ink/80"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-ivory">{i + 1}</span>{p}</li>)}</ol></div><p className="mt-6 text-sm leading-relaxed text-ink/60">Documents required, FAQs and exact scope vary by service and case. We will share a tailored checklist during consultation.</p></div></section>
}
