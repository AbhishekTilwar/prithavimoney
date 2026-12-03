import { MessageCircle, MapPin, Phone } from 'lucide-react'
import { Instagram } from './BrandIcons'
import { CONTACT, LINKS, ext } from '../lib/constants'
import { Button } from './Button'
import { Reveal } from './Reveal'

const rows = [
  { icon: Phone, label: 'Personal Call', value: CONTACT.phoneDisplay, href: LINKS.call, external: false },
  { icon: MessageCircle, label: 'Personal WhatsApp', value: CONTACT.phoneDisplay, href: LINKS.whatsapp, external: true },
  { icon: Phone, label: 'Office Call', value: CONTACT.officePhoneDisplay, href: LINKS.callOffice, external: false },
  { icon: MessageCircle, label: 'Office WhatsApp', value: CONTACT.officePhoneDisplay, href: LINKS.whatsappOffice, external: true },
  { icon: Instagram, label: 'Instagram', value: CONTACT.instagramHandle, href: LINKS.instagram, external: true },
  { icon: MapPin, label: 'Email', value: CONTACT.email, href: LINKS.email, external: false },
]

export function Contact() {
  return <section id="contact" className="section"><div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20"><Reveal><p className="eyebrow">Contact</p><h2 className="h2 mt-4">Let&rsquo;s Start a Conversation</h2><address className="mt-8 flex gap-4 not-italic"><MapPin className="mt-1 h-6 w-6 shrink-0 text-gold" strokeWidth={1.5} aria-hidden /><div className="text-lg leading-relaxed text-ink/80"><p className="font-serif text-xl text-navy-900">{CONTACT.name}</p>{CONTACT.addressLines.map((l) => <p key={l}>{l}</p>)}</div></address><p className="mt-5 text-sm text-ink/60">{CONTACT.hours}</p><div className="mt-8 grid gap-3 sm:flex sm:flex-wrap"><Button href={LINKS.call} external={false} variant="primary" icon="none" className="w-full sm:w-auto">Call Personal</Button><Button href={LINKS.callOffice} external={false} variant="primary" icon="none" className="w-full sm:w-auto">Call Office</Button><Button href={LINKS.consult} className="w-full sm:w-auto">Client Consultation</Button><Button href={LINKS.maps} variant="ghost" icon="none" className="w-full sm:w-auto"><MapPin className="h-4 w-4" aria-hidden />Open in Google Maps</Button></div></Reveal><Reveal delay={.1}><ul className="grid divide-y divide-navy-900/10 rounded-3xl border border-navy-900/[0.07] bg-white shadow-soft sm:grid-cols-2 sm:divide-x sm:divide-y-0">{rows.map(({ icon: Icon, label, value, href, external }) => <li key={label} className="min-w-0"><a href={href} {...(external ? ext : {})} aria-label={`${label}: ${value}`} className="group flex min-h-11 items-center gap-4 p-5 transition-colors hover:bg-emerald-soft/50"><span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep"><Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden /></span><span className="min-w-0"><span className="block text-xs uppercase tracking-widest text-ink/50">{label}</span><span className="block truncate text-base font-medium text-navy-900">{value}</span></span></a></li>)}</ul><div className="mt-5 overflow-hidden rounded-3xl border border-navy-900/[0.07] bg-white shadow-soft"><iframe title="Prithavi Money office location" src="https://www.google.com/maps?q=Subhash%20Tekdi%2C%20behind%20Takshisila%20Vidyalay%2C%20Bharatnagar%2C%20Kailash%20Colony%2C%20Ulhasnagar%2C%20Maharashtra%20421004&output=embed" className="h-64 w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></Reveal></div></section>
}
