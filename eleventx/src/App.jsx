import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VideoIntro from './components/VideoIntro'
import Problem from './components/Problem'
import Idea from './components/Idea'
import Audience from './components/Audience'
import Inside from './components/Inside'
import Difference from './components/Difference'
import NotNeeded from './components/NotNeeded'
import Cost from './components/Cost'
import CommunityPromise from './components/CommunityPromise'
import Steps from './components/Steps'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <VideoIntro />
        <Problem />
        <Idea />
        <Audience />
        <Inside />
        <Difference />
        <NotNeeded />
        <Cost />
        <CommunityPromise />
        <Steps />
        <Faq />
        <FinalCta />
      </main>
    </MotionConfig>
  )
}