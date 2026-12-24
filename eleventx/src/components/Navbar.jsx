import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import { JOIN_URL } from '../config'

const ease = [0.22, 1, 0.36, 1]

/* Sharp, X-inspired angled corners */
const cut = (s) => ({
  clipPath: `polygon(${s}px 0, 100% 0, 100% calc(100% - ${s}px), calc(100% - ${s}px) 100%, 0 100%, 0 ${s}px)`,
})

function Logo() {
  return (
    <a href="#top" aria-label="EleventX home" className="block w-28 min-w-0 shrink min-[375px]:w-36 sm:w-48">
      <img src="/Neeraj.png" alt="EleventX" width="2172" height="724" className="w-full" />
    </a>
  )
}

/* Isi button ko baaki sections me bhi use karein */
export function JoinButton({ label = 'Join Free', className = '' }) {
  return (
    <a
      href={JOIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={cut(10)}
      className={`group inline-flex min-h-11 shrink-0 items-center justify-center gap-2 whitespace-nowrap bg-[#140A3C] px-3.5 text-xs font-bold text-white transition-colors duration-300 hover:bg-[#6A54F5] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#FFB800] sm:px-5 sm:text-sm ${className}`}
    >
      {label}
      <ArrowUpRight
        size={16}
        strokeWidth={2.5}
        aria-hidden="true"
        className="text-[#FFB800] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  )
}

/* Glowing green community indicator */
function CommunityDot() {
  return (
    <div className="flex items-center gap-2">
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute h-full w-full rounded-full bg-[#22C55E] opacity-60 motion-safe:animate-ping" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-[#22C55E] shadow-[0_0_10px_2px_rgba(34,197,94,0.7)]" />
      </span>
      <span className="sr-only whitespace-nowrap text-xs font-bold text-[#140A3C]/70 sm:not-sr-only">
        Free Community
      </span>
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-2.5 pt-2.5 sm:px-6 sm:pt-4 lg:px-8">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: -24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : 0.7, ease }}
        className={`mx-auto max-w-[1280px] transition-[filter] duration-500 ${
          scrolled
            ? 'drop-shadow-[0_12px_20px_rgba(20,10,60,0.22)]'
            : 'drop-shadow-[0_6px_14px_rgba(20,10,60,0.12)]'
        }`}
      >
        <div style={cut(16)} className="relative bg-white/95">
          <nav
            aria-label="Main navigation"
            className="flex h-[64px] items-center justify-between gap-2 px-3 sm:h-[72px] sm:px-5"
          >
            <Logo />
            <div className="flex shrink-0 items-center gap-3 sm:gap-5">
              <CommunityDot />
              <JoinButton />
            </div>
          </nav>

          <motion.div
            style={{ scaleX: progress }}
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[3px] origin-left bg-gradient-to-r from-[#6A54F5] via-[#FF3D6E] to-[#FFB800]"
          />
        </div>
      </motion.div>
    </header>
  )
}