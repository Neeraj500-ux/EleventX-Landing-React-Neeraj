
import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
} from 'framer-motion'
import {
  Menu,
  X,
  ArrowUpRight,
  Sparkles,
  MessageCircle,
} from 'lucide-react'

import { navLinks } from '../data'
import { JOIN_URL } from '../config'

const ease = [0.22, 1, 0.36, 1]

/* =========================================
   PREMIUM LOGO
========================================= */

function Logo({ onClick }) {
  return (
    <a
      href="#top"
      onClick={onClick}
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

function JoinButton({ mobile = false, onClick }) {
  return (
    <a
      href={JOIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`group relative isolate items-center justify-center gap-3 overflow-hidden rounded-full bg-[#140A3C] font-bold text-white shadow-[0_8px_22px_-8px_rgba(20,10,60,0.5)] transition-all duration-300 hover:shadow-[0_10px_28px_-8px_rgba(255,61,110,0.5)] active:scale-[0.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A54F5] ${
        mobile
          ? 'flex w-full px-4 py-3.5 text-sm'
          : 'hidden shrink-0 py-2 pl-5 pr-2 text-sm lg:inline-flex'
      }`}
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

      {mobile && (
        <MessageCircle size={19} className="shrink-0" />
      )}

      <span className="relative whitespace-nowrap">
        {mobile ? 'Join EleventX Free' : 'Join Free'}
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
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('#top')
  const [hovered, setHovered] = useState(null)

  const headerRef = useRef(null)
  const toggleRef = useRef(null)
  const reduced = useReducedMotion()

  const { scrollYProgress } = useScroll()

  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  })

  /* =========================================
     SCROLL & ACTIVE SECTION
  ========================================= */

  useEffect(() => {
    let frame = null

    const update = () => {
      setScrolled(window.scrollY > 20)

      const offset =
        (headerRef.current?.offsetHeight || 80) + 40

      let current = '#top'

      navLinks.forEach(({ href }) => {
        if (!href.startsWith('#')) return

        const section = document.getElementById(
          href.slice(1)
        )

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          current = href
        }
      })

      setActive(current)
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

  /* =========================================
     MOBILE MENU SCROLL LOCK
  ========================================= */

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  /* =========================================
     CLOSE MENU ON DESKTOP RESIZE
  ========================================= */

  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)')

    const handleResize = () => {
      if (media.matches) {
        setOpen(false)
      }
    }

    handleResize()

    media.addEventListener('change', handleResize)

    return () => {
      media.removeEventListener('change', handleResize)
    }
  }, [])

  /* =========================================
     OUTSIDE CLICK
  ========================================= */

  useEffect(() => {
    if (!open) return

    const handleOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    )

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      )
    }
  }, [open])

  function handleNavigation(href) {
    setActive(href)
    setOpen(false)
  }

  return (
    <>
      {/* =====================================
          MOBILE BACKDROP
      ===================================== */}

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[48] bg-[#140A3C]/35 backdrop-blur-[5px] lg:hidden"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* =====================================
          FLOATING HEADER
      ===================================== */}

      <header
        ref={headerRef}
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
          className={`relative mx-auto max-w-[1280px] overflow-hidden border transition-[background-color,box-shadow,border-color] duration-500 ${
            open
              ? 'rounded-[24px]'
              : 'rounded-[22px] lg:rounded-full'
          } ${
            scrolled || open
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

            <Logo
              onClick={() => handleNavigation('#top')}
            />

            {/* ===============================
                DESKTOP NAVIGATION
            =============================== */}

            <ul
              onMouseLeave={() => setHovered(null)}
              className="hidden min-w-0 items-center gap-0.5 rounded-full border border-[#140A3C]/[0.05] bg-[#140A3C]/[0.025] p-1 lg:flex xl:gap-1"
            >
              {navLinks.map(({ href, label }) => {
                const isActive = active === href
                const isHighlighted =
                  hovered === href ||
                  (hovered === null && isActive)

                return (
                  <li
                    key={href}
                    className="relative"
                    onMouseEnter={() => setHovered(href)}
                  >
                    <a
                      href={href}
                      onClick={() =>
                        handleNavigation(href)
                      }
                      aria-current={
                        isActive ? 'location' : undefined
                      }
                      className={`relative isolate flex items-center justify-center whitespace-nowrap rounded-full px-3 py-2.5 text-[13px] font-semibold transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6A54F5] xl:px-5 xl:text-sm ${
                        isActive
                          ? 'text-[#6A54F5]'
                          : 'text-[#140A3C]/65 hover:text-[#140A3C]'
                      }`}
                    >
                      {isHighlighted && (
                        <motion.span
                          layoutId="eleventx-nav-pill"
                          className="absolute inset-0 -z-10 rounded-full border border-white bg-white shadow-[0_3px_12px_rgba(20,10,60,0.06)]"
                          transition={
                            reduced
                              ? { duration: 0 }
                              : {
                                  type: 'spring',
                                  stiffness: 350,
                                  damping: 30,
                                }
                          }
                        />
                      )}

                      <span className="relative">
                        {label}
                      </span>

                      {isActive && (
                        <motion.span
                          layoutId="eleventx-active-dot"
                          className="absolute bottom-[3px] left-1/2 h-[3px] w-3 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#6A54F5] to-[#FF3D6E]"
                          transition={{
                            duration: reduced ? 0 : 0.3,
                          }}
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>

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

            <div className="flex shrink-0 items-center gap-2 lg:hidden">
              <a
                href={JOIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
                className="hidden items-center gap-1.5 rounded-full bg-[#140A3C] px-3.5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#6A54F5] min-[375px]:inline-flex sm:px-5 sm:text-sm"
              >
                Join Free
                <ArrowUpRight
                  size={15}
                  className="text-[#FFB800]"
                />
              </a>

              <button
                ref={toggleRef}
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={
                  open ? 'Close menu' : 'Open menu'
                }
                className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-[15px] border transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6A54F5] active:scale-95 ${
                  open
                    ? 'border-[#140A3C] bg-[#140A3C] text-white'
                    : 'border-[#140A3C]/[0.07] bg-[#140A3C]/[0.04] text-[#140A3C] hover:bg-[#140A3C]/10'
                }`}
              >
                <AnimatePresence
                  mode="wait"
                  initial={false}
                >
                  <motion.span
                    key={open ? 'close' : 'menu'}
                    initial={{
                      opacity: 0,
                      rotate: reduced ? 0 : -45,
                      scale: reduced ? 1 : 0.8,
                    }}
                    animate={{
                      opacity: 1,
                      rotate: 0,
                      scale: 1,
                    }}
                    exit={{
                      opacity: 0,
                      rotate: reduced ? 0 : 45,
                      scale: reduced ? 1 : 0.8,
                    }}
                    transition={{
                      duration: reduced ? 0 : 0.15,
                    }}
                    className="grid place-items-center"
                  >
                    {open ? (
                      <X size={22} strokeWidth={2} />
                    ) : (
                      <Menu size={22} strokeWidth={2} />
                    )}
                  </motion.span>
                </AnimatePresence>
              </button>
            </div>
          </nav>

          {/* =================================
              MOBILE DROPDOWN
          ================================= */}

          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                id="mobile-menu"
                initial={{
                  height: 0,
                  opacity: 0,
                }}
                animate={{
                  height: 'auto',
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{
                  duration: reduced ? 0 : 0.35,
                  ease,
                }}
                className="relative overflow-hidden lg:hidden"
              >
                <div className="max-h-[calc(100dvh-100px)] overflow-y-auto overscroll-contain border-t border-[#140A3C]/[0.06] px-3 pb-4 pt-4 sm:px-5 sm:pb-5">

                  {/* Menu heading */}

                  <div className="mb-3 flex items-center justify-between px-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#140A3C]/40">
                      Navigation
                    </span>

                    <span className="flex items-center gap-1.5 text-[10px] font-semibold text-[#6A54F5]">
                      <Sparkles size={12} />
                      Explore EleventX
                    </span>
                  </div>

                  {/* Mobile links */}

                  <ul className="space-y-1.5">
                    {navLinks.map(({ href, label }, index) => {
                      const isActive = active === href

                      return (
                        <motion.li
                          key={href}
                          initial={{
                            opacity: 0,
                            x: reduced ? 0 : -12,
                          }}
                          animate={{
                            opacity: 1,
                            x: 0,
                          }}
                          transition={{
                            duration: reduced ? 0 : 0.3,
                            delay: reduced
                              ? 0
                              : index * 0.045,
                            ease,
                          }}
                        >
                          <a
                            href={href}
                            onClick={() =>
                              handleNavigation(href)
                            }
                            aria-current={
                              isActive
                                ? 'location'
                                : undefined
                            }
                            className={`group flex items-center justify-between gap-3 rounded-[16px] border px-3 py-3 transition-all duration-300 sm:px-4 ${
                              isActive
                                ? 'border-[#6A54F5]/10 bg-[#6A54F5]/[0.07] text-[#6A54F5]'
                                : 'border-transparent text-[#140A3C]/80 hover:border-[#140A3C]/5 hover:bg-[#140A3C]/[0.03]'
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span
                                className={`grid h-8 w-8 shrink-0 place-items-center rounded-[10px] text-[10px] font-extrabold ${
                                  isActive
                                    ? 'bg-[#6A54F5] text-white'
                                    : 'bg-[#140A3C]/5 text-[#140A3C]/45'
                                }`}
                              >
                                {String(index + 1).padStart(
                                  2,
                                  '0'
                                )}
                              </span>

                              <span className="text-sm font-bold sm:text-base">
                                {label}
                              </span>
                            </span>

                            <ArrowUpRight
                              size={18}
                              className={`shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
                                isActive
                                  ? 'text-[#6A54F5]'
                                  : 'text-[#140A3C]/25'
                              }`}
                            />
                          </a>
                        </motion.li>
                      )
                    })}
                  </ul>

                  {/* =========================
                      MOBILE COMMUNITY CARD
                  ========================= */}

                  <motion.div
                    initial={{
                      opacity: 0,
                      y: reduced ? 0 : 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      duration: reduced ? 0 : 0.4,
                      delay: reduced
                        ? 0
                        : navLinks.length * 0.045,
                      ease,
                    }}
                    className="relative mt-5 overflow-hidden rounded-[22px] border border-[#6A54F5]/10 bg-gradient-to-br from-[#F1EEFF] via-[#FFF0F5] to-[#FFF7E4] p-4 sm:p-5"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#FFB800]/20 blur-2xl"
                    />

                    <div className="relative flex items-center gap-3">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-gradient-to-br from-[#6A54F5] to-[#FF3D6E] text-white shadow-[0_8px_20px_-8px_rgba(106,84,245,0.5)]">
                        <MessageCircle size={22} />
                      </span>

                      <div>
                        <p className="font-display text-sm font-extrabold text-[#140A3C] sm:text-base">
                          Your growth starts here.
                        </p>

                        <p className="mt-1 text-[11px] leading-relaxed text-[#140A3C]/60 sm:text-xs">
                          Join our free WhatsApp community.
                        </p>
                      </div>
                    </div>

                    <div className="relative mt-4">
                      <JoinButton
                        mobile
                        onClick={() => setOpen(false)}
                      />
                    </div>

                    <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[10px] font-medium text-[#140A3C]/55">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#12B5A0]" />
                      100% Free · No registration fees
                    </p>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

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
