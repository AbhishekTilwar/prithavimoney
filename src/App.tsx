import { MotionConfig } from 'framer-motion'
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
import { Journey } from './components/Journey'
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

export default function App() {
  const service = serviceForPath(window.location.pathname)
  if (service) return <MotionConfig reducedMotion="user"><ServicePage service={service} /></MotionConfig>
  return <MotionConfig reducedMotion="user"><Loader /><ScrollProgress /><Navbar /><main><Hero /><About /><AdvertisementSection /><TrustStrip /><ServiceDiscovery /><Journey /><Why /><GoalSelector /><Calculator /><SipReference /><Learn /><ConsultCTA /><FAQ /><Contact /><InstagramGrid /><Legal /></main><Footer /><FloatingActions /></MotionConfig>
}
