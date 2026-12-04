import { introOffset } from '../lib/intro'
import { ArrowRight, BadgeCheck, Building2, FileCheck2, Landmark, ShieldCheck, TrendingUp } from 'lucide-react'
import { ConsultButton } from './Button'
import { CONTACT } from '../lib/constants'
import { motion } from 'framer-motion'
import { CountUp, GlowCard, Reveal, SectionHeading, Stagger, StaggerItem } from './Reveal'

const experience = [
  ['500+', 'income tax clients'],
  ['3,000+', 'income tax returns filed'],
  ['50+', 'GST clients managed monthly'],
  ['5,000+', 'GST returns filed'],
  ['10+', 'companies supported with tax and investment work'],
  ['20+', 'trust audits'],
  ['15+', 'co-operative housing society audits'],
  ['100+', 'US client returns filed'],
  ['100+', 'annual health and term insurance consultations'],
]

const offerings = [
  { icon: FileCheck2, title: 'Tax and compliance', detail: 'Income tax returns, GST, notices, scrutiny and appeals.' },
  { icon: Building2, title: 'Business services', detail: 'Company and LLP formation, MCA / ROC compliance, audits and stock audits.' },
  { icon: Landmark, title: 'NRI and global taxation', detail: 'NRI taxation, plus UK and US tax services.' },
  { icon: TrendingUp, title: 'Investments', detail: 'Mutual funds (SIP, lump sum, STP and SWP), PMS and AIF, fixed deposits, bonds and stock broking.' },
  { icon: ShieldCheck, title: 'Insurance', detail: 'Health, term and vehicle insurance guidance.' },
  { icon: BadgeCheck, title: 'Loans and property', detail: 'Home and other loans, plus property buying and selling support.' },
]

const heroIn = (delay: number) => ({ initial: { opacity: 0, y: 28, filter: 'blur(6px)' }, animate: { opacity: 1, y: 0, filter: 'blur(0px)' }, transition: { duration: 0.8, delay: introOffset + delay, ease: [0.22, 1, 0.36, 1] as const } })

export function AboutPage() {
  return <>
    <section className="relative overflow-hidden bg-navy-900 pb-20 pt-32 text-ivory sm:pb-28 sm:pt-40">
      <div aria-hidden className="float-slow absolute -right-20 -top-20 h-96 w-96 rounded-full bg-emerald-deep/30 blur-[110px]" />
      <div className="container-x relative">
        <motion.p {...heroIn(0)} className="eyebrow !text-gold-light">About Prithavi Money</motion.p>
        <motion.h1 {...heroIn(0.1)} className="mt-5 max-w-4xl font-serif text-4xl font-normal leading-tight min-[400px]:text-5xl sm:text-6xl lg:text-7xl">Your only one-stop solution for all investments &amp; tax filings.</motion.h1>
        <motion.p {...heroIn(0.2)} className="mt-7 max-w-2xl text-lg leading-relaxed text-ivory/75">Financial services and tax compliance, with clear answers and dependable ownership.</motion.p>
        <motion.div {...heroIn(0.3)} className="mt-9 flex flex-wrap gap-3 text-sm text-ivory/80">
          <span className="rounded-full border border-ivory/20 px-4 py-2">AMFI-registered Mutual Fund Distributor</span>
          <span className="rounded-full border border-ivory/20 px-4 py-2">ARN-195566 · EUIN: E391396</span>
          <span className="rounded-full border border-ivory/20 px-4 py-2">Udyam Registration No.: UDYAM-MH-33-0397328</span>
        </motion.div>
      </div>
    </section>

    <section className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <Reveal>
          <p className="eyebrow">Who we are</p>
          <h2 className="h2 mt-4">All the important pieces, in one place.</h2>
          <p className="mt-6 text-base leading-relaxed text-ink/75">We are a financial services and tax compliance firm helping individuals, NRIs, businesses, companies, trusts and housing societies. From filing your first return to handling your investments, loans and insurance, we help you manage it all in one place.</p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-emerald-soft p-7 sm:p-10">
            <p className="eyebrow">How we work</p>
            <h2 className="mt-4 font-serif text-3xl leading-tight text-navy-900 sm:text-4xl">We don&rsquo;t follow the &ldquo;dekhte hain&rdquo; culture.</h2>
            <p className="mt-5 leading-relaxed text-ink/75">We take ownership of your work and aim to give you clear answers and a dependable experience. We make sure excellence is the standard our clients experience.</p>
          </div>
        </Reveal>
      </div>
    </section>

    <section className="section bg-navy-950 text-ivory">
      <div className="container-x">
        <SectionHeading light eyebrow="Our experience" title="A track record built across tax, business and financial services." />
        <Stagger className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {experience.map(([number, label]) => <StaggerItem key={label}><GlowCard className="fin-card h-full rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6"><CountUp value={number} className="block font-serif text-3xl text-gold-light sm:text-4xl" /><p className="mt-2 text-sm leading-relaxed text-ivory/70">{label}</p></GlowCard></StaggerItem>)}
        </Stagger>
      </div>
    </section>

    <section className="section">
      <div className="container-x">
        <div className="max-w-3xl"><p className="eyebrow">What we do</p><h2 className="h2 mt-4">Practical support for your next financial step.</h2></div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {offerings.map(({ icon: Icon, title, detail }, index) => <Reveal key={title} delay={(index % 3) * 0.05}><article className="h-full rounded-3xl border border-navy-900/10 bg-white p-6 shadow-soft"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep"><Icon className="h-5 w-5" aria-hidden /></span><h3 className="mt-5 font-serif text-2xl text-navy-900">{title}</h3><p className="mt-3 text-sm leading-relaxed text-ink/70">{detail}</p><a href="/#services" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-emerald-deep hover:underline">Explore services <ArrowRight className="h-4 w-4" aria-hidden /></a></article></Reveal>)}
        </div>
      </div>
    </section>

    <section className="section pt-0"><div className="container-x"><div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-emerald-soft p-8 sm:flex-row sm:items-center sm:p-10"><div><p className="eyebrow">Start a conversation</p><h2 className="mt-3 font-serif text-3xl text-navy-900">Let&rsquo;s make your next step clearer.</h2><p className="mt-2 text-sm text-ink/70">Serving individuals and organisations from {CONTACT.addressLines[2]}.</p></div><ConsultButton>Book a consultation</ConsultButton></div></div></section>
  </>
}
