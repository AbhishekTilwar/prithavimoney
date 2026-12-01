import { Compass, Flag, Hourglass, MessagesSquare, Sparkles, UserRound } from 'lucide-react'
import { Reveal, SectionHeading } from './Reveal'

const items = [
  { icon: UserRound, title: 'Personalized Approach', text: 'Your financial journey is unique. Guidance should be built around your goals.' },
  { icon: Sparkles, title: 'Clarity Over Complexity', text: 'Financial decisions can feel complicated. We focus on making them easier to understand.' },
  { icon: Flag, title: 'Goal-Oriented Thinking', text: 'We focus on the purpose behind your money, not just the numbers.' },
  { icon: Hourglass, title: 'Long-Term Perspective', text: 'Good financial planning is about consistency and discipline over time.' },
  { icon: Compass, title: 'Human Guidance', text: 'Technology can provide information. Personal guidance helps turn information into decisions.' },
  { icon: MessagesSquare, title: 'Transparent Communication', text: 'Clear communication and realistic expectations are at the center of the relationship.' },
]

export function Why() {
  return (
    <section id="why" className="section relative overflow-hidden">
      <span aria-hidden className="rupee-watermark -left-6 top-6 text-[22rem]">₹</span>
      <div className="container-x relative">
        <SectionHeading eyebrow="Why Prithavi" title="Why Choose Prithavi Money?" align="center" />
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <div className="fin-card group relative h-full rounded-3xl border border-navy-900/[0.07] bg-white p-6 shadow-soft">
                  <span aria-hidden className="absolute right-5 top-4 font-serif text-4xl text-navy-900/[0.06] transition-colors group-hover:text-gold/30">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-navy-900 text-gold-light transition-colors group-hover:bg-emerald-deep">
                    <Icon className="h-6 w-6" strokeWidth={1.5} aria-hidden />
                  </span>
                  <h3 className="mt-5 text-xl text-navy-900">{title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink/70">{text}</p>
                  <span aria-hidden className="mt-5 block h-0.5 w-10 rounded-full bg-gold transition-all duration-500 group-hover:w-full" />
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
