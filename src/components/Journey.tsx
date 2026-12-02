import { Reveal, SectionHeading } from './Reveal'

const steps = [
  { n: '01', title: 'Understand', text: 'Understand your current financial position.' },
  { n: '02', title: 'Define', text: 'Identify your goals and priorities.' },
  { n: '03', title: 'Plan', text: 'Build a strategy around your needs.' },
  { n: '04', title: 'Act', text: 'Put the plan into action with clarity.' },
  { n: '05', title: 'Review', text: 'Review and adapt as your circumstances change.' },
]

// Rising "bar chart" offsets: each step stands taller than the last on desktop.
const rise = ['lg:mt-32', 'lg:mt-24', 'lg:mt-16', 'lg:mt-8', 'lg:mt-0']

export function Journey() {
  return (
    <section className="on-dark section relative overflow-hidden bg-navy-900">
      <div aria-hidden className="finance-grid absolute inset-0" />
      <div aria-hidden className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-emerald-deep/20 blur-[110px]" />
      <div className="container-x relative">
        <SectionHeading dark eyebrow="How We Work" title="Clear ownership from first conversation to next step." intro="We take responsibility for making the process understandable and dependable." />
        <ol className="relative mt-14 grid gap-10 lg:grid-cols-5 lg:items-stretch lg:gap-4">
          <span aria-hidden className="absolute bottom-3 left-[19px] top-3 w-px bg-gradient-to-b from-gold/60 to-gold/10 lg:hidden" />
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`relative pl-14 lg:rounded-2xl lg:border lg:border-t-2 lg:border-white/10 lg:border-t-gold/70 lg:bg-gradient-to-b lg:from-white/[.07] lg:to-white/[.02] lg:p-5 ${rise[i]}`}
            >
              <Reveal delay={i * 0.08}>
                <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-navy-900 text-xs font-semibold tracking-wider text-gold-light lg:static lg:mb-5">
                  {s.n}
                </span>
                <h3 className="text-2xl text-ivory">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-ivory/65">{s.text}</p>
                <span aria-hidden className="mt-5 hidden h-1 rounded-full bg-gradient-to-r from-emerald-rich to-gold-light lg:block" style={{ width: `${(i + 1) * 20}%` }} />
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
