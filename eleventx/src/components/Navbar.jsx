
import { useEffect, useState } from 'react'
import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

import { JOIN_URL } from '../config'

const ease = [0.22, 1, 0.36, 1]

/* =========================================
   PREMIUM LOGO
========================================= */

function Logo() {
  return (
    <a
      href="#top"
      aria-label="EleventX home"
      className="group flex shrink-0 items-center gap-2.5"
    >
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-[13px] bg-[#140A3C] shadow-[0_6px_15px_rgba(20,10,60,0.2)] transition-transform duration-500 motion-safe:group-hover:-rotate-6 sm:h-11 sm:w-11">

        <span className="absolute inset-0 rounded-[13px] bg-gradient-to-br from-white/15 to-transparent" />

        <span className="relative font-display text-lg font-black tracking-[-0.12em] text-[#FFB800]">
          11<span className="text-white">X</span>
        </span>

        <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-[#FF3D6E] ring-2 ring-white" />
      </span>

      <span className="flex flex-col">
        <span className="font-display text-[21px] font-extrabold leading-none tracking-[-0.055em] text-[#140A3C] sm:text-[25px]">
          Eleven
          <span className="bg-gradient-to-r from-[#FF3D6E] to-[#FFB800] bg-clip-text text-transparent">
            X
          </span>
        </span>

        <span className="mt-1 hidden text-[8px] font-bold uppercase tracking-[0.18em] text-[#140A3C]/45 sm:block">
          Learn. Connect. Grow.
        </span>
      </span>
    </a>
  )
}

/* =========================================
   PREMIUM JOIN BUTTON
========================================= */

function JoinButton() {
  return (
    <a
      href={JOIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative isolate hidden shrink-0 items-center justify-center gap-3 overflow-hidden rounded-full bg-[#140A3C] py-2 pl-5 pr-2 text-sm font-bold text-white shadow-[0_8px_22px_-8px_rgba(20,10,60,0.5)] transition-all duration-300 hover:shadow-[0_10px_28px_-8px_rgba(255,61,110,0.5)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A54F5] lg:inline-flex"
    >
      {/* Gradient hover */}

      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#6A54F5] via-[#E93679] to-[#FF3D6E] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      {/* Button shine */}

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 skew-x-[-25deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-700 group-hover:left-[150%]"
      />

      <span className="relative whitespace-nowrap">
        Join Free
      </span>

      <span className="relative grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#FFB800] text-[#140A3C] transition-colors duration-300 group-hover:bg-white">
        <ArrowUpRight
          size={17}
          strokeWidth={2.5}
          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      </span>
    </a>
  )
}

/* =========================================
   MAIN NAVBAR
========================================= */

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)

  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll()

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  })

  /* =========================================
     SCROLL STATE
  ========================================= */

  useEffect(() => {
    let frame = null

    const update = () => {
      setScrolled(window.scrollY > 20)
      frame = null
    }

    const onScroll = () => {
      if (frame === null) {
        frame = window.requestAnimationFrame(update)
      }
    }

    update()

    window.addEventListener('scroll', onScroll, {
      passive: true,
    })

    window.addEventListener('resize', onScroll)

    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)

      if (frame !== null) {
        window.cancelAnimationFrame(frame)
      }
    }
  }, [])

  return (
    <>
      {/* =====================================
          FLOATING HEADER
      ===================================== */}

      <header
        className="fixed inset-x-0 top-0 z-50 px-2.5 pt-2.5 sm:px-6 sm:pt-4 lg:px-8"
      >
        <motion.div
          initial={
            reduced
              ? false
              : { opacity: 0, y: -24, scale: 0.98 }
          }
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: reduced ? 0 : 0.7,
            ease,
          }}
          className={`relative mx-auto max-w-[1280px] overflow-hidden rounded-[22px] border transition-[background-color,box-shadow,border-color] duration-500 lg:rounded-full ${
            scrolled
              ? 'border-[#140A3C]/10 bg-white/95 shadow-[0_16px_45px_-18px_rgba(20,10,60,0.25)] backdrop-blur-2xl'
              : 'border-white/90 bg-white/75 shadow-[0_8px_30px_-15px_rgba(20,10,60,0.12)] backdrop-blur-xl'
          }`}
        >
          {/* Subtle gradient lighting */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#6A54F5]/[0.025] via-transparent to-[#FFB800]/[0.045]"
          />

          {/* =================================
              NAVIGATION BAR
          ================================= */}

          <nav
            aria-label="Main navigation"
            className="relative flex h-[64px] items-center justify-between gap-3 pl-3 pr-2.5 sm:h-[72px] sm:pl-5 sm:pr-3 lg:gap-5 lg:pl-6"
          >
            {/* Logo */}

            <Logo />

            {/* ===============================
                DESKTOP CTA
            =============================== */}

            <div className="hidden shrink-0 items-center gap-4 lg:flex">
              <div className="hidden items-center gap-1.5 2xl:flex">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#12B5A0] opacity-60 motion-safe:animate-ping" />

                  <span className="relative h-2 w-2 rounded-full bg-[#12B5A0]" />
                </span>

                <span className="whitespace-nowrap text-[10px] font-bold text-[#140A3C]/55">
                  Free Community
                </span>
              </div>

              <JoinButton />
            </div>

            {/* ===============================
                MOBILE CONTROLS
            =============================== */}

            <div className="flex shrink-0 items-center lg:hidden">
              <a
                href={JOIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-1.5 rounded-full bg-[#140A3C] px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#6A54F5] min-[375px]:inline-flex sm:px-5 sm:text-sm"
              >
                Join Free
                <ArrowUpRight
                  size={15}
                  className="text-[#FFB800]"
                />
              </a>
            </div>
          </nav>

          {/* =================================
              SCROLL PROGRESS INDICATOR
          ================================= */}

          <motion.div
            style={{ scaleX: progress }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-[#6A54F5] via-[#FF3D6E] to-[#FFB800]"
          />
        </motion.div>
      </header>
    </>
  )
}
