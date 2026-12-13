import { MapPin } from 'lucide-react'
import { ConsultButton } from './Button'
import { GraphMotif } from './GraphMotif'
import { CountUp, Reveal, Stagger, StaggerItem } from './Reveal'

const stats = [
  ['500+', 'income tax clients'],
  ['3,000+', 'returns filed'],
  ['50+', 'monthly GST clients'],
  ['5,000+', 'GST returns filed'],
  ['100+', 'US returns filed'],
  ['100+', 'insurance consultations yearly'],
]

export function About() {
  return (
    <section id="about" className="section relative overflow-hidden">
      <div aria-hidden className="finance-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top_right,#000,transparent_70%)]" />
      <span aria-hidden className="rupee-watermark -bottom-10 -left-4 text-[20rem]">₹</span>
      <div className="container-x relative">
        <div className="grid items-center gap-8 sm:gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow">About Prithavi Money</p>
            <h2 className="h2 mt-3 sm:mt-4">Clear answers. Dependable ownership.</h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink/70 sm:mt-5 sm:text-[15px]">
              <p>We are a financial services and tax compliance firm helping individuals, NRIs, businesses, companies, trusts and housing societies.</p>
              <p>From filing your first return to handling investments, loans and insurance, we help you manage it all in one place.</p>
              <p><strong className="font-semibold text-navy-900">We don&rsquo;t follow the “dekhte hain” culture.</strong> We take ownership of your work and aim to give you clear answers and a dependable experience.</p>
            </div>
            <div className="mt-6 sm:mt-8"><ConsultButton /></div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[1.75rem] bg-navy-900 p-5 text-ivory shadow-lift sm:rounded-[2rem] sm:p-10">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.22em] text-gold-light">Our experience</p>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[11px] font-medium text-ivory/80 sm:hidden">
                  <MapPin className="h-3 w-3 text-gold-light" aria-hidden /> Mumbai
                </span>
              </div>
              <Stagger className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-6">
                {stats.map(([value, label]) => (
                  <StaggerItem key={label}>
                    <div className="h-full rounded-xl bg-white/[0.04] p-3 sm:rounded-none sm:bg-transparent sm:p-0">
                      <CountUp value={value} className="block font-serif text-2xl text-gold-light sm:text-4xl" />
                      <p className="mt-0.5 text-xs leading-snug text-ivory/70 sm:mt-1 sm:text-sm">{label}</p>
                    </div>
                  </StaggerItem>
                ))}
              </Stagger>
              <div className="relative mt-5 sm:mt-10"><GraphMotif className="h-10 w-full sm:h-16" /></div>
            </div>
            <p className="mt-5 hidden items-center gap-2 rounded-full border border-emerald-deep/20 bg-emerald-soft px-4 py-2 text-sm font-medium text-emerald-deep sm:inline-flex">
              <MapPin className="h-4 w-4" aria-hidden /> Based in Mumbai, Maharashtra
            </p>
          </Reveal>
        </div>

        <Reveal direction="scale" className="mt-8 sm:mt-14">
          <div className="rounded-[1.75rem] bg-emerald-soft p-5 sm:rounded-[2rem] sm:p-8 lg:grid lg:grid-cols-[180px_1fr] lg:items-center lg:gap-8 lg:p-10">
            <img src="/profile.jpg" alt="Prithvi Trivedi, Financial and Tax Expert" className="hidden h-44 w-44 rounded-3xl object-cover shadow-lift lg:block" loading="lazy" />
            <div>
              <div className="flex items-center gap-4 lg:block">
                <img src="/profile.jpg" alt="Prithvi Trivedi, Financial and Tax Expert" className="h-20 w-20 shrink-0 rounded-2xl object-cover shadow-soft lg:hidden" loading="lazy" />
                <div className="min-w-0">
                  <p className="eyebrow">Meet your IFA</p>
                  <h3 className="mt-1 font-serif text-2xl leading-tight text-navy-900 sm:mt-2 sm:text-3xl">PRITHVI TRIVEDI</h3>
                  <p className="mt-0.5 text-sm font-medium text-emerald-deep sm:text-base">Financial and Tax Expert</p>
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-navy-900 sm:mt-2 sm:text-sm">UK &amp; US Taxation Services · AMFI-registered Mutual Fund Distributor (ARN: 195566 · EUIN: E391396)</p>
              <p className="mt-2 max-w-3xl text-xs leading-relaxed text-ink/70 sm:mt-3 sm:text-sm">Mutual Funds, SIP &amp; Investments · Income Tax &amp; GST · NRI Taxation</p>
              <p className="mt-2.5 border-t border-navy-900/10 pt-2.5 text-[11px] leading-relaxed text-ink/60 sm:mt-3 sm:border-0 sm:pt-0 sm:text-xs">Mutual fund distribution is subject to applicable AMFI and SEBI regulatory framework. Market-linked investments are subject to risk; no returns are guaranteed.</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
