import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'
import { About } from './components/About'
import { AboutPage } from './components/AboutPage'
import { AdvertisementSection } from './components/AdvertisementSection'
import { Calculator } from './components/Calculator'
import { Contact } from './components/Contact'
import { ConsultationForm } from './components/ConsultationForm'
import { Admin } from './components/Admin'
import { Login } from './components/Login'
import { FAQ } from './components/FAQ'
import { FloatingActions } from './components/FloatingActions'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { InstagramGrid } from './components/InstagramGrid'
import { Learn } from './components/Learn'
import { Legal } from './components/Legal'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { ServicePage } from './components/ServicePage'
import { ServiceDiscovery } from './components/ServiceDiscovery'
import { ReviewsSection } from './components/ReviewsSection'
import { SipReference } from './components/SipReference'
import { TrustStrip } from './components/TrustStrip'
import { serviceForPath } from './lib/services'

function StaticPage({ title, children, bare = false }: { title: string; children: ReactNode; bare?: boolean }) {
  return <MotionConfig reducedMotion="user"><Loader /><ScrollProgress /><Navbar /><main className="page-in pt-20">
    <section className="pt-8 sm:pt-14"><div className="container-x"><p className="eyebrow">Prithavi Money</p><h1 className="h2 mt-3">{title}</h1></div></section>
    {bare ? <div className="-mt-4 sm:-mt-8">{children}</div> : <section className="pb-14 pt-2 sm:pb-20"><div className="container-x">{children}</div></section>}
    <Contact />
  </main><Footer /><FloatingActions /></MotionConfig>
}

export default function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/'
  const service = serviceForPath(path)
  if (service) return <MotionConfig reducedMotion="user"><ServicePage service={service} /></MotionConfig>
  if (path === '/about') return <MotionConfig reducedMotion="user"><Loader /><ScrollProgress /><Navbar /><main className="page-in"><AboutPage /><Contact /></main><Footer /><FloatingActions /></MotionConfig>
  if (path === '/login') return <Login />
  if (path === '/admin') return <Admin />
  if (path === '/consultation') return <MotionConfig reducedMotion="user"><Loader /><ScrollProgress /><Navbar /><main className="page-in pt-20"><section className="section"><div className="container-x"><p className="eyebrow">Prithavi Money</p><h1 className="h2 mt-4">Book a consultation</h1><p className="lead mt-6 max-w-2xl">Tell us what you are planning, and we will help you find a clear next step.</p><div className="mt-10 max-w-3xl"><ConsultationForm /></div></div></section></main><Footer /><FloatingActions /></MotionConfig>
  if (path === '/faq') return <StaticPage bare title="Frequently Asked Questions"><FAQ /></StaticPage>
  if (path === '/legal') return <StaticPage bare title="Legal & Support"><Legal /></StaticPage>
  if (path === '/illustrations') return <StaticPage title="Investment Illustrations"><p className="lead mt-6 max-w-2xl">Illustrations are informational examples only. Actual returns are market-linked, can vary, and are never guaranteed.</p><div className="mt-10"><Calculator /></div></StaticPage>
  if (path === '/learn') return <StaticPage bare title="Learn"><Learn /></StaticPage>
  return <MotionConfig reducedMotion="user"><Loader /><ScrollProgress /><Navbar /><main><Hero /><TrustStrip /><About /><AdvertisementSection /><ReviewsSection /><ServiceDiscovery /><SipReference /><Contact /><InstagramGrid /></main><Footer /><FloatingActions /></MotionConfig>
}
