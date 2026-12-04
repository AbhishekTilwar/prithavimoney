import { ArrowRight, ArrowUpRight, Play } from 'lucide-react'
import { Instagram } from './BrandIcons'
import { LINKS, ext } from '../lib/constants'
import instagramConfig from '../config/instagram.json'
import { Reveal } from './Reveal'

type Video = { id: string; title: string; url: string; active: boolean }
const videos = (instagramConfig.videos as Video[]).filter((video) => video.active && video.url)

// Brand-toned backdrops so every reel tile feels distinct but belongs to the same family.
const palettes = [
  'from-navy-800 via-navy-900 to-emerald-deep',
  'from-emerald-deep via-navy-900 to-navy-950',
  'from-navy-700 via-navy-900 to-gold/60',
  'from-navy-900 via-navy-800 to-emerald-rich/80',
  'from-gold/70 via-navy-900 to-navy-950',
]

function isInstagramUrl(url: string) {
  try { return new URL(url).hostname.includes('instagram.com') } catch { return false }
}

export function InstagramGrid() {
  const profileUrl = instagramConfig.profileUrl || LINKS.instagram
  return (
    <section className="section bg-ivory-100" aria-labelledby="instagram-heading">
      <div className="container-x">
        <Reveal className="flex items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <span aria-hidden className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-gold via-[#c9704a] to-[#8a3b8f] text-white shadow-soft sm:h-14 sm:w-14"><Instagram className="h-6 w-6" /></span>
            <div className="min-w-0">
              <p className="eyebrow">@prithavi_money</p>
              <h2 id="instagram-heading" className="mt-1 font-serif text-2xl leading-tight text-navy-900 sm:text-4xl">{instagramConfig.sectionTitle}</h2>
            </div>
          </div>
          <a href={profileUrl} {...ext} className="hidden min-h-11 shrink-0 items-center gap-2 rounded-full border border-navy-900/15 px-5 text-sm font-semibold text-navy-900 transition hover:border-emerald-deep hover:text-emerald-deep sm:inline-flex">Visit profile <ArrowRight className="h-4 w-4" aria-hidden /></a>
        </Reveal>
        <Reveal delay={0.05}><p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">{instagramConfig.sectionSubtitle}</p></Reveal>

        {videos.length > 0 ? (
          <Reveal blur={false} delay={0.1} className="mt-6 sm:mt-9">
            <ul className="snap-row [--snap-w:46%] sm:grid-cols-3 lg:grid-cols-5">
              {videos.map((video, i) => (
                <li key={video.id}>
                  <a href={isInstagramUrl(video.url) ? video.url : profileUrl} {...ext} aria-label={`Watch reel: ${video.title}`} className={`on-dark group relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-3.5 text-ivory shadow-soft transition duration-300 hover:-translate-y-1.5 hover:shadow-lift active:scale-[.97] sm:rounded-3xl sm:p-4 ${palettes[i % palettes.length]}`}>
                    <span aria-hidden className="finance-grid absolute inset-0 opacity-40 [mask-image:linear-gradient(135deg,#000,transparent_70%)]" />
                    <span aria-hidden className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10 blur-2xl transition-transform duration-500 group-hover:scale-150" />
                    <span className="relative flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/70">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-black/25 px-2 py-1 backdrop-blur"><Instagram className="h-3 w-3" />Reel</span>
                      <span className="font-serif text-lg tracking-normal text-ivory/40">{String(i + 1).padStart(2, '0')}</span>
                    </span>
                    <span className="relative mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/15 backdrop-blur transition duration-300 group-hover:scale-110 group-hover:bg-gold group-hover:text-navy-950 sm:h-14 sm:w-14">
                      <span aria-hidden className="ping-soft absolute inset-0 isolate rounded-full text-white/30" />
                      <Play className="h-5 w-5 translate-x-0.5 fill-current" aria-hidden />
                    </span>
                    <span className="relative">
                      <span className="line-clamp-3 block text-[13px] font-medium leading-snug sm:text-sm">{video.title}</span>
                      <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-widest text-gold-light">Watch <ArrowUpRight className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden /></span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={profileUrl} {...ext} className="mt-1 flex min-h-11 items-center justify-center gap-2 rounded-full border border-navy-900/15 text-sm font-semibold text-navy-900 sm:hidden">Visit profile <ArrowRight className="h-4 w-4" aria-hidden /></a>
          </Reveal>
        ) : (
          <div className="mt-8 rounded-3xl border border-dashed border-navy-900/15 bg-white p-8 text-center shadow-soft"><Instagram className="mx-auto h-8 w-8 text-emerald-deep" aria-hidden /><p className="mt-4 font-serif text-2xl text-navy-900">New insights are on the way.</p><p className="mt-2 text-sm text-ink/65">Add active reel URLs to <code className="rounded bg-ivory-100 px-1.5 py-0.5">src/config/instagram.json</code> to display them here.</p></div>
        )}
      </div>
    </section>
  )
}
