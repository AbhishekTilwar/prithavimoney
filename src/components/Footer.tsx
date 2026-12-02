import { MessageCircle } from 'lucide-react'
import { Instagram } from './BrandIcons'
import { CONTACT, LINKS, ext } from '../lib/constants'
import { SERVICE_GROUPS, servicePath } from '../lib/services'
import { Logo } from './Logo'

const footerNav = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Learn', href: '/learn' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/#contact' },
]
const socials = [
  { icon: Instagram, label: 'Instagram', href: LINKS.instagram },
  { icon: MessageCircle, label: 'WhatsApp', href: LINKS.whatsapp },
]

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-navy-950 pb-28 pt-16 text-ivory/70 lg:pb-12">
      <div className="container-x grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Logo dark />
          <p className="mt-4 max-w-xs font-medium text-gold-light">SIP | TAX | BROKING | INSURANCE</p>
        </div>
        <nav aria-label="Footer">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-light">Navigate</p>
          <ul className="mt-4 space-y-2">
            {footerNav.map((n) => <li key={n.href}><a href={n.href} className="hover:text-ivory">{n.label}</a></li>)}
          </ul>
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-gold-light">Legal</p>
          <ul className="mt-4 space-y-2">
            <li><a href="#privacy-policy" className="hover:text-ivory">Privacy</a></li>
            <li><a href="#terms-&-conditions" className="hover:text-ivory">Terms</a></li>
            <li><a href="#disclaimer" className="hover:text-ivory">Disclaimer</a></li>
            <li><a href="#complaint-process" className="hover:text-ivory">Complaint process</a></li>
          </ul>
          <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-gold-light">Services</p>
          <ul className="mt-4 space-y-2">
            {SERVICE_GROUPS.flatMap((group) => group.services.slice(0, 1)).map((service) => <li key={service.slug}><a href={servicePath(service.slug)} className="hover:text-ivory">{service.title}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-light">Social</p>
          <ul className="mt-4 space-y-2">
            {socials.map(({ icon: Icon, label, href }) => (
              <li key={label}><a href={href} {...ext} className="inline-flex items-center gap-2 hover:text-ivory"><Icon className="h-4 w-4" aria-hidden />{label}</a></li>
            ))}
          </ul>
        </div>
        <address className="not-italic">
          <p className="text-xs font-semibold uppercase tracking-widest text-gold-light">Contact</p>
          <div className="mt-4">{CONTACT.addressLines.map((l) => <p key={l}>{l}</p>)}<p className="mt-3">{CONTACT.phoneDisplay}</p><p>{CONTACT.officePhoneDisplay}</p></div>
        </address>
      </div>
      <div className="container-x mt-14 border-t border-white/10 pt-8 text-xs leading-relaxed text-ivory/55">
        <p>Investment-related decisions involve risk. Information provided on this website is for general informational purposes and should not be considered a guarantee of returns or personalized investment advice unless specifically provided through a formal advisory relationship.</p>
        <p className="mt-4">&copy; 2026 Prithavi Money. All rights reserved.</p>
      </div>
    </footer>
  )
}
