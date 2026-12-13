import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Instagram } from './BrandIcons'
import { CONTACT, LINKS, ext } from '../lib/constants'
import { Reveal, SectionHeading } from './Reveal'

const contactActions = [
  { label: 'Call office', value: CONTACT.officePhoneDisplay, href: LINKS.callOffice, icon: Phone, tone: 'bg-emerald-soft text-emerald-deep' },
  { label: 'WhatsApp', value: CONTACT.phoneDisplay, href: LINKS.whatsapp, icon: MessageCircle, tone: 'bg-[#1f9d55] text-white', external: true },
]

export function Contact() {
  return <section id="contact" className="section pb-36 sm:pb-24">
    <div className="container-x">
      <div className="mb-6 sm:mb-10"><SectionHeading eyebrow="Contact" title="Let’s start a conversation." intro="Choose the way that works for you. We’re here to help you find a clear next step." /></div>
      <div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-[.9fr_1.1fr]">
        <Reveal className="h-full w-full min-w-0">
          <div className="h-full min-w-0 overflow-hidden rounded-3xl bg-navy-900 text-ivory sm:rounded-[2rem]">
            <div className="p-4 min-[380px]:p-5 sm:p-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">Visit our office</p>
              <h3 className="mt-4 font-serif text-2xl min-[380px]:text-3xl">{CONTACT.name}</h3>
              <address className="mt-5 flex min-w-0 gap-2.5 not-italic text-[13px] leading-relaxed text-ivory/75 min-[380px]:gap-3 min-[380px]:text-sm"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold-light" aria-hidden /><span className="min-w-0 break-words">{CONTACT.addressLines.map((line) => <span className="block" key={line}>{line}</span>)}</span></address>
              <p className="mt-5 text-sm text-ivory/60">Available {CONTACT.hours}</p>
              <a href={LINKS.maps} {...ext} className="mt-6 inline-flex max-w-full items-center justify-center gap-1.5 rounded-full border border-white/20 px-3.5 py-2.5 text-xs font-medium text-ivory transition hover:bg-white/10 min-[380px]:gap-2 min-[380px]:px-5 min-[380px]:py-3 min-[380px]:text-sm">Open in Google Maps <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden /></a>
            </div>
            <iframe title="Map for PRITHAVI MONEY, Shop No-2, Subhash Tekadi, Nagsen Nagar Road, Near Kurla Camp, Ulhasnagar-421004" src="https://www.google.com/maps?q=PRITHAVI%20MONEY%2C%20Shop%20No-2%2C%20Subhash%20Tekadi%2C%20Nagsen%20Nagar%20Road%2C%20Near%20Kurla%20Camp%2C%20Ulhasnagar%2C%20Maharashtra%20421004&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-40 w-full border-0 sm:h-60" />
          </div>
        </Reveal>
        <Reveal delay={0.1} className="h-full w-full min-w-0">
          <div className="flex h-full min-w-0 flex-col rounded-3xl border border-navy-900/10 bg-white p-4 shadow-soft min-[380px]:p-5 sm:rounded-[2rem] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-deep">Talk to our team</p>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">Pick whichever is easiest. We usually reply the same day.</p>

            <div className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-2 min-[420px]:gap-3">
              {contactActions.map(({ label, value, href, icon: Icon, tone, external }) => <a key={label} href={href} {...(external ? ext : {})} className="group flex min-w-0 items-center gap-3 rounded-2xl border border-navy-900/10 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-deep/30 hover:shadow-soft active:scale-[.98] min-[420px]:flex-col min-[420px]:items-stretch min-[420px]:gap-2.5 min-[420px]:p-3.5 sm:p-4">
                <span className="flex shrink-0 items-center justify-between"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}><Icon className="h-5 w-5" aria-hidden /></span><ArrowUpRight className="hidden h-4 w-4 text-ink/30 transition group-hover:text-emerald-deep min-[420px]:block" aria-hidden /></span>
                <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">{label}</span><span className="mt-0.5 block break-words text-[13px] font-semibold leading-tight text-navy-900 sm:text-sm">{value}</span></span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition group-hover:text-emerald-deep min-[420px]:hidden" aria-hidden />
              </a>)}
            </div>

            <a href={LINKS.email} className="group mt-3 flex min-h-14 min-w-0 items-center gap-3 rounded-2xl border border-navy-900/10 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-deep/30 hover:shadow-soft active:scale-[.98] min-[380px]:gap-4 min-[380px]:p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-100 text-navy-900"><Mail className="h-5 w-5" aria-hidden /></span>
              <span className="min-w-0 flex-1"><span className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">Email</span><span className="mt-0.5 block truncate text-[13px] font-semibold text-navy-900 sm:text-sm">{CONTACT.email}</span></span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-ink/30 transition group-hover:text-emerald-deep" aria-hidden />
            </a>

            <div className="mt-3 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 min-[380px]:gap-3">
              <a href={LINKS.instagram} {...ext} className="group flex min-h-14 min-w-0 items-center gap-3 rounded-2xl border border-navy-900/10 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-deep/30 hover:shadow-soft active:scale-[.98] min-[380px]:p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-ivory-100 text-navy-900"><Instagram className="h-5 w-5" aria-hidden /></span>
                <span className="min-w-0"><span className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">Instagram</span><span className="mt-0.5 block truncate text-xs font-semibold text-navy-900 min-[380px]:text-sm">{CONTACT.instagramHandle}</span></span>
              </a>
              <a href={LINKS.linkedin} {...ext} className="group flex min-h-14 min-w-0 items-center gap-3 rounded-2xl border border-navy-900/10 p-3 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-deep/30 hover:shadow-soft active:scale-[.98] min-[380px]:p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A66C2] text-white"><span className="text-sm font-bold">in</span></span>
                <span className="min-w-0"><span className="block text-[11px] font-medium uppercase tracking-wider text-ink/50">LinkedIn</span><span className="mt-0.5 block truncate text-xs font-semibold text-navy-900 min-[380px]:text-sm">Prithavi Trivedi</span></span>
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
