import { ArrowUpRight, MessageCircle, MapPin, Phone } from 'lucide-react'
import { Instagram } from './BrandIcons'
import { CONTACT, LINKS, ext } from '../lib/constants'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="on-dark mt-6 bg-navy-950 pb-28 pt-10 sm:mt-24 sm:pt-16 text-ivory/70 lg:pb-12">
      <div className="container-x grid gap-8 border-b border-white/10 pb-10 sm:gap-12 sm:pb-12 md:grid-cols-[1.2fr_.8fr_1fr] md:gap-16">
        <div>
          <Logo dark />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/65">Your one-stop solution for investments, tax filings and financial services.</p>
          <p className="mt-4 font-medium tracking-wide text-gold-light">SIP · TAX · BROKING · INSURANCE</p>
          <div className="mt-6 flex gap-3">
            <a href={LINKS.instagram} {...ext} aria-label="Prithavi Money on Instagram" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ivory transition hover:border-gold-light hover:text-gold-light"><Instagram className="h-5 w-5" aria-hidden /></a>
            <a href={LINKS.whatsapp} {...ext} aria-label="Message Prithavi Money on WhatsApp" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ivory transition hover:border-gold-light hover:text-gold-light"><MessageCircle className="h-5 w-5" aria-hidden /></a>
            <a href={LINKS.linkedin} {...ext} aria-label="Prithavi Money on LinkedIn" className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-ivory transition hover:border-gold-light hover:text-gold-light"><span className="text-sm font-bold">in</span></a>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">Get in touch</p>
          <a href={LINKS.call} className="mt-5 flex items-center gap-3 text-sm transition hover:text-ivory"><Phone className="h-4 w-4 text-gold-light" aria-hidden />{CONTACT.phoneDisplay}</a>
          <a href={LINKS.callOffice} className="mt-3 flex items-center gap-3 text-sm transition hover:text-ivory"><Phone className="h-4 w-4 text-gold-light" aria-hidden />{CONTACT.officePhoneDisplay}</a>
          <a href={LINKS.email} className="mt-3 flex items-center gap-3 text-sm transition hover:text-ivory"><ArrowUpRight className="h-4 w-4 text-gold-light" aria-hidden /><span className="min-w-0 break-all">{CONTACT.email}</span></a>
          <div className="mt-6 flex flex-col gap-3 min-[480px]:flex-row min-[480px]:items-center md:flex-col md:items-stretch lg:flex-row lg:items-center">
            <a href={LINKS.consult} className="btn-shine inline-flex min-h-12 items-center justify-center rounded-full bg-gold px-6 text-sm font-semibold text-navy-900 transition hover:bg-gold-light">Book a consultation</a>
            <a href="/legal" className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 px-5 text-sm text-ivory/75 transition hover:border-gold-light hover:text-gold-light">Legal &amp; Support</a>
          </div>
        </div>
        <address className="not-italic">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold-light">Office</p>
          <div className="mt-5 flex gap-3 text-sm leading-relaxed"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-light" aria-hidden /><span>{CONTACT.addressLines.map((line) => <span key={line} className="block">{line}</span>)}</span></div>
          <p className="mt-4 text-sm text-ivory/50">{CONTACT.hours}</p>
        </address>
      </div>
      <div className="container-x pt-8 text-xs leading-relaxed text-ivory/50">
        <p>Investment-related decisions involve risk. Information provided on this website is for general informational purposes and should not be considered a guarantee of returns or personalized investment advice unless specifically provided through a formal advisory relationship.</p>
        <p className="mt-4">&copy; 2026 Prithavi Money. All rights reserved.</p>
      </div>
    </footer>
  )
}
