import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { X, Sprout, ArrowUpRight } from 'lucide-react'
import { Section, H2, Reveal } from './ui'
import { notNeeded } from '../data'

/* ---- Brand palette ---- */
const NAVY = '#223B63'
const ORANGE = '#FF9718'
const PURPLE = '#854278'
const CHARCOAL = '#474747'
const EASE = [0.22, 1, 0.36, 1]

/* Each row cycles through the three brand accents */
const accents = [
  { main: ORANGE, alt: PURPLE, tint: 'rgba(255,151,24,0.12)', line: 'rgba(255,151,24,0.35)', glow: 'rgba(255,151,24,0.45)' },
  { main: PURPLE, alt: NAVY, tint: 'rgba(133,66,120,0.10)', line: 'rgba(133,66,120,0.33)', glow: 'rgba(133,66,120,0.4)' },
  { main: NAVY, alt: ORANGE, tint: 'rgba(34,59,99,0.08)', line: 'rgba(34,59,99,0.30)', glow: 'rgba(34,59,99,0.4)' },
]

/* ---------------- Left: "you don't need" row ---------------- */
function NeedRow({ text, index, reduce }) {
  const a = accents[index % accents.length]

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, x: -22 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: EASE }}
      whileHover={reduce ? {} : { x: 5 }}
      className="group relative min-w-0 rounded-2xl p-px"
    >
      {/* border: soft at rest, accent on hover */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] transition-opacity duration-300"
        style={{ background: `linear-gradient(120deg, ${a.line}, rgba(34,59,99,0.08) 50%, ${a.line})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `linear-gradient(120deg, ${a.main}, ${a.alt})` }}
      />
      {/* colored glow under the row */}
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -bottom-3 h-6 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: a.glow }}
      />

      <div
        className="relative flex min-w-0 items-center gap-3 overflow-hidden rounded-[15px] bg-white px-3.5 py-3 sm:gap-4 sm:px-4 sm:py-3.5"
        style={{ boxShadow: '0 16px 30px -22px rgba(34,59,99,0.4)' }}
      >
        {/* tinted wash on the left */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
          style={{ background: `linear-gradient(90deg, ${a.tint}, transparent)` }}
        />
        {/* left accent bar */}
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full transition-all duration-300 group-hover:bottom-2 group-hover:top-2"
          style={{ background: `linear-gradient(180deg, ${a.main}, ${a.alt})` }}
        />

        {/* gradient X badge */}
        <motion.span
          initial={reduce ? false : { scale: 0, rotate: -90 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 + index * 0.07 }}
          className="relative ml-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-white sm:h-9 sm:w-9"
          style={{
            background: `linear-gradient(145deg, ${a.main}, ${a.alt})`,
            boxShadow: `inset 0 1px 0 rgba(255,255,255,0.4), 0 8px 16px -6px ${a.glow}`,
          }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border transition-all duration-500 group-hover:scale-[1.45] group-hover:opacity-0"
            style={{ borderColor: a.main }}
          />
          <X
            className="relative h-4 w-4 transition-transform duration-300 group-hover:rotate-90 sm:h-[18px] sm:w-[18px]"
            strokeWidth={3}
            aria-hidden="true"
          />
        </motion.span>

        {/* text + drawn strike line */}
        <span
          className="relative min-w-0 flex-1 break-words text-[15px] font-semibold leading-snug sm:text-[17px]"
          style={{ color: CHARCOAL }}
        >
          {text}
          <motion.span
            aria-hidden="true"
            initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.6, delay: 0.4 + index * 0.1, ease: EASE }}
            className="absolute inset-x-0 top-1/2 h-[2px] origin-left rounded-full"
            style={{ background: a.main, opacity: 0.55 }}
          />
        </span>

        {/* index chip */}
        <span
          className="relative hidden shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.18em] min-[400px]:block"
          style={{ color: a.main, borderColor: a.line, background: a.tint }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
    </motion.li>
  )
}

/* ---------------- Right: the one thing card ---------------- */
function GrowCard({ reduce }) {
  const ref = useRef(null)

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  /* decorative rising bars (no data implied) */
  const bars = [26, 38, 32, 52, 64, 80, 100]

  return (
    <Reveal delay={0.1} className="h-full min-w-0">
      <div
        ref={ref}
        onPointerMove={onMove}
        className="group relative h-full min-w-0 rounded-[24px] p-px sm:rounded-[32px]"
        style={{ '--mx': '50%', '--my': '25%' }}
      >
        {/* animated 4-color border */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit]"
          style={{
            backgroundImage: `linear-gradient(120deg, ${NAVY}, ${PURPLE}, ${ORANGE}, ${NAVY})`,
            backgroundSize: '300% 300%',
          }}
          animate={reduce ? {} : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        {/* outer glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-8 -bottom-5 h-10 rounded-full blur-2xl"
          style={{ background: ORANGE, opacity: 0.42 }}
        />

        <div
          className="relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[23px] sm:rounded-[31px]"
          style={{ background: `linear-gradient(150deg, #FFB347 0%, ${ORANGE} 50%, #F98600 100%)`, color: NAVY }}
        >
          {/* light + purple depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-14 -top-14 h-56 w-56 rounded-full blur-3xl"
            style={{ background: '#FFFFFF', opacity: 0.38 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-16 top-1/3 h-56 w-56 rounded-full blur-3xl"
            style={{ background: PURPLE, opacity: 0.3 }}
          />
          {/* cursor spotlight (desktop only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 lg:block lg:group-hover:opacity-100"
            style={{ background: 'radial-gradient(380px circle at var(--mx) var(--my), rgba(255,255,255,0.35), transparent 65%)' }}
          />
          {/* navy grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(${NAVY}12 1px, transparent 1px), linear-gradient(90deg, ${NAVY}12 1px, transparent 1px)`,
              backgroundSize: '34px 34px',
              maskImage: 'radial-gradient(ellipse 80% 60% at 30% 15%, black, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 30% 15%, black, transparent 75%)',
            }}
          />
          {/* orbit ring */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border sm:-right-20 sm:-top-20 sm:h-64 sm:w-64"
            style={{ borderColor: 'rgba(34,59,99,0.22)' }}
            animate={reduce ? {} : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          >
            <span
              className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: NAVY, boxShadow: `0 0 14px ${NAVY}99` }}
            />
            <div className="absolute inset-7 rounded-full border" style={{ borderColor: 'rgba(34,59,99,0.14)' }} />
          </motion.div>

          {/* ---- top content ---- */}
          <div className="relative p-5 sm:p-9 lg:p-11">
            <div className="flex items-center justify-between gap-3">
              <motion.span
                animate={reduce ? {} : { y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative grid h-12 w-12 shrink-0 place-items-center rounded-[16px] text-white sm:h-14 sm:w-14 sm:rounded-[18px]"
                style={{
                  background: `linear-gradient(145deg, ${NAVY}, ${PURPLE})`,
                  boxShadow: `inset 0 1px 0 rgba(255,255,255,0.35), 0 14px 28px -10px ${NAVY}aa`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-1.5 top-1 h-1/2 rounded-t-[12px] bg-gradient-to-b from-white/30 to-transparent"
                />
                <Sprout className="relative h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2} aria-hidden="true" />
              </motion.span>

              <span
                className="inline-flex min-w-0 items-center gap-2 rounded-full border bg-white/50 px-3 py-1 backdrop-blur"
                style={{ borderColor: 'rgba(34,59,99,0.25)' }}
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: PURPLE }} />
                <span className="truncate text-[10px] font-bold uppercase tracking-[0.18em] sm:text-[11px]">
                  Just one thing
                </span>
              </span>
            </div>

            <div className="mt-7 min-w-0 sm:mt-9">
              <p className="text-base font-semibold sm:text-lg" style={{ color: NAVY }}>
                You simply need one thing:
              </p>
              <p
                className="mt-3 break-words font-display text-[clamp(1.9rem,7vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em]"
                style={{ color: NAVY }}
              >
                The willingness to{' '}
                <span className="relative inline-block">
                  <motion.span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(90deg, ${PURPLE}, ${NAVY}, ${PURPLE})`,
                      backgroundSize: '200% 100%',
                    }}
                    animate={reduce ? {} : { backgroundPosition: ['0% 50%', '200% 50%'] }}
                    transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
                  >
                    grow.
                  </motion.span>
                  <motion.span
                    aria-hidden="true"
                    initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.5, ease: EASE }}
                    className="absolute inset-x-0 -bottom-1 h-[4px] origin-left rounded-full"
                    style={{ background: `linear-gradient(90deg, ${NAVY}, ${PURPLE})` }}
                  />
                </span>
              </p>
            </div>
          </div>

          {/* ---- bottom navy growth panel ---- */}
          <div
            aria-hidden="true"
            className="relative mx-3 mb-3 overflow-hidden rounded-[18px] p-4 sm:mx-4 sm:mb-4 sm:rounded-[22px] sm:p-5"
            style={{
              background: `linear-gradient(160deg, ${NAVY}, #182B4A)`,
              boxShadow: '0 18px 36px -18px rgba(24,43,74,0.8), inset 0 1px 0 rgba(255,255,255,0.12)',
            }}
          >
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full blur-3xl"
              style={{ background: PURPLE, opacity: 0.5 }}
            />
            <div className="relative flex items-end justify-between gap-3">
              <div className="flex h-14 min-w-0 flex-1 items-end gap-1.5 sm:h-[72px] sm:gap-2">
                {bars.map((h, i) => (
                  <motion.span
                    key={i}
                    initial={reduce ? { height: `${h}%` } : { height: '8%' }}
                    whileInView={{ height: `${h}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.09, ease: EASE }}
                    className="min-w-0 flex-1 rounded-t-md"
                    style={{
                      background:
                        i === bars.length - 1
                          ? `linear-gradient(180deg, ${ORANGE}, #FFC36B)`
                          : `linear-gradient(180deg, ${PURPLE}, rgba(133,66,120,0.25))`,
                      boxShadow: i === bars.length - 1 ? `0 0 18px ${ORANGE}88` : 'none',
                    }}
                  />
                ))}
              </div>
              <motion.span
                animate={reduce ? {} : { y: [0, -5, 0], x: [0, 3, 0] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full sm:h-12 sm:w-12"
                style={{
                  background: ORANGE,
                  color: NAVY,
                  boxShadow: `0 10px 24px -8px ${ORANGE}cc`,
                }}
              >
                <ArrowUpRight className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.75} />
              </motion.span>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

/* ---------------- Section ---------------- */
export default function NotNeeded() {
  const reduce = useReducedMotion()
  const items = Array.isArray(notNeeded) ? notNeeded : []

  return (
    <Section>
      {/* wrapper: no horizontal scroll on any screen */}
      <div className="relative mx-auto w-full min-w-0 max-w-6xl" style={{ overflowX: 'clip' }}>
        {/* background accents */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute -left-16 top-0 h-52 w-52 rounded-full blur-[80px] sm:h-64 sm:w-64 sm:blur-[90px]"
            style={{ background: PURPLE, opacity: 0.12 }}
          />
          <div
            className="absolute -right-16 bottom-0 h-56 w-56 rounded-full blur-[90px] sm:h-72 sm:w-72 sm:blur-[100px]"
            style={{ background: ORANGE, opacity: 0.16 }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(${NAVY}0A 1px, transparent 1px), linear-gradient(90deg, ${NAVY}0A 1px, transparent 1px)`,
              backgroundSize: '48px 48px',
              maskImage: 'radial-gradient(ellipse 70% 60% at 30% 30%, black 20%, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 30% 30%, black 20%, transparent 75%)',
            }}
          />
        </div>

        <div className="relative mx-auto grid w-full min-w-0 max-w-2xl grid-cols-[minmax(0,1fr)] items-stretch gap-8 lg:max-w-none lg:grid-cols-2 lg:gap-14">
          {/* left */}
          <Reveal className="min-w-0">
            <div className="mb-4 flex items-center gap-3" aria-hidden="true">
              <span className="flex items-center gap-1">
                <span className="h-1 w-6 rounded-full" style={{ background: ORANGE }} />
                <span className="h-1 w-3 rounded-full" style={{ background: PURPLE }} />
                <span className="h-1 w-2 rounded-full" style={{ background: NAVY }} />
              </span>
              <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: CHARCOAL }}>
                No barriers
              </span>
            </div>

            <H2>You don’t need to...</H2>

            <ul className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
              {items.map((n, i) => (
                <NeedRow key={n} text={n} index={i} reduce={reduce} />
              ))}
            </ul>
          </Reveal>

          {/* right */}
          <GrowCard reduce={reduce} />
        </div>
      </div>
    </Section>
  )
}