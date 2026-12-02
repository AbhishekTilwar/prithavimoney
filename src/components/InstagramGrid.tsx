import { ArrowRight, Play } from 'lucide-react'
import { Instagram } from './BrandIcons'
import { LINKS, ext } from '../lib/constants'
import instagramConfig from '../config/instagram.json'
import { Reveal } from './Reveal'

type Video = { id: string; title: string; url: string; active: boolean }
const videos = (instagramConfig.videos as Video[]).filter((video) => video.active && video.url)

function isInstagramUrl(url: string) {
  try { return new URL(url).hostname.includes('instagram.com') } catch { return false }
}

export function InstagramGrid() {
  const profileUrl = instagramConfig.profileUrl || LINKS.instagram
  return (
    <section className="section bg-ivory-100" aria-labelledby="instagram-heading">
      <div className="container-x">
        <Reveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Instagram</p>
            <h2 id="instagram-heading" className="h2 mt-4">{instagramConfig.sectionTitle}</h2>
            <p className="lead mt-4 max-w-xl">{instagramConfig.sectionSubtitle}</p>
          </div>
          <a href={profileUrl} {...ext} className="inline-flex items-center gap-2 font-medium text-emerald-deep hover:underline">Visit profile <ArrowRight className="h-4 w-4" aria-hidden /></a>
        </Reveal>
        {videos.length > 0 ? (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((video) => (
              <li key={video.id}>
                <a href={isInstagramUrl(video.url) ? video.url : profileUrl} {...ext} className="group flex min-h-48 flex-col justify-between rounded-3xl border border-navy-900/[0.07] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-soft text-emerald-deep"><Play className="h-5 w-5 fill-current" aria-hidden /></span>
                  <span><span className="block text-xs uppercase tracking-widest text-ink/50">Reel</span><span className="mt-2 block font-serif text-2xl text-navy-900">{video.title}</span></span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-navy-900/15 bg-white p-8 text-center shadow-soft"><Instagram className="mx-auto h-8 w-8 text-emerald-deep" aria-hidden /><p className="mt-4 font-serif text-2xl text-navy-900">New insights are on the way.</p><p className="mt-2 text-sm text-ink/65">Add active reel URLs to <code className="rounded bg-ivory-100 px-1.5 py-0.5">src/config/instagram.json</code> to display them here.</p></div>
        )}
      </div>
    </section>
  )
}
