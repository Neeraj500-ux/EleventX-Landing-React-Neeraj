import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutUs from './components/about'
import Video from './components/video'
import Problem from './components/Problem'
import Idea from './components/Idea'
import Inside from './components/Inside'
import VideoIntro from './components/VideoIntro'
import Audience from './components/Audience'
import Difference from './components/Difference'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import { About, Growth, Future } from './components/Career'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />

      <main>
        <Hero />
        <AboutUs />
        <Video />
        <Problem />
        <Idea />
        <About />
        <Inside />
        <VideoIntro />
        <Growth />
        <Audience />
        <Difference />
        <Future />
        <Faq />
        <FinalCta />
      </main>
    </MotionConfig>
  )
}