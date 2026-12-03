import { Users } from 'lucide-react'
import { Reveal, SectionHeading } from './Reveal'

export function AdvertisementSection() {
  return (
    <section id="client-spotlight" className="section bg-navy-950 text-ivory">
      <div className="container-x">
        <Reveal direction="left">
          <div className="mx-auto max-w-3xl text-center">
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/[0.08] text-gold-light"><Users className="h-7 w-7" aria-hidden /></span>
            <SectionHeading eyebrow="Client spotlight" title="A space reserved for our clients." intro="We will share client stories here only with permission. This space is currently being prepared." light />
            <p className="mt-6 text-sm text-ivory/50">No testimonials or client claims are published at this time.</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
