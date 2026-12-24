import { ArrowUpRight } from 'lucide-react'
import { JOIN_URL } from '../config'
import { track } from '../tracking'

export function Cta({ children = 'Join EleventX Free', className = '' }) {
  return (
    <a href={JOIN_URL} target="_blank" rel="noopener noreferrer"
      onClick={event => track('join_click', event.currentTarget.closest('section')?.id || 'header')}
      className={`join group inline-flex min-h-12 items-center justify-center gap-2 whitespace-nowrap bg-marigold px-6 font-bold text-ink transition-colors hover:bg-[#ffbb48] ${className}`}>
      {children}
      <ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
    </a>
  )
}

export const Section = ({ id, children, className = '' }) => (
  <section id={id} className={`relative overflow-hidden ${className}`}>
    <div className="relative mx-auto max-w-6xl px-5 py-11 sm:px-9 sm:py-16 lg:py-20">{children}</div>
  </section>
)

export const Label = ({ children }) => <p className="label">{children}</p>
export const H2 = ({ children, className = '' }) => (
  <h2 className={`font-display text-[clamp(1.9rem,4vw,3.4rem)] font-extrabold leading-[1.07] tracking-[-.04em] [text-wrap:balance] ${className}`}>{children}</h2>
)
