import { Compass, Eye, Hourglass, Target, TrendingUp } from 'lucide-react'
import { Stagger, StaggerItem } from './Reveal'

const items = [
  { icon: Compass, label: 'Personalized Guidance' },
  { icon: Target, label: 'Goal-Based Planning' },
  { icon: Eye, label: 'Transparent Approach' },
  { icon: Hourglass, label: 'Long-Term Focus' },
]

const tape = ['SIP', 'Income Tax', 'GST', 'Mutual Funds', 'Health & Term Insurance', 'Home Loans', 'Fixed Deposits & Bonds', 'MCA / ROC', 'Vehicle Insurance', 'Stock Broking']

function TapeItems({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {tape.map((t) => (
        <li key={t} className="flex items-center gap-2 px-6 text-xs font-semibold uppercase tracking-[0.2em] text-ivory/80">
          <TrendingUp className="h-3.5 w-3.5 text-emerald-rich" strokeWidth={2.2} aria-hidden />
          {t}
          <span className="ml-6 h-1 w-1 rounded-full bg-gold/60" aria-hidden />
        </li>
      ))}
    </ul>
  )
}

export function TrustStrip() {
  return (
    <section aria-label="Our services and principles" className="border-b border-navy-900/10 bg-ivory-100">
      <div className="ticker overflow-hidden border-y border-gold/20 bg-navy-950 py-3.5">
        <div className="ticker-track">
          <TapeItems />
          <TapeItems hidden />
        </div>
      </div>
      <Stagger className="container-x hidden gap-3 py-6 sm:grid sm:grid-cols-2 sm:gap-4 sm:py-8 lg:grid-cols-4" stagger={0.08}>
        {items.map(({ icon: Icon, label }) => (
          <StaggerItem key={label}><div className="fin-card group flex h-full flex-col items-center justify-center gap-2 rounded-2xl border border-navy-900/[0.07] bg-white px-3 py-4 text-center text-sm font-medium text-navy-900 shadow-soft sm:flex-row sm:gap-3 sm:text-[15px]">
            <Icon className="h-5 w-5 shrink-0 text-gold transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-125" strokeWidth={1.5} aria-hidden />
            {label}
          </div></StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
