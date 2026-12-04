import { ShieldCheck } from 'lucide-react'
import { Reveal, SectionHeading } from './Reveal'

const items = [
  ['Privacy Policy', 'We use enquiry details only to respond to requests and provide the service discussed. We do not sell personal information.'],
  ['Terms & Conditions', 'Website content is general information, not a promise of returns or a substitute for a formal engagement. Services, documents and charges are confirmed case by case.'],
  ['Disclaimer', 'Market-linked investments involve risk. Past performance is not indicative of future results. Please read all scheme-related documents carefully before investing.'],
  ['Complaint Process', 'Please contact us first with your name, service and concern so we can acknowledge and resolve it. If the matter remains unresolved, we will guide you to the relevant official grievance channel.'],
]

export function Legal() {
  return <section id="legal" className="section bg-ivory-100"><div className="container-x"><SectionHeading eyebrow="Policies & disclosures" title="Important information, kept clear." /><div className="mt-12 grid gap-5 md:grid-cols-2">{items.map(([title, text], i) => <Reveal key={title} delay={i * 0.06}><article id={title.toLowerCase().replace(/ /g, '-')} className="h-full rounded-3xl border border-navy-900/[0.07] bg-white p-7 shadow-soft"><div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-emerald-deep" aria-hidden /><h3 className="text-xl text-navy-900">{title}</h3></div><p className="mt-4 text-[15px] leading-relaxed text-ink/70">{text}</p></article></Reveal>)}</div><p className="mt-8 rounded-2xl border border-gold/30 bg-gold-soft p-5 text-sm font-medium leading-relaxed text-navy-900">Mutual Fund investments are subject to market risks, read all scheme related documents carefully.</p></div></section>
}
