import { useEffect, useRef, useState } from 'react'
import {
  motion,
  AnimatePresence,
  useInView,
  useReducedMotion,
  useAnimationFrame,
  useMotionValue,
  useMotionTemplate,
} from 'framer-motion'
import {
  Hourglass,
  Repeat,
  EyeOff,
  Compass,
  BatteryLow,
  HelpCircle,
  Target,
  TrendingUp,
  Award,
  Rocket,
  Check,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { Section, H2, Reveal } from './ui'
import { feelings, growthQuestions } from '../data'

const ease = [0.22, 1, 0.36, 1]
const loop = { repeat: Infinity }

/* =========================================
   SETTINGS  (easy to edit)
========================================= */

// Words from the intro paragraph, shown as a moving strip
const busyWords = ['Meetings', 'Vendors', 'Clients', 'Last-minute problems', 'Late nights', 'Pressure']

/*
  Each feeling card has its own colour and its OWN icon-box animation.
  tile = movement of the coloured box
  icon = movement of the icon inside the box
  (cards beyond 6 reuse these in order)
*/
const feelingStyles = [
  {
    // 1. Busy, but stuck  ->  box flips like a coin
    icon: Hourglass, a: '#FFE18A', b: '#FF9F1A', glow: '255,159,26',
    tile: { animate: { rotateY: [0, 360, 360] }, transition: { ...loop, duration: 5, times: [0, 0.2, 1], ease: 'easeInOut' } },
    iconMove: null,
  },
  {
    // 2. Good at execution  ->  box pulses, icon keeps cycling
    icon: Repeat, a: '#B4A6FF', b: '#6A54F5', glow: '106,84,245',
    tile: { animate: { scale: [1, 1.1, 1] }, transition: { ...loop, duration: 2.4, ease: 'easeInOut' } },
    iconMove: { animate: { rotate: 360 }, transition: { ...loop, duration: 5, ease: 'linear' } },
  },
  {
    // 3. Unsure what to learn  ->  box floats, eye blinks
    icon: EyeOff, a: '#FFA6CF', b: '#EC4899', glow: '236,72,153',
    tile: { animate: { y: [0, -5, 0] }, transition: { ...loop, duration: 3, ease: 'easeInOut' } },
    iconMove: { animate: { scaleY: [1, 1, 0.1, 1, 1] }, transition: { ...loop, duration: 3.6, times: [0, 0.8, 0.87, 0.94, 1] } },
  },
  {
    // 4. Watching others ahead  ->  box swings like a pendulum, needle wobbles
    icon: Compass, a: '#91D6FF', b: '#2F7DF6', glow: '47,125,246',
    tile: { animate: { rotate: [-7, 7, -7] }, transition: { ...loop, duration: 3.2, ease: 'easeInOut' } },
    iconMove: { animate: { rotate: [0, 40, -25, 15, 0] }, transition: { ...loop, duration: 4, ease: 'easeInOut' } },
  },
  {
    // 5. Confused about next step  ->  box shakes now and then, battery flickers
    icon: BatteryLow, a: '#FF986B', b: '#FF3D6E', glow: '255,61,110',
    tile: { animate: { x: [0, -3, 3, -3, 3, 0, 0, 0] }, transition: { ...loop, duration: 3, times: [0, 0.06, 0.12, 0.18, 0.24, 0.3, 0.6, 1] } },
    iconMove: { animate: { opacity: [1, 0.35, 1, 0.35, 1, 1] }, transition: { ...loop, duration: 3, times: [0, 0.08, 0.16, 0.24, 0.32, 1] } },
  },
  {
    // 6. Comfortable but not satisfied  ->  box bounces, question mark tilts
    icon: HelpCircle, a: '#65E8CE', b: '#12B5A0', glow: '18,181,160',
    tile: { animate: { y: [0, -9, 0, -3, 0, 0], scaleY: [1, 1.05, 0.9, 1, 1, 1] }, transition: { ...loop, duration: 2.6, times: [0, 0.2, 0.4, 0.55, 0.7, 1], ease: 'easeOut' } },
    iconMove: { animate: { rotate: [0, 0, -14, 14, -14, 0] }, transition: { ...loop, duration: 2.6, times: [0, 0.5, 0.6, 0.7, 0.8, 1] } },
  },
]

const questionIcons = [Target, TrendingUp, Award, Compass, Rocket]
const questionTones = [
  { a: '#FFE18A', b: '#FF9F1A' },
  { a: '#FF986B', b: '#FF3D6E' },
  { a: '#B4A6FF', b: '#6A54F5' },
  { a: '#91D6FF', b: '#2F7DF6' },
  { a: '#65E8CE', b: '#12B5A0' },
  { a: '#FFA6CF', b: '#EC4899' },
]

/* =========================================
   SMALL HELPERS
========================================= */

/* Mouse glow (only works with a mouse, costs nothing on phones) */
function Spotlight({ children, glow = '106,84,245', className = '', as: Tag = 'div', ...rest }) {
  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const background = useMotionTemplate`radial-gradient(220px circle at ${mx}px ${my}px, rgba(${glow}, 0.14), transparent 70%)`

  return (
    <Tag
      {...rest}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(e.clientX - r.left)
        my.set(e.clientY - r.top)
      }}
      onPointerLeave={() => {
        mx.set(-300)
        my.set(-300)
      }}
      className={className}
    >
      <motion.span aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{ background }} />
      {children}
    </Tag>
  )
}

function Label({ children, dark = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] sm:text-xs ${
        dark ? 'border-white/15 bg-white/10 text-white/80' : 'border-violet-200 bg-violet-50 text-violet-700'
      }`}
    >
      <span className="relative flex h-2 w-2">
        <span className={`absolute h-full w-full rounded-full opacity-60 motion-safe:animate-ping ${dark ? 'bg-[#FFB800]' : 'bg-violet-500'}`} />
        <span className={`relative h-2 w-2 rounded-full ${dark ? 'bg-[#FFB800]' : 'bg-violet-600'}`} />
      </span>
      {children}
    </span>
  )
}

/* Moving strip of "busy" words */
function BusyStrip() {
  const reduced = useReducedMotion()
  const row = [...busyWords, ...busyWords]

  return (
    <div
      className="relative mx-auto mt-7 max-w-3xl overflow-hidden sm:mt-9"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
      }}
    >
      <div className="flex w-max gap-2.5 pr-2.5 sm:gap-3" style={{ animation: reduced ? 'none' : 'problem-slide 22s linear infinite' }}>
        {[0, 1].map((g) => (
          <div key={g} aria-hidden={g === 1 ? true : undefined} className="flex gap-2.5 sm:gap-3">
            {row.map((w, i) => (
              <span
                key={`${w}-${i}`}
                className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-violet-100 bg-white px-4 py-2 text-xs font-bold text-ink/75 shadow-[0_6px_20px_-14px_rgba(99,52,245,.5)] sm:text-sm"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#6334F5] to-[#E93679]" />
                {w}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* Chart: busy spikes, then a flat line. Only runs while on screen. */
function FlatlineChart() {
  const reduced = useReducedMotion()
  const path = 'M10 60 L70 60 L92 24 L112 96 L136 34 L158 88 L180 44 L200 76 L224 60 L390 60'
  const wrapRef = useRef(null)
  const lineRef = useRef(null)
  const glowRef = useRef(null)
  const dotRef = useRef(null)
  const haloRef = useRef(null)
  const groupRef = useRef(null)
  const visible = useInView(wrapRef)
  const visibleRef = useRef(false)
  visibleRef.current = visible

  useAnimationFrame((time) => {
    const line = lineRef.current
    if (!line || reduced || !visibleRef.current) return
    const total = line.getTotalLength()
    const cycle = 7000
    const t = (time % cycle) / cycle
    const draw = Math.min(t / 0.5, 1)
    const len = total * (1 - Math.pow(1 - draw, 3))
    const dash = `${len} ${total}`

    line.style.strokeDasharray = dash
    if (glowRef.current) glowRef.current.style.strokeDasharray = dash

    const p = line.getPointAtLength(len)
    const dot = dotRef.current
    const halo = haloRef.current
    if (dot && halo) {
      dot.setAttribute('cx', p.x)
      dot.setAttribute('cy', p.y)
      halo.setAttribute('cx', p.x)
      halo.setAttribute('cy', p.y)
      const pulse = t > 0.5 ? (((t - 0.5) * cycle) % 1200) / 1200 : 0
      halo.setAttribute('r', 6 + pulse * 16)
      halo.setAttribute('opacity', t > 0.5 ? 0.6 * (1 - pulse) : 0.5)
    }
    if (groupRef.current) groupRef.current.style.opacity = t > 0.92 ? (1 - t) / 0.08 : 1
  })

  return (
    <div ref={wrapRef} className="relative mx-auto mt-7 w-full max-w-lg sm:mt-9">
      <svg aria-hidden="true" viewBox="0 0 400 120" className="h-auto w-full overflow-visible">
        <defs>
          <linearGradient id="problem-line" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#6334F5" />
            <stop offset="55%" stopColor="#E93679" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>
          <linearGradient id="problem-grid" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#6334F5" stopOpacity="0" />
            <stop offset="50%" stopColor="#6334F5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#6334F5" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[20, 60, 100].map((y) => (
          <line key={y} x1="0" x2="400" y1={y} y2={y} stroke="url(#problem-grid)" strokeDasharray="3 7" />
        ))}
        {[80, 160, 240, 320].map((x) => (
          <line key={x} x1={x} x2={x} y1="8" y2="112" stroke="#6334F5" strokeOpacity="0.06" />
        ))}

        <g ref={groupRef}>
          <path
            ref={glowRef}
            d={path}
            fill="none"
            stroke="url(#problem-line)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.18"
            style={reduced ? undefined : { strokeDasharray: '0 2000' }}
          />
          <path
            ref={lineRef}
            d={path}
            fill="none"
            stroke="url(#problem-line)"
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={reduced ? undefined : { strokeDasharray: '0 2000' }}
          />
          <circle ref={haloRef} cx="10" cy="60" r="6" fill="#E93679" opacity="0.5" />
          <circle ref={dotRef} cx="10" cy="60" r="5.5" fill="#fff" stroke="#E93679" strokeWidth="3" />
        </g>
      </svg>
    </div>
  )
}

/* =========================================
   FEELING CARD  (tap = "this is me")
========================================= */

function FeelingCard({ text, index }) {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '0px 0px -5% 0px' }) // animate only while visible
  const [on, setOn] = useState(false)
  const { icon: Icon, a, b, glow, tile, iconMove } = feelingStyles[index % feelingStyles.length]
  const play = inView && !reduced && !on

  return (
    <motion.li
      ref={ref}
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: reduced ? 0 : (index % 3) * 0.1, ease }}
      className="h-full"
    >
      <Spotlight
        as="button"
        type="button"
        aria-pressed={on}
        glow={glow}
        onClick={() => setOn((v) => !v)}
        className={`group relative flex h-full min-h-[92px] w-full items-center gap-4 overflow-hidden rounded-2xl border bg-white p-4 text-left transition-all duration-300 motion-safe:hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 sm:min-h-[116px] sm:p-6 ${
          on
            ? 'border-transparent shadow-[0_16px_40px_-20px_rgba(99,52,245,.45)]'
            : 'border-violet-100 hover:border-violet-300 hover:shadow-[0_16px_36px_-22px_rgba(20,10,60,.3)]'
        }`}
      >
        {/* colour border when selected */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300 ${on ? 'opacity-100' : 'opacity-0'}`}
          style={{
            padding: 2,
            background: `linear-gradient(135deg, ${a}, ${b})`,
            WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
          }}
        />

        {/* ghost number */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-5 right-2 select-none font-display text-7xl font-black leading-none text-ink/[0.04] sm:text-8xl"
        >
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* ICON BOX: each card has its own movement */}
        <span className="relative z-10 shrink-0" aria-hidden="true" style={{ perspective: 400 }}>
          <motion.span
            {...(play ? { animate: tile.animate, transition: tile.transition } : {})}
            className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-[30%] text-white sm:h-12 sm:w-12"
            style={{
              background: `linear-gradient(145deg, ${a}, ${b})`,
              boxShadow: `0 8px 18px ${b}40, inset 0 1px 2px rgba(255,255,255,.7)`,
            }}
          >
            <span className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent" />
            <AnimatePresence mode="wait" initial={false}>
              {on ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  className="relative"
                >
                  <Check size={22} strokeWidth={3} />
                </motion.span>
              ) : (
                <motion.span key="icon" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="relative">
                  <motion.span
                    className="block"
                    {...(play && iconMove ? { animate: iconMove.animate, transition: iconMove.transition } : {})}
                  >
                    <Icon size={22} strokeWidth={2} />
                  </motion.span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.span>
        </span>

        <p className="relative z-10 text-sm font-semibold leading-relaxed text-ink/85 sm:text-[15px]">{text}</p>

        {/* accent line */}
        <span
          aria-hidden="true"
          className="absolute inset-y-4 left-0 w-[3px] rounded-r-full"
          style={{ background: `linear-gradient(to bottom, ${a}, ${b})` }}
        />
      </Spotlight>
    </motion.li>
  )
}

/* =========================================
   GROWTH QUESTIONS + CLOSING BANNER
   The highlight steps through the cards one by one,
   hover or tap any card to jump to it.
========================================= */

function GrowthQuestions() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const inView = useInView(ref, { margin: '0px 0px -10% 0px' })
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const count = growthQuestions.length

  useEffect(() => {
    if (!inView || paused || reduced || count < 2) return
    const id = setInterval(() => setActive((a) => (a + 1) % count), 1800)
    return () => clearInterval(id)
  }, [inView, paused, reduced, count])

  return (
    <>
      <ul ref={ref} className="mx-auto mt-8 grid max-w-3xl grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4">
        {growthQuestions.map((q, index) => {
          const Icon = questionIcons[index % questionIcons.length]
          const { a, b } = questionTones[index % questionTones.length]
          const on = active === index

          return (
            <motion.li
              key={q}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: reduced ? 0 : (index % 2) * 0.1, ease }}
              onMouseEnter={() => {
                setPaused(true)
                setActive(index)
              }}
              onMouseLeave={() => setPaused(false)}
              onClick={() => setActive(index)}
              className="relative cursor-default overflow-hidden rounded-2xl border px-4 py-4 text-left transition-all duration-500 sm:px-5 sm:py-5"
              style={{
                borderColor: on ? `${b}99` : 'rgba(255,255,255,.1)',
                background: on ? `linear-gradient(135deg, ${b}26, rgba(255,255,255,.07))` : 'rgba(255,255,255,.05)',
                boxShadow: on ? `0 18px 40px -20px ${b}` : '0 0 0 rgba(0,0,0,0)',
                transform: on && !reduced ? 'translateY(-3px)' : 'translateY(0)',
              }}
            >
              <div className="flex items-center gap-3.5 sm:gap-4">
                {/* icon box */}
                <span className="relative shrink-0" aria-hidden="true">
                  {on && !reduced && (
                    <span className="absolute inset-0 animate-ping rounded-[30%] opacity-40" style={{ background: b }} />
                  )}
                  <span
                    className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-[30%] text-white transition-transform duration-500 sm:h-12 sm:w-12"
                    style={{
                      background: `linear-gradient(145deg, ${a}, ${b})`,
                      boxShadow: `0 8px 20px ${b}50, inset 0 1px 2px rgba(255,255,255,.7)`,
                      transform: on ? 'scale(1.1) rotate(-6deg)' : 'scale(1) rotate(0deg)',
                    }}
                  >
                    <span className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent" />
                    <Icon size={22} className="relative" />
                  </span>
                </span>

                <span className="min-w-0 flex-1 text-sm font-bold leading-snug text-white sm:text-base">{q}</span>

                {/* small arrow that slides in on the active card */}
                <ArrowRight
                  aria-hidden="true"
                  size={18}
                  className="shrink-0 transition-all duration-500"
                  style={{ color: b, opacity: on ? 1 : 0, transform: on ? 'translateX(0)' : 'translateX(-8px)' }}
                />
              </div>

              {/* progress bar shows when the highlight moves on */}
              {on && !reduced && !paused && (
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[3px] w-full origin-left"
                  style={{ background: `linear-gradient(90deg, ${a}, ${b})`, animation: 'problem-fill 1.8s linear forwards' }}
                />
              )}
              {on && (reduced || paused) && (
                <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-full" style={{ background: `linear-gradient(90deg, ${a}, ${b})` }} />
              )}
            </motion.li>
          )
        })}
      </ul>

      {/* connector line with a travelling dot */}
      <div aria-hidden="true" className="relative mx-auto mt-6 h-12 w-px bg-gradient-to-b from-white/0 via-white/25 to-[#FFB800]/70 sm:mt-8 sm:h-14">
        {!reduced && (
          <motion.span
            className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFB800] shadow-[0_0_12px_#FFB800]"
            animate={{ y: [0, 44, 44], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeIn' }}
          />
        )}
      </div>

      {/* closing banner */}
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 20, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, ease }}
        className="relative mx-auto w-full max-w-2xl"
      >
        <div aria-hidden="true" className="absolute -inset-3 rounded-[32px] bg-gradient-to-r from-[#6334F5]/40 via-[#FFB800]/30 to-[#E93679]/40 blur-2xl" />

        <div className="problem-gradient relative rounded-3xl bg-gradient-to-r from-[#6334F5] via-[#FFB800] to-[#E93679] p-[1.5px]">
          <div className="relative flex flex-col items-center gap-4 overflow-hidden rounded-[22px] bg-[#1A0E48] px-5 py-6 text-center sm:flex-row sm:justify-center sm:gap-5 sm:px-8 sm:py-7">
            <span
              aria-hidden="true"
              className="grid h-12 w-12 shrink-0 place-items-center rounded-[30%] text-white shadow-[0_8px_22px_rgba(255,159,26,.45)]"
              style={{ background: 'linear-gradient(145deg,#FFE18A,#FF9F1A)' }}
            >
              <motion.span animate={reduced ? undefined : { rotate: [0, 18, -12, 0], scale: [1, 1.15, 1] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}>
                <Sparkles size={22} />
              </motion.span>
            </span>

            <p className="font-display text-xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
              That’s where{' '}
              <span className="bg-gradient-to-r from-[#FFB800] to-[#FF8B65] bg-clip-text text-transparent">EleventX</span> comes in.
            </p>

            <span aria-hidden="true" className="relative hidden shrink-0 sm:block">
              {!reduced && <span className="absolute inset-0 animate-ping rounded-full bg-[#FFB800]/40" />}
              <motion.span
                animate={reduced ? undefined : { x: [0, 4, 0] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative grid h-11 w-11 place-items-center rounded-full bg-[#FFB800] text-[#140A3C]"
              >
                <ArrowRight size={20} />
              </motion.span>
            </span>
          </div>
        </div>
      </motion.div>
    </>
  )
}

/* =========================================
   MAIN COMPONENT
========================================= */

export default function Problem() {
  const reduced = useReducedMotion()

  return (
    <Section id="problem">
      <div className="relative isolate">
        <style>{`
          @keyframes problem-gradient { 0%,100% { background-position: 0% 50% } 50% { background-position: 100% 50% } }
          @keyframes problem-slide { from { transform: translateX(0) } to { transform: translateX(-50%) } }
          @keyframes problem-fill { from { transform: scaleX(0) } to { transform: scaleX(1) } }
          .problem-gradient { background-size: 250% 250%; animation: problem-gradient 6s ease infinite }
          @media (prefers-reduced-motion: reduce) { .problem-gradient { animation: none !important } }
        `}</style>

        {/* ================= 1. INTRODUCTION ================= */}
        <Reveal className="mx-auto max-w-4xl text-center">
          <Label>The Career Reality</Label>

          <H2 className="mt-5 !leading-[1.15] max-sm:!text-[clamp(1.25rem,7.5vw,2.125rem)]">
            You entered the event <br className="sm:hidden" />
            industry to{' '}
            <span className="problem-gradient bg-gradient-to-r from-[#6334F5] via-[#D51B91] to-[#D97706] bg-clip-text text-transparent sm:mt-1 sm:block">
              build a career. <br className="sm:hidden" />
              Not just to stay busy.
            </span>
          </H2>

          <p className="mx-auto mt-5 max-w-3xl text-sm leading-[1.85] text-ink/70 sm:mt-7 sm:text-lg">
            You attend meetings. You coordinate vendors. You handle clients. You solve last-minute problems. You stay
            late. You manage pressure. You make things happen.
          </p>

          <BusyStrip />
        </Reveal>

        {/* ================= 2. QUESTION CARD ================= */}
        <Reveal className="mx-auto mt-8 max-w-4xl sm:mt-12">
          <div className="relative isolate overflow-hidden rounded-[24px] border border-violet-100 bg-gradient-to-br from-white via-[#F7F3FF] to-[#FFF1F5] px-5 py-8 text-center shadow-[0_15px_50px_-25px_rgba(99,52,245,.3)] sm:rounded-[32px] sm:px-10 sm:py-12">
            <motion.div
              aria-hidden="true"
              animate={reduced ? undefined : { x: [0, -70, 0], y: [0, 30, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -right-16 -top-16 -z-10 h-56 w-56 rounded-full bg-pink-300/30 blur-[60px]"
            />
            <motion.div
              aria-hidden="true"
              animate={reduced ? undefined : { x: [0, 60, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -bottom-20 -left-16 -z-10 h-56 w-56 rounded-full bg-violet-300/30 blur-[60px]"
            />

            {!reduced &&
              [
                { l: '7%', t: '18%', s: 'text-3xl sm:text-5xl', d: 0 },
                { l: '90%', t: '62%', s: 'text-4xl sm:text-6xl', d: 1.2 },
              ].map((q, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className={`pointer-events-none absolute -z-10 font-display font-black text-violet-300/40 ${q.s}`}
                  style={{ left: q.l, top: q.t }}
                  animate={{ y: [0, -14, 0], rotate: [-8, 8, -8] }}
                  transition={{ duration: 6, delay: q.d, repeat: Infinity, ease: 'easeInOut' }}
                >
                  ?
                </motion.span>
              ))}

            <p className="relative mx-auto max-w-xl text-sm leading-relaxed text-ink/65 sm:text-base">
              And yet, somewhere along the way, you may have started asking yourself:
            </p>

            <motion.div
              animate={reduced ? undefined : { y: [0, -3, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="relative mt-4 inline-block pb-4 sm:mt-5"
            >
              <p className="font-display text-[clamp(1.65rem,6vw,3.5rem)] font-extrabold leading-tight tracking-tight text-ink">
                “Am I actually{' '}
                <span className="problem-gradient bg-gradient-to-r from-[#6334F5] via-[#E93679] to-[#6334F5] bg-clip-text text-transparent">
                  growing?
                </span>
                ”
              </p>

              <svg viewBox="0 0 300 15" preserveAspectRatio="none" aria-hidden="true" className="absolute bottom-0 right-[5%] h-3 w-[45%]">
                <motion.path
                  d="M3 12 Q150 -5 297 9"
                  fill="none"
                  stroke="#FFB800"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: reduced ? 1 : 0 }}
                  animate={reduced ? { pathLength: 1 } : { pathLength: [0, 1, 1, 0], opacity: [0.4, 1, 1, 0.4] }}
                  transition={{ duration: 5, times: [0, 0.3, 0.8, 1], repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
                />
              </svg>
            </motion.div>

            <FlatlineChart />
          </div>
        </Reveal>

        {/* ================= 3. FEELINGS ================= */}
        <div className="mt-12 sm:mt-20">
          <Reveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-violet-600">Does this sound familiar?</p>
            <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">Maybe you feel...</h3>
          </Reveal>

          <ul className="mt-7 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
            {feelings.map((f, index) => (
              <FeelingCard key={f} text={f} index={index} />
            ))}
          </ul>
        </div>

        {/* ================= 4. REALITY ================= */}
        <Reveal className="mt-12 sm:mt-20">
          <div className="relative isolate overflow-hidden rounded-[26px] bg-[#140A3C] px-5 py-9 text-white shadow-[0_25px_70px_-30px_rgba(20,10,60,.6)] sm:rounded-[36px] sm:px-10 sm:py-14 lg:px-16 lg:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
              <motion.div
                animate={reduced ? undefined : { x: [0, -80, 0], y: [0, 40, 0] }}
                transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#6334F5]/50 blur-[80px]"
              />
              <motion.div
                animate={reduced ? undefined : { x: [0, 80, 0], y: [0, -40, 0] }}
                transition={{ duration: 13, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#E93679]/30 blur-[80px]"
              />
              <div className="absolute bottom-0 right-0 h-44 w-44 rounded-full bg-[#FFB800]/15 blur-[80px]" />
              <div
                className="absolute inset-0 opacity-[0.05]"
                style={{
                  backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                  backgroundSize: '40px 40px',
                }}
              />
            </div>

            <div aria-hidden="true" className="problem-gradient absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#6334F5] via-[#FFB800] to-[#E93679]" />

            <div className="relative mx-auto max-w-4xl text-center">
              <Label dark>The Uncomfortable Truth</Label>

              <h3 className="mt-5 font-display text-[clamp(1.65rem,5vw,3.2rem)] font-extrabold leading-[1.2] tracking-tight">
                Working more does not automatically mean
                <span className="relative mx-auto mt-1 block w-fit">
                  <span className="problem-gradient block bg-gradient-to-r from-[#FFB800] via-[#FFD78A] to-[#FF9E8F] bg-clip-text text-transparent">
                    growing more.
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-2.5 w-full sm:h-3">
                    <motion.path
                      d="M2 10 Q150 -4 298 8"
                      fill="none"
                      stroke="#FF8B65"
                      strokeWidth="4"
                      strokeLinecap="round"
                      initial={{ pathLength: reduced ? 1 : 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5, ease }}
                    />
                  </svg>
                </span>
              </h3>

              <p className="mx-auto mt-6 max-w-2xl text-sm leading-[1.8] text-white/70 sm:mt-7 sm:text-lg">
                The event industry rewards people who can do the work. But long-term career growth also requires you to
                know:
              </p>

              <GrowthQuestions />
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}