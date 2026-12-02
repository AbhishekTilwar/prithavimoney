import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import { About } from './components/About'
import { AdvertisementSection } from './components/AdvertisementSection'
import { Calculator } from './components/Calculator'
import { Contact } from './components/Contact'
import { ConsultCTA } from './components/ConsultCTA'
import { FAQ } from './components/FAQ'
import { FloatingActions } from './components/FloatingActions'
import { Footer } from './components/Footer'
import { GoalSelector } from './components/GoalSelector'
import { Hero } from './components/Hero'
import { InstagramGrid } from './components/InstagramGrid'
import { Learn } from './components/Learn'
import { Legal } from './components/Legal'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { ServicePage } from './components/ServicePage'
import { ServiceDiscovery } from './components/ServiceDiscovery'
import { SipReference } from './components/SipReference'
import { TrustStrip } from './components/TrustStrip'
import { Why } from './components/Why'
import { serviceForPath } from './lib/services'

function StaticPage({ title, children }: { title: string; children: ReactNode }) {
  return <MotionConfig reducedMotion="user"><Loader /><ScrollProgress /><Navbar /><main className="pt-20"><section className="section"><div className="container-x"><p className="eyebrow">Prithavi Money</p><h1 className="h2 mt-4">{title}</h1>{children}</div></section><Contact /></main><Footer /><FloatingActions /></MotionConfig>
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const service = serviceForPath(path)
  if (service) return <MotionConfig reducedMotion="user"><ServicePage service={service} /></MotionConfig>
  if (path === '/faq') return <StaticPage title="Frequently Asked Questions"><FAQ /></StaticPage>
  if (path === '/illustrations') return <StaticPage title="Investment Illustrations"><p className="lead mt-6 max-w-2xl">Illustrations are informational examples only. Actual returns are market-linked, can vary, and are never guaranteed.</p><div className="mt-10"><Calculator /></div></StaticPage>
  if (path === '/learn') return <StaticPage title="Learn"><Learn /></StaticPage>
  return <MotionConfig reducedMotion="user"><Loader /><ScrollProgress /><Navbar /><main><Hero /><TrustStrip /><About /><AdvertisementSection /><ServiceDiscovery /><Why /><GoalSelector /><Calculator /><SipReference /><ConsultCTA /><Contact /><InstagramGrid /><Legal /></main><Footer /><FloatingActions /></MotionConfig>
}
