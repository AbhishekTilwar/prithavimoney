import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Instagram } from './BrandIcons'
import { CONTACT, LINKS, ext } from '../lib/constants'
import { Reveal, SectionHeading } from './Reveal'

const contactActions = [
  { label: 'Call office', value: CONTACT.officePhoneDisplay, href: LINKS.callOffice, icon: Phone, tone: 'bg-emerald-soft text-emerald-deep' },
  { label: 'WhatsApp', value: CONTACT.phoneDisplay, href: LINKS.whatsapp, icon: MessageCircle, tone: 'bg-[#1f9d55] text-white', external: true },
]

export function Contact() {
  return <section id="contact" className="section">
    <div className="container-x">
      <div className="mb-6 sm:mb-10"><SectionHeading eyebrow="Contact" title="Let’s start a conversation." intro="Choose the way that works for you. We’re here to help you find a clear next step." /></div>
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal direction="left" className="h-full">
          <div className="h-full overflow-hidden rounded-[2rem] bg-navy-900 text-ivory">
            <div className="p-5 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">Visit our office</p>
              <h3 className="mt-4 font-serif text-3xl">{CONTACT.name}</h3>
              <address className="mt-5 flex gap-3 not-italic text-sm leading-relaxed text-ivory/75"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden /><span>{CONTACT.addressLines.map((line) => <span className="block" key={line}>{line}</span>)}</span></address>
              <p className="mt-5 text-sm text-ivory/60">Available {CONTACT.hours}</p>
              <a href={LINKS.maps} {...ext} className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-ivory transition hover:bg-white/10">Open in Google Maps <ArrowUpRight className="h-4 w-4" aria-hidden /></a>
            </div>
            <iframe title="Prithavi Money office location map" src="https://www.google.com/maps?q=Subhash%20Tekdi%2C%20behind%20Takshisila%20Vidyalay%2C%20Bharatnagar%2C%20Kailash%20Colony%2C%20Ulhasnagar%2C%20Maharashtra%20421004&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-40 w-full border-0 sm:h-60" />
          </div>
        </Reveal>
        <Reveal delay={0.1} direction="right" className="h-full">
          <div className="flex h-full flex-col rounded-[2rem] border border-navy-900/10 bg-white p-5 shadow-soft sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-deep">Talk to our team</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">Pick whichever is easiest. We usually reply the same day.</p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              {contactActions.map(({ label, value, href, icon: Icon, tone, external }) => <a key={label} href={href} {...(external ? ext : {})} className="group flex flex-col gap-3 rounded-2xl border border-navy-900/10 p-4 transition duration-300 hover:-translate-y-1 hover:border-emerald-deep/30 hover:shadow-soft active:scale-[.98]">
                <span className="flex items-center justify-between"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}><Icon className="h-5 w-5" aria-hidden /></span><ArrowUpRight className="h-4 w-4 text-ink/30 transition group-hover:text-emerald-deep" aria-hidden /></span>
                <span><span className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">{label}</span><span className="mt-0.5 block text-[13px] font-semibold leading-tight text-navy-900 sm:text-sm">{value}</span></span>
              </a>)}
            </div>

            <a href={LINKS.email} className="group mt-3 flex min-h-16 items-center gap-4 rounded-2xl border border-navy-900/10 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-deep/30 hover:shadow-soft active:scale-[.98]">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-100 text-navy-900"><Mail className="h-5 w-5" aria-hidden /></span>
              <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">Email</span><span className="mt-0.5 block truncate text-[13px] font-semibold text-navy-900 sm:text-sm">{CONTACT.email}</span></span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition group-hover:text-emerald-deep" aria-hidden />
            </a>

            <div className="mt-3 grid grid-cols-2 gap-3">
              <a href={LINKS.instagram} {...ext} className="group flex min-h-16 items-center gap-3 rounded-2xl border border-navy-900/10 p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-deep/30 hover:shadow-soft active:scale-[.98]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-100 text-navy-900"><Instagram className="h-5 w-5" aria-hidden /></span>
                <span className="min-w-0"><span className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">Instagram</span><span className="mt-0.5 hidden truncate text-sm font-semibold text-navy-900 min-[420px]:block">{CONTACT.instagramHandle}</span></span>
              </a>
              <a href={LINKS.linkedin} {...ext} className="group flex min-h-16 items-center gap-3 rounded-2xl border border-navy-900/10 p-3.5 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-deep/30 hover:shadow-soft active:scale-[.98]">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A66C2] text-white"><span className="text-sm font-bold">in</span></span>
                <span className="min-w-0"><span className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">LinkedIn</span><span className="mt-0.5 hidden truncate text-sm font-semibold text-navy-900 min-[420px]:block">Prithavi Trivedi</span></span>
              </a>
            </div>

<div className="mt-auto pt-5">
              <a href={LINKS.consult} className="btn-shine flex min-h-12 items-center justify-center rounded-full bg-gold px-6 py-3 text-sm font-semibold text-navy-900 transition hover:bg-gold-light">Book a consultation</a>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
}
