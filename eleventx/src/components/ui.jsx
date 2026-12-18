import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { JOIN_URL } from '../config'

export const Reveal = ({ children, delay = 0, className = '' }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.5, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
)

export const Cta = ({ children, tone = 'gold', className = '' }) => (
  <a
    href={JOIN_URL}
    target="_blank"
    rel="noopener noreferrer"
    className={`group inline-flex min-h-12 max-w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 text-center text-[15px] font-bold transition active:scale-[.98] sm:px-8 ${
      tone === 'gold'
        ? 'bg-marigold text-ink shadow-[0_12px_32px_-12px_rgba(247,168,27,.8)] hover:bg-[#ffbc3d]'
        : 'bg-ink text-white hover:bg-[#2c2370]'
    } ${className}`}
  >
    <span>{children}</span>
    <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
  </a>
)

const tones = { chalk: 'bg-chalk text-ink', mist: 'bg-mist text-ink', ink: 'bg-ink text-white' }

export const Section = ({ id, tone = 'chalk', children, className = '' }) => (
  <section id={id} className={`relative overflow-hidden ${tones[tone]} ${className}`}>
    <div className="relative mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">{children}</div>
  </section>
)

export const H2 = ({ children, className = '' }) => (
  <h2 className={`font-display text-[clamp(1.75rem,5.5vw,3.5rem)] font-extrabold leading-[1.13] tracking-[-0.045em] [text-wrap:balance] lg:text-[clamp(2rem,3.65vw,3.5rem)] ${className}`}>{children}</h2>
)
