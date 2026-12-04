import { motion } from 'framer-motion'
import { ArrowRight, Info } from 'lucide-react'
import { LINKS, ext } from '../lib/constants'
import { Reveal, SectionHeading } from './Reveal'

const rows = [
  ['20', '₹12,229', '₹58.70L', '₹20 Cr'],
  ['25', '₹23,465', '₹98.55L', '₹20 Cr'],
  ['30', '₹45,242', '₹1.62Cr', '₹20 Cr'],
  ['35', '₹1,00,775', '₹2.90 Cr', '₹20 Cr'],
  ['40', '₹1,74,593', '₹4.19 Cr', '₹20 Cr'],
  ['45', '₹3,59,919', '₹6.47 Cr', '₹20 Cr'],
  ['50', '₹8,10,765', '₹9.72 Cr', '₹20 Cr'],
]

const monthly = rows.map((r) => Number(r[1].replace(/[^\d]/g, '')))
const maxMonthly = Math.max(...monthly)

export function SipReference() {
  return (
    <section id="sip" className="section bg-navy-900 text-ivory">
      <div className="container-x">
        <SectionHeading eyebrow="Illustrative reference" title="Start early. Let time do more of the work." light />
        <Reveal delay={0.1}>
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 sm:mt-12 bg-white/[0.05]">
            <p className="px-5 pt-4 text-[11px] uppercase tracking-widest text-ivory/40 md:hidden">Swipe to see all columns →</p>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[620px] text-left text-sm">
                <caption className="sr-only">Illustrative SIP by age reference table targeting ₹20 crore</caption>
                <thead className="border-b border-white/10 text-xs uppercase tracking-widest text-gold-light">
                  <tr>{['Age', 'Monthly SIP', 'Investment Amount', 'Illustrative Maturity'].map((h) => <th key={h} className="px-5 py-4 font-medium">{h}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-ivory/80">
                  {rows.map((row, r) => <motion.tr key={row[0]} initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '0px 0px -8% 0px' }} transition={{ duration: 0.6, delay: r * 0.07, ease: [0.22, 1, 0.36, 1] }} className="transition-colors hover:bg-white/[0.06]">{row.map((cell, i) => <td key={cell} className={`px-4 py-4 sm:px-5 ${i === 0 ? 'font-serif text-lg text-ivory' : ''}`}>{i === 1 ? <><span className="block">{cell}</span><span aria-hidden className="mt-2 block h-1 w-full max-w-[9rem] overflow-hidden rounded-full bg-white/10"><motion.span className="block h-full origin-left rounded-full bg-gradient-to-r from-emerald-rich to-gold-light" initial={{ scaleX: 0 }} whileInView={{ scaleX: Math.max(monthly[r] / maxMonthly, 0.04) }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.3 + r * 0.07, ease: [0.22, 1, 0.36, 1] }} /></span></> : cell}</td>)}</motion.tr>)}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-5 flex max-w-3xl gap-2 text-sm leading-relaxed text-ivory/60"><Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden />Illustrative example only. Actual returns are market-linked and not guaranteed. Please review scheme-related documents and consult us for a plan suited to your circumstances.</p>
          <a href={LINKS.consult} {...ext} className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-gold-light hover:underline">Discuss your SIP plan <ArrowRight className="h-4 w-4" aria-hidden /></a>
        </Reveal>
      </div>
    </section>
  )
}
