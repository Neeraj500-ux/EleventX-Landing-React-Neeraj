import { useRef } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { X, Sprout } from 'lucide-react'
import { Section, H2, Reveal } from './ui'
import { notNeeded } from '../data'

/* ---- Brand palette ---- */
const NAVY = '#223B63'
const NAVY_DEEP = '#16294A'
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

/* ---- Growth curve geometry (shared by SVG path, nodes and the traveling dot) ---- */
const curveY = (x) => 88 - 74 * Math.pow(x / 100, 1.8)
const STEPS = 30
const samples = Array.from({ length: STEPS + 1 }, (_, i) => {
  const x = (i / STEPS) * 100
  return { x, y: curveY(x) }
})
const LINE_D = 'M ' + samples.map((p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' L ')
const AREA_D = `${LINE_D} L 100 100 L 0 100 Z`

const milestones = [
  { x: 16, label: 'Start' },
  { x: 50, label: 'Learn' },
  { x: 86, label: 'Grow' },
]

/* rising sparks */
const sparks = [
  { l: 10, d: 5.2, s: 5, c: ORANGE, delay: 0 },
  { l: 24, d: 6.4, s: 4, c: PURPLE, delay: 1.2 },
  { l: 38, d: 5.8, s: 6, c: ORANGE, delay: 2.4 },
  { l: 52, d: 7, s: 4, c: '#FFD08A', delay: 0.6 },
  { l: 66, d: 5.5, s: 5, c: PURPLE, delay: 1.8 },
  { l: 78, d: 6.8, s: 6, c: ORANGE, delay: 3 },
  { l: 90, d: 6, s: 4, c: '#FFD08A', delay: 0.9 },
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
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit]"
        style={{ background: `linear-gradient(120deg, ${a.line}, rgba(34,59,99,0.08) 50%, ${a.line})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: `linear-gradient(120deg, ${a.main}, ${a.alt})` }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-6 -bottom-3 h-6 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: a.glow }}
      />

      <div
        className="relative flex min-w-0 items-center gap-3 overflow-hidden rounded-[15px] bg-white px-3.5 py-3 sm:gap-4 sm:px-4 sm:py-3.5"
        style={{ boxShadow: '0 16px 30px -22px rgba(34,59,99,0.4)' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2"
          style={{ background: `linear-gradient(90deg, ${a.tint}, transparent)` }}
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 left-0 top-3 w-[3px] rounded-r-full transition-all duration-300 group-hover:bottom-2 group-hover:top-2"
          style={{ background: `linear-gradient(180deg, ${a.main}, ${a.alt})` }}
        />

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
            style={{ background: a.main, opacity: 0.4 }}
          />
        </span>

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

/* ---------------- Growth scene (curve, nodes, traveling dot, sparks) ---------------- */
function GrowthScene({ reduce }) {
  return (
    <div
      aria-hidden="true"
      className="relative mx-3 mb-3 min-h-[210px] flex-1 overflow-hidden rounded-[18px] sm:mx-4 sm:mb-4 sm:min-h-[240px] sm:rounded-[22px]"
      style={{
        background: 'linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.02))',
        border: '1px solid rgba(255,255,255,0.10)',
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.10)',
      }}
    >
      {/* horizontal guide lines */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '100% 25%',
        }}
      />

      {/* curve layer: wipes in left to right */}
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
        whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 1.8, delay: 0.3, ease: EASE }}
      >
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="nn-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor={PURPLE} />
              <stop offset="55%" stopColor="#E0702B" />
              <stop offset="100%" stopColor={ORANGE} />
            </linearGradient>
            <linearGradient id="nn-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={ORANGE} stopOpacity="0.38" />
              <stop offset="60%" stopColor={PURPLE} stopOpacity="0.14" />
              <stop offset="100%" stopColor={PURPLE} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={AREA_D} fill="url(#nn-area)" />
          <path
            d={LINE_D}
            fill="none"
            stroke="url(#nn-line)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </motion.div>

      {/* rising sparks */}
      {!reduce &&
        sparks.map((s, i) => (
          <motion.span
            key={i}
            className="absolute rounded-full"
            style={{
              left: `${s.l}%`,
              bottom: '6%',
              width: s.s,
              height: s.s,
              background: s.c,
              boxShadow: `0 0 10px ${s.c}`,
            }}
            animate={{ y: [0, -110, -170], opacity: [0, 0.9, 0], scale: [0.6, 1, 0.4] }}
            transition={{ duration: s.d, delay: s.delay + 1.5, repeat: Infinity, ease: 'easeOut' }}
          />
        ))}

      {/* milestone nodes */}
      {milestones.map((m, i) => {
        const y = curveY(m.x)
        const last = i === milestones.length - 1
        return (
          <motion.div
            key={m.label}
            className="absolute"
            style={{ left: `${m.x}%`, top: `${y}%` }}
            initial={reduce ? false : { opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.3 + (m.x / 100) * 1.8 }}
          >
            {/* pulse on the final node */}
            {last && !reduce && (
              <motion.span
                className="absolute -left-3 -top-3 h-6 w-6 rounded-full"
                style={{ background: ORANGE }}
                animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
              />
            )}
            <span
              className="absolute -left-[7px] -top-[7px] h-[14px] w-[14px] rounded-full border-[3px] border-white"
              style={{
                background: last ? ORANGE : PURPLE,
                boxShadow: `0 0 16px ${last ? ORANGE : PURPLE}`,
              }}
            />
            <span
              className="absolute bottom-3 left-0 -translate-x-1/2 whitespace-nowrap rounded-full border px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em] backdrop-blur min-[380px]:text-[10px]"
              style={{
                color: last ? NAVY : '#FFFFFF',
                background: last ? ORANGE : 'rgba(255,255,255,0.12)',
                borderColor: last ? ORANGE : 'rgba(255,255,255,0.25)',
              }}
            >
              {m.label}
            </span>
          </motion.div>
        )
      })}

      {/* traveling light dot (follows the exact curve) */}
      {!reduce && (
        <motion.span
          className="absolute h-3 w-3 rounded-full bg-white"
          style={{
            marginLeft: -6,
            marginTop: -6,
            boxShadow: `0 0 0 4px ${ORANGE}55, 0 0 22px 4px ${ORANGE}`,
          }}
          initial={{ left: '0%', top: `${curveY(0)}%`, opacity: 0 }}
          whileInView={{
            left: samples.map((p) => `${p.x}%`),
            top: samples.map((p) => `${p.y}%`),
            opacity: [0, 1, 1, 1, 0],
          }}
          viewport={{ margin: '-40px' }}
          transition={{
            left: { duration: 6, delay: 2, repeat: Infinity, ease: 'linear', repeatDelay: 0.6 },
            top: { duration: 6, delay: 2, repeat: Infinity, ease: 'linear', repeatDelay: 0.6 },
            opacity: { duration: 6, delay: 2, repeat: Infinity, ease: 'linear', repeatDelay: 0.6, times: [0, 0.04, 0.5, 0.96, 1] },
          }}
        />
      )}
    </div>
  )
}

/* ---------------- Right: hero card ---------------- */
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

  return (
    <Reveal delay={0.1} className="h-full min-w-0">
      <div
        ref={ref}
        onPointerMove={onMove}
        className="group relative h-full min-w-0 rounded-[24px] p-px sm:rounded-[32px]"
        style={{ '--mx': '50%', '--my': '20%' }}
      >
        {/* animated 3-color border */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0 rounded-[inherit]"
          style={{
            backgroundImage: `linear-gradient(120deg, ${ORANGE}, ${PURPLE}, ${NAVY}, ${ORANGE})`,
            backgroundSize: '300% 300%',
          }}
          animate={reduce ? {} : { backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-8 -bottom-5 h-10 rounded-full blur-2xl"
          style={{ background: ORANGE, opacity: 0.3 }}
        />

        <div
          className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-[23px] text-white sm:rounded-[31px]"
          style={{ background: `linear-gradient(160deg, ${NAVY} 0%, ${NAVY_DEEP} 100%)` }}
        >
          {/* clean glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-60 w-60 rounded-full blur-3xl"
            style={{ background: ORANGE, opacity: 0.28 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl"
            style={{ background: PURPLE, opacity: 0.4 }}
          />
          {/* dot grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
              maskImage: 'radial-gradient(ellipse 80% 55% at 30% 15%, black, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 55% at 30% 15%, black, transparent 75%)',
            }}
          />
          {/* cursor spotlight (desktop only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 lg:block lg:group-hover:opacity-100"
            style={{ background: 'radial-gradient(380px circle at var(--mx) var(--my), rgba(255,255,255,0.10), transparent 65%)' }}
          />
          {/* orbit ring */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border border-white/10 sm:-right-20 sm:-top-20 sm:h-64 sm:w-64"
            animate={reduce ? {} : { rotate: 360 }}
            transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          >
            <span
              className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ background: ORANGE, boxShadow: `0 0 14px ${ORANGE}` }}
            />
            <div className="absolute inset-7 rounded-full border border-white/10" />
          </motion.div>

          {/* ---- top content ---- */}
          <div className="relative p-5 pb-4 sm:p-9 sm:pb-6 lg:p-10 lg:pb-6">
            <div className="flex items-center justify-between gap-3">
              <div className="relative">
                {/* ripple rings */}
                {!reduce &&
                  [0, 1].map((i) => (
                    <motion.span
                      key={i}
                      aria-hidden="true"
                      className="absolute inset-0 rounded-[16px] border sm:rounded-[18px]"
                      style={{ borderColor: ORANGE }}
                      animate={{ scale: [1, 1.7], opacity: [0.55, 0] }}
                      transition={{ duration: 2.8, delay: i * 1.4, repeat: Infinity, ease: 'easeOut' }}
                    />
                  ))}
                <motion.span
                  animate={reduce ? {} : { y: [0, -4, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative grid h-12 w-12 shrink-0 place-items-center rounded-[16px] sm:h-14 sm:w-14 sm:rounded-[18px]"
                  style={{
                    background: `linear-gradient(145deg, ${ORANGE}, #FF7A00)`,
                    color: NAVY,
                    boxShadow: `inset 0 1px 0 rgba(255,255,255,0.5), 0 14px 28px -10px ${ORANGE}cc`,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-1.5 top-1 h-1/2 rounded-t-[12px] bg-gradient-to-b from-white/40 to-transparent"
                  />
                  <Sprout className="relative h-6 w-6 sm:h-7 sm:w-7" strokeWidth={2.2} aria-hidden="true" />
                </motion.span>
              </div>

              <span className="inline-flex min-w-0 items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur">
                <span aria-hidden="true" className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: ORANGE }} />
                  <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: ORANGE }} />
                </span>
                <span className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-white/85 sm:text-[11px]">
                  Just one thing
                </span>
              </span>
            </div>

            <div className="mt-6 min-w-0 sm:mt-8">
              <p className="text-base font-semibold text-white/75 sm:text-lg">You simply need one thing:</p>
              <p className="mt-2.5 break-words font-display text-[clamp(1.9rem,7vw,3.25rem)] font-extrabold leading-[1.08] tracking-[-0.03em]">
                The willingness to{' '}
                <span className="relative inline-block">
                  <motion.span
                    className="bg-clip-text text-transparent"
                    style={{
                      backgroundImage: `linear-gradient(90deg, ${ORANGE}, #FFD08A, ${ORANGE})`,
                      backgroundSize: '200% 100%',
                    }}
                    animate={reduce ? {} : { backgroundPosition: ['0% 50%', '200% 50%'] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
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
                    style={{ background: `linear-gradient(90deg, ${ORANGE}, ${PURPLE})` }}
                  />
                </span>
              </p>
            </div>
          </div>

          {/* ---- growth scene fills the rest of the card ---- */}
          <GrowthScene reduce={reduce} />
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
      <div className="relative mx-auto w-full min-w-0 max-w-6xl" style={{ overflowX: 'clip' }}>
        {/* background accents */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute -left-16 top-0 h-52 w-52 rounded-full blur-[80px] sm:h-64 sm:w-64 sm:blur-[90px]"
            style={{ background: PURPLE, opacity: 0.12 }}
          />
          <div
            className="absolute -right-16 bottom-0 h-56 w-56 rounded-full blur-[90px] sm:h-72 sm:w-72 sm:blur-[100px]"
            style={{ background: ORANGE, opacity: 0.14 }}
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