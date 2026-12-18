import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks } from '../data'
import { JOIN_URL } from '../config'

const ease = [0.22, 1, 0.36, 1]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // close on Escape + lock body scroll while mobile menu is open
  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease }}
        className={`relative mx-auto max-w-6xl overflow-hidden rounded-2xl border transition-all duration-500 md:rounded-full ${
          scrolled || open
            ? 'border-ink/10 bg-white/85 shadow-[0_10px_40px_-12px_rgba(20,10,60,0.25)] backdrop-blur-xl'
            : 'border-ink/5 bg-white/55 shadow-[0_2px_12px_rgba(20,10,60,0.05)] backdrop-blur-lg'
        }`}
      >
        <nav className="flex h-14 items-center justify-between pl-4 pr-2 sm:pl-6" aria-label="Main">
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-2.5" aria-label="EleventX home">
            <span className="relative grid h-8 w-8 place-items-center rounded-xl bg-ink shadow-md transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-105">
              <span className="font-display text-[13px] font-extrabold tracking-tighter text-marigold">11</span>
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-hibiscus ring-2 ring-white" />
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-ink">
              Eleven
              <span className="bg-gradient-to-r from-hibiscus to-marigold bg-clip-text text-transparent">X</span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative block rounded-full px-4 py-2 text-sm font-medium text-ink/65 transition-colors duration-300 hover:text-ink"
                >
                  <span className="absolute inset-0 -z-0 scale-90 rounded-full bg-ink/[0.05] opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100" />
                  <span className="relative">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <a
            href={JOIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative hidden items-center gap-2 overflow-hidden rounded-full bg-ink py-2.5 pl-5 pr-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(20,10,60,0.6)] transition-transform duration-300 hover:scale-[1.03] active:scale-95 md:inline-flex"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-hibiscus to-marigold opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <span className="relative transition-colors duration-300 group-hover:text-ink">Join free</span>
            <span className="relative grid h-6 w-6 place-items-center rounded-full bg-marigold text-ink transition-all duration-300 group-hover:bg-ink group-hover:text-marigold">
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-45" aria-hidden="true" />
            </span>
          </a>

          {/* Mobile toggle */}
          <button
            className="relative grid h-10 w-10 place-items-center rounded-full bg-ink/[0.05] text-ink transition-colors hover:bg-ink/10 md:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'm'}
                initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
                transition={{ duration: 0.2 }}
                className="grid place-items-center"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.4, ease }}
              className="overflow-hidden md:hidden"
            >
              <div className="border-t border-ink/10 px-4 pb-5 pt-2">
                <ul className="flex flex-col">
                  {navLinks.map((l, i) => (
                    <motion.li
                      key={l.href}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.05, duration: 0.4, ease }}
                      className="border-b border-ink/5 last:border-0"
                    >
                      <a
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between py-3.5 text-base font-semibold text-ink/85"
                      >
                        {l.label}
                        <ArrowUpRight className="h-4 w-4 text-ink/30 transition group-hover:text-hibiscus" aria-hidden="true" />
                      </a>
                    </motion.li>
                  ))}
                </ul>

                <motion.a
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12 + navLinks.length * 0.05, duration: 0.4, ease }}
                  href={JOIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="mt-4 flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-center text-base font-bold text-white shadow-lg"
                >
                  Join EleventX free
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-marigold text-ink">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </motion.a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scroll progress line */}
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-hibiscus via-[#ff6a3d] to-marigold"
          aria-hidden="true"
        />
      </motion.div>
    </header>
  )
}