import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Problem from './components/Problem'
import Idea from './components/Idea'
import Inside from './components/Inside'
import VideoIntro from './components/VideoIntro'
import Audience from './components/Audience'
import NotNeeded from './components/NotNeeded'
import Difference from './components/Difference'
import CommunityPromise from './components/CommunityPromise'
import Cost from './components/Cost'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        {/* 1. Hero */}
        <Hero />

        {/* 2. Career Reality */}
        <Problem />

        {/* 3. The Big Idea */}
        <Idea />

        {/* 5. Inside the Community */}
        <Inside />

        {/* 6. Meet the Founder */}
        <VideoIntro />

        {/* 8. Elevent X Is for You (merge these two) */}
        <Audience />
        <NotNeeded />

        {/* 9. Value and Differentiation (merge these three) */}
        <Difference />
        <CommunityPromise />
        <Cost />

        {/* 11. FAQs */}
        <Faq />

        {/* 12. Final Joining */}
        <FinalCta />
      </main>
    </MotionConfig>
  )
}