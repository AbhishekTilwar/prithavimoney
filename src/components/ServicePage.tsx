import { ArrowRight, CheckCircle2, ExternalLink, ShieldCheck, Star } from 'lucide-react'
import { Contact } from './Contact'
import { FloatingActions } from './FloatingActions'
import { Footer } from './Footer'
import { Loader } from './Loader'
import { Navbar } from './Navbar'
import { ScrollProgress } from './ScrollProgress'
import { Button, ConsultButton } from './Button'
import { CONTACT, LINKS, ext } from '../lib/constants'
import { type Service } from '../lib/services'

type ServiceContent = {
  intro: string
  stats?: { value: string; label: string }[]
  offerings: string[]
  note?: string
  partner?: { label: string; href: string; note: string }
  quickLinks?: { webRegistration: string; mobileApp: string }
  reviews?: { name: string; service: string; quote: string }[]
}

const content: Record<string, ServiceContent> = {
  'mutual-funds': {
    intro: 'Build an investment approach around your goals, time horizon and risk profile—with clear guidance on the available mutual fund transaction options.',
    offerings: ['SIP — invest regularly in line with a chosen plan.', 'Lump sum — invest a one-time amount after discussing your needs.', 'SWP — set up planned withdrawals; this is not a guaranteed or assured lifetime pension.', 'STP — transfer investments between eligible schemes over time.'],
    note: 'Mutual fund investments are subject to market risks. Returns and withdrawal amounts are not guaranteed.',
    partner: { label: 'Invest now', href: LINKS.fundbazaarMutualFunds, note: 'Use the customised Fundbazaar link for mutual fund access.' },
    quickLinks: {
      webRegistration: 'https://www.fundzbazar.com/customisedlinkregistration/7c7723/2364252364252f612a2a7425266b7c246c3c2364252f612a',
      mobileApp: 'https://fundzbazar.com/Link/uov-RhHPudk',
    },
    reviews: [
      { name: 'Caroline Thomas', service: 'ITR & SIP Investments', quote: 'All my SIPs are being handled by him. He explains everything in detail, which is the best thing.' },
      { name: 'Kajal Maheshwari', service: 'SIP Investments', quote: 'I started my SIP from my first salary with Prithavi Money. I would definitely recommend visiting their office.' },
      { name: 'Sheela Mina', service: 'SIP & Financial Planning', quote: 'Thanks for explaining SIP from scratch and in simple words.' },
    ],
  },
  'income-tax-returns': {
    intro: 'From routine annual filing to complex follow-up, we help individuals and businesses understand their obligations and move through each step with clarity.',
    stats: [{ value: '500+', label: 'income tax clients' }, { value: '3,000+', label: 'returns filed' }, { value: '10+', label: 'companies supported with tax and investment work' }],
    offerings: ['Income tax return preparation and filing.', 'Support for ITR notices and responses.', 'Scrutiny and assessment-related assistance.', 'Appeals and other matters before income-tax authorities, based on case scope.'],
    reviews: [
      { name: 'Vilas Shingade', service: 'ITR Filing', quote: 'The entire process was quick and hassle-free, and all my queries were answered clearly.' },
      { name: 'Puja J Singh', service: 'ITR Filing', quote: 'I am having a really good experience. I have filed ITR through Prithvi.' },
      { name: 'Bhimrao Muneshwar', service: 'ITR Filing', quote: 'Thank you for filing my income tax returns. At the last moment, you were a saviour.' },
    ],
  },
  gst: {
    intro: 'Reliable recurring GST compliance and practical support when a notice, scrutiny or other query needs attention.',
    stats: [{ value: '50+', label: 'clients’ GST returns managed each month' }, { value: '5,000+', label: 'GST returns filed' }],
    offerings: ['Monthly and periodic GST return preparation and filing.', 'GST notice review and response support.', 'Scrutiny, appeal and representation support before GST authorities.', 'Reconciliations and compliance follow-up, based on your records.'],
  },
  'mca-roc-audits': {
    intro: 'End-to-end consultancy for private limited companies and LLPs, from formation through ongoing ROC and compliance requirements.',
    stats: [{ value: '20+', label: 'trust audits' }, { value: '15+', label: 'co-operative housing society audits' }],
    offerings: ['Company and LLP formation coordination.', 'MCA / ROC filings and recurring compliance.', 'End-to-end consultancy for Pvt. Ltd. companies and LLPs.', 'Audit coordination for trusts and co-operative housing societies.'],
  },
  'uk-us-taxation': {
    intro: 'Cross-border tax filing and compliance coordination for UK and US taxpayers, NRIs and globally mobile individuals.',
    offerings: ['Review tax filing requirements based on your residence, income sources and tax year.', 'Coordinate UK and US return preparation and filing support.', 'Review relevant documents and follow-up requirements.', 'Support with HMRC or IRS notices based on the agreed scope.'],
    note: 'Tax obligations depend on residence, income and local rules. Service scope is confirmed after reviewing your circumstances; this is not legal advice.',
  },
  'health-term-insurance': {
    intro: 'Understand your protection needs and compare relevant cover options for individuals, families and businesses.',
    stats: [{ value: '100+', label: 'health and term insurance consultations each year' }],
    offerings: ['Health and term insurance guidance.', 'Premium payment and renewal reminders.', 'Compare available premium rates, plans and applicable offers.', 'ULIP options can be discussed where suitable; benefits, cashback and eligibility depend on insurer terms.'],
    note: 'Insurance suitability, premium, cashback and policy benefits are subject to insurer underwriting, product terms and eligibility. No particular offer or outcome is guaranteed.',
  },
  'stock-audits': {
    intro: 'Stock audit support for businesses and lenders, with a focus on clear scope, careful verification and practical reporting.',
    offerings: ['Inventory and stock record review.', 'Physical verification planning based on the agreed scope.', 'Reconciliation of records and observed stock.', 'Reporting in the format agreed with the client or lender.'],
    note: 'Client-specific assignment references are shared only with permission.',
  },
  'stock-broking': {
    intro: 'Explore a stock broking app and account onboarding through Fundbazaar Broking, with clear attention to platform terms and market risk.',
    offerings: ['Stock broking account and app access.', 'Onboarding and KYC process guidance.', 'Understand applicable charges, platform features and disclosures.', 'Market-linked investments can lose value; returns are not guaranteed.'],
    partner: { label: 'Open Fundbazaar Broking', href: LINKS.fundbazaarBroking, note: 'Continue through the customised Fundbazaar Broking link.' },
    note: 'Stock broking and securities investments involve market risk. Review the relevant risk disclosures before investing.',
  },
  'real-estate': {
    intro: 'We support property buying and selling on a commission basis, helping coordinate conversations between buyers and sellers.',
    offerings: ['Property buying and selling support.', 'Coordination on agreed commission terms.', 'We do not deal in rentals.', 'Independent legal and title verification should be obtained where appropriate.'],
  },
  'home-loans-other-loans': {
    intro: 'Borrowing support for home loans and other loan requirements, with help understanding eligibility, documentation and application steps.',
    stats: [{ value: '₹50 Cr+', label: 'in client loans managed at Prithavi Money' }],
    offerings: ['Home loan guidance and application coordination.', 'Support for other loan requirements.', 'Credit Basket service and credit-profile guidance.', 'Eligibility and approval depend on the lender’s assessment.'],
  },
  'fixed-deposits-bonds': {
    intro: 'Explore fixed deposits and bonds as part of a considered fixed-income allocation, especially when income needs or a margin of safety matter.',
    offerings: ['Options for senior citizens and people seeking a margin of safety.', 'Discuss tenure, liquidity and payout needs.', 'Review issuer, product terms and applicable risks before investing.', 'Returns, repayment and deposit protection depend on the particular issuer and product.'],
  },
  'vehicle-insurance': {
    intro: 'Get help with new or renewal motor insurance across personal and commercial vehicle types.',
    offerings: ['Two-wheelers and four-wheelers.', 'Trucks and buses.', 'Compare applicable policy options and renewal requirements.', 'Claims, coverage, premium and offers depend on insurer terms.'],
    partner: { label: 'Continue to Policybazaar', href: LINKS.policybazaar, note: 'Use the customised Policybazaar Partner website for more options.' },
  },
}

const reviewContent = (service: Service) => content[service.slug]?.reviews

export function ServicePage({ service }: { service: Service }) {
  const Icon = service.icon
  const details = content[service.slug] ?? { intro: service.summary, offerings: [service.summary] }
  const reviews = reviewContent(service)

  return <>
    <Loader />
    <ScrollProgress />
    <Navbar />
    <main className="pt-20">
      <section className="relative overflow-hidden bg-navy-900 pb-20 pt-24 text-ivory sm:pb-24 sm:pt-32">
        <div aria-hidden className="absolute -left-20 top-0 h-80 w-80 rounded-full bg-emerald-deep/25 blur-[100px]" />
        <div className="container-x relative">
          <a href="/#service-details" className="inline-flex items-center gap-2 text-sm text-ivory/70 hover:text-gold-light">← All services</a>
          <div className="mt-10 max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-light/30 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gold-light"><Icon className="h-4 w-4" aria-hidden />{service.category}</span>
            <h1 className="mt-6 font-serif text-5xl font-normal leading-tight sm:text-6xl">{service.title}</h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ivory/75">{details.intro}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {details.quickLinks ? <>
                <a href={details.quickLinks.webRegistration} {...ext} className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-deep px-6 py-3 font-medium text-ivory transition hover:bg-gold-light hover:text-navy-900"><ArrowRight className="h-4 w-4" aria-hidden />FundzBazar Link</a>
                <a href={details.quickLinks.mobileApp} {...ext} className="inline-flex items-center justify-center gap-2 rounded-full bg-navy-900 px-6 py-3 font-medium text-ivory transition hover:bg-gold-light hover:text-navy-900"><ArrowRight className="h-4 w-4" aria-hidden />FundzBazar Mobile</a>
              </> : <><ConsultButton variant="gold">Enquire about {service.title}</ConsultButton><Button href={LINKS.whatsapp} variant="ghostDark" icon="whatsapp">WhatsApp us</Button></>}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          {details.stats && <div className="-mt-24 mb-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{details.stats.map((stat) => <article key={stat.label} className="rounded-3xl border border-navy-900/10 bg-white p-6 shadow-lift"><p className="font-serif text-4xl text-emerald-deep">{stat.value}</p><p className="mt-2 text-sm leading-relaxed text-ink/70">{stat.label}</p></article>)}</div>}
          <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
            <div>
              <p className="eyebrow">How we can help</p>
              <h2 className="mt-4 font-serif text-3xl text-navy-900 sm:text-4xl">A clear path, tailored to your situation.</h2>
              <p className="mt-4 text-base leading-relaxed text-ink/70">{service.who}</p>
              <ul className="mt-8 grid gap-4 sm:grid-cols-2">{details.offerings.map((item) => <li key={item} className="flex gap-3 rounded-2xl border border-navy-900/10 bg-white p-5 text-sm leading-relaxed text-ink/75"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-deep" aria-hidden />{item}</li>)}</ul>
              {details.note && <p className="mt-6 rounded-2xl bg-ivory-100 p-5 text-sm leading-relaxed text-ink/65">{details.note}</p>}
              {details.quickLinks && (
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <a href={details.quickLinks.webRegistration} {...ext} className="group relative overflow-hidden rounded-2xl border border-gold-light/30 bg-gradient-to-br from-emerald-50 to-teal-50 p-6 text-left transition hover:border-emerald-deep hover:shadow-md">
                    <div className="relative z-10">
                      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-emerald-deep/75">Register Online</p>
                      <h3 className="font-serif text-lg text-navy-900 group-hover:text-emerald-deep">FundzBazar Link</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-emerald-deep/60">Complete your mutual fund registration seamlessly.</p>
                    </div>
                    <ArrowRight className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-deep opacity-0 transition group-hover:opacity-100" aria-hidden />
                  </a>
                  <a href={details.quickLinks.mobileApp} {...ext} className="group relative overflow-hidden rounded-2xl border border-gold-light/30 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 text-left transition hover:border-navy-900 hover:shadow-md">
                    <div className="relative z-10">
                      <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-navy-900/75">Mobile App</p>
                      <h3 className="font-serif text-lg text-navy-900 group-hover:text-emerald-deep">FundzBazar Mobile</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-navy-900/60">Access your investments on the go.</p>
                    </div>
                    <ArrowRight className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-900 opacity-0 transition group-hover:opacity-100" aria-hidden />
                  </a>
                </div>
              )}
            </div>
            <aside className="h-fit rounded-3xl bg-ivory-100 p-7 lg:sticky lg:top-24">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep"><ShieldCheck className="h-5 w-5" aria-hidden /></div>
              <h2 className="mt-6 font-serif text-2xl text-navy-900">A straightforward process</h2>
              <ol className="mt-6 space-y-4">{service.steps.map((step, index) => <li key={step} className="flex gap-3 text-sm leading-relaxed text-ink/75"><span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-ivory">{index + 1}</span>{step}</li>)}</ol>
              <div className="mt-7 border-t border-navy-900/10 pt-6"><p className="text-sm font-semibold text-navy-900">Useful details to prepare</p><ul className="mt-4 space-y-3">{service.documents.map((document) => <li key={document} className="flex gap-2 text-sm leading-relaxed text-ink/70"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-deep" aria-hidden />{document}</li>)}</ul><ConsultButton className="mt-6 w-full">Start an enquiry</ConsultButton></div>
            </aside>
          </div>
        </div>
      </section>

      {reviews && <section className="section bg-ivory-100"><div className="container-x"><div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><p className="eyebrow">Client feedback</p><h2 className="mt-3 font-serif text-3xl text-navy-900 sm:text-4xl">Experiences shared by our clients.</h2></div><a href={LINKS.maps} {...ext} className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-deep hover:underline">View Google reviews <ExternalLink className="h-4 w-4" aria-hidden /></a></div><div className="mt-8 grid gap-5 md:grid-cols-3">{reviews.map((review) => <article key={review.name} className="rounded-3xl border border-navy-900/10 bg-white p-6 shadow-soft"><div className="flex gap-1 text-amber-500" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-4 w-4 fill-current" aria-hidden />)}</div><p className="mt-4 text-sm leading-relaxed text-ink/75">“{review.quote}”</p><p className="mt-5 font-semibold text-navy-900">{review.name}</p><p className="mt-1 text-xs text-ink/55">{review.service}</p></article>)}</div></div></section>}

      {details.partner && <section className="section"><div className="container-x"><div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-emerald-soft p-8 sm:flex-row sm:items-center sm:p-10"><div><p className="eyebrow">Partner access</p><h2 className="mt-3 font-serif text-3xl text-navy-900">Continue securely with our partner.</h2><p className="mt-2 text-sm leading-relaxed text-ink/70">{details.partner.note}</p>{!details.partner.href && <p className="mt-2 text-xs text-ink/55">The customised partner link is not configured yet; enquire and we will share access.</p>}</div><a href={details.partner.href || LINKS.consult} {...(details.partner.href ? ext : {})} className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-6 py-3.5 font-medium text-ivory transition hover:bg-emerald-deep">{details.partner.label}<ArrowRight className="h-4 w-4" aria-hidden /></a></div></div></section>}

      <section className="border-t border-navy-900/10 bg-white py-14"><div className="container-x flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><div><p className="eyebrow">Need another service?</p><h2 className="mt-2 font-serif text-2xl text-navy-900">Explore more ways we can help.</h2><p className="mt-2 text-sm text-ink/65">{CONTACT.name} · Mumbai, Maharashtra</p></div><a href="/#service-details" className="inline-flex items-center gap-2 font-medium text-emerald-deep hover:underline">View all services <ArrowRight className="h-4 w-4" aria-hidden /></a></div></section>
      <Contact />
    </main>
    <Footer />
    <FloatingActions />
  </>
}
