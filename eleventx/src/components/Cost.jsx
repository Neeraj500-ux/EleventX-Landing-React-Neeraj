import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Check, Pause, RotateCcw, TrendingUp } from 'lucide-react'

import { Section, H2, Reveal } from './ui'
import { anotherYear, twelveMonths } from '../data'

const MARIGOLD = '#FF9718'
const WEEKS = 52
const MONTHS = 12
const PREFIX = 'Another year of'

/* =========================================
   Chhote helpers
========================================= */

// Chamakta hua (shimmer) text - live animation
function Shimmer({
  children,
  reduce,
  className = '',
  gradient = 'from-marigold via-[#FFD9A0] to-marigold',
}) {
  return (
    <motion.span
      animate={reduce ? {} : { backgroundPosition: ['0% 50%', '200% 50%'] }}
      transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
      style={{ backgroundSize: '200% 100%' }}
      className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent ${className}`}
    >
      {children}
    </motion.span>
  )
}

/* =========================================
   SECTION 1 : Cost of staying
========================================= */

// Saal ka ek hafta: scroll karne par jal uthta hai
function WeekDot({ index, progress, reduce }) {
  const a = index / WEEKS
  const opacity = useTransform(progress, [a, a + 0.03], [0, 1])

  return (
    <span className="relative h-2.5 w-2.5 rounded-full bg-white/10">
      <motion.span
        aria-hidden="true"
        style={{ opacity: reduce ? 1 : opacity }}
        className="absolute inset-0 rounded-full bg-marigold shadow-[0_0_10px_rgba(255,151,24,0.75)]"
      />
    </span>
  )
}

// Ledger ki ek line
function Line({ text, index, total, progress, reduce }) {
  const last = index === total - 1

  // Is point ke jalne ka scroll range, aur agle point ka (line wahan tak badhti hai)
  const from = (index / total) * 0.8
  const to = from + 0.2
  const nextFrom = ((index + 1) / total) * 0.8
  const nextTo = nextFrom + 0.2

  const opacity = useTransform(progress, [from, to], [0.3, 1])
  const dot = useTransform(progress, [from, to], ['#5B5880', MARIGOLD])
  const glow = useTransform(progress, [from, to], [0, 1])
  const segment = useTransform(progress, [nextFrom, nextTo], [0, 1])

  const hasPrefix = text.startsWith(PREFIX)
  const head = hasPrefix ? PREFIX : ''
  const rest = hasPrefix ? text.slice(PREFIX.length) : text

  return (
    <li className="relative pl-9">
      {/* Is point se agle point tak ki line: agla point jalte hi ye neeche badhti hai */}
      {!last && (
        <motion.span
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : segment }}
          className="absolute left-0 top-[17px] h-[calc(100%+1.75rem)] w-[2px] origin-top bg-marigold shadow-[0_0_10px_rgba(255,151,24,0.5)] sm:h-[calc(100%+2.25rem)]"
        />
      )}

      {/* Jalne ke baad dhadakta (ping) ring */}
      {!reduce && (
        <motion.span
          aria-hidden="true"
          style={{ opacity: glow }}
          className="absolute -left-[5px] top-[11px] z-10 h-3 w-3"
        >
          <span className="absolute inset-0 rounded-full bg-marigold/60 motion-safe:animate-ping" />
        </motion.span>
      )}

      {/* Dot (line ke bilkul beech me) */}
      <motion.span
        aria-hidden="true"
        style={{ backgroundColor: reduce ? MARIGOLD : dot }}
        className="absolute -left-[5px] top-[11px] z-10 h-3 w-3 rounded-full"
      />
      <motion.span
        aria-hidden="true"
        style={{ opacity: reduce ? 1 : glow }}
        className="absolute -left-[5px] top-[11px] z-10 h-3 w-3 rounded-full shadow-[0_0_14px_3px_rgba(255,151,24,0.6)]"
      />

      {/* Text: "Another year of" marigold me, baaki safed */}
      <motion.span
        style={reduce ? undefined : { opacity }}
        className="block font-display text-2xl font-bold leading-snug text-white sm:text-[2rem]"
      >
        {head && <span className="text-marigold">{head}</span>}
        {rest}
      </motion.span>
    </li>
  )
}

function CostOfStaying() {
  const reduce = useReducedMotion()
  const listRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 60%'],
  })
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.3 })

  // Live hafta counter (0 -> 52)
  const week = useTransform(progress, (v) => Math.min(WEEKS, Math.max(0, Math.round(v * WEEKS))))

  return (
    <Section tone="ink">
      <div className="relative">
        {/* Behte hue glow */}
        <motion.div
          aria-hidden="true"
          animate={reduce ? {} : { x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-hibiscus/25 blur-[120px]"
        />
        <motion.div
          aria-hidden="true"
          animate={reduce ? {} : { x: [0, -50, 0], y: [0, -30, 0] }}
          transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-marigold/10 blur-[120px]"
        />

        <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading + hafta tracker (desktop par sticky) */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="text-lg font-semibold text-marigold">
                The biggest cost isn’t joining.
              </p>
              <H2 className="mt-3">It’s staying where you are for another year.</H2>
              <p className="mt-6 text-lg text-white/70">Think about it.</p>

              {/* Live 52-hafte ka grid (sirf desktop) */}
              <div className="mt-10 hidden lg:block" aria-hidden="true">
                <div className="flex items-baseline gap-2 font-display text-white">
                  <span className="min-w-[2ch] text-5xl font-extrabold tabular-nums">
                    {reduce ? WEEKS : <motion.span>{week}</motion.span>}
                  </span>
                  <span className="text-white/50">of {WEEKS} weeks</span>
                </div>

                <div className="mt-4 grid max-w-[260px] grid-cols-[repeat(13,minmax(0,1fr))] gap-2">
                  {Array.from({ length: WEEKS }, (_, i) => (
                    <WeekDot key={i} index={i} progress={progress} reduce={reduce} />
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: ledger */}
          <div className="lg:col-span-7">
            <ul ref={listRef} className="relative flex flex-col gap-7 sm:gap-9">
              <span
                aria-hidden="true"
                className="absolute left-0 top-0 h-full w-[2px] bg-white/10"
              />

              {/* Line par sadaa daudti roshni */}
              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  animate={{ top: ['-8%', '100%'] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-0 h-24 w-[2px] bg-gradient-to-b from-transparent via-white/70 to-transparent"
                />
              )}

              {anotherYear.map((a, i) => (
                <Line
                  key={a}
                  text={a}
                  index={i}
                  total={anotherYear.length}
                  progress={progress}
                  reduce={reduce}
                />
              ))}
            </ul>

            <Reveal className="mt-14 max-w-xl space-y-4 border-t border-white/10 pt-8 text-white/75">
              <p>
                You don’t need to have everything figured out today. But you should start
                paying attention to where you’re going.
              </p>
              <p className="font-display text-xl font-bold">
                <Shimmer reduce={reduce}>
                  Your next opportunity may start with one conversation.
                </Shimmer>
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </Section>
  )
}

/* =========================================
   SECTION 2 : 12 months from now
   Do raaste: "Nothing changes" vs "I start learning"
========================================= */

const TABS = [
  { id: 'still', label: 'Nothing changes', Icon: Pause },
  { id: 'learn', label: 'I start learning', Icon: TrendingUp },
]

// Ek mahine ka bar: counter us mahine tak pahunchte hi upar uthta hai
function Bar({ index, count, learn, reduce }) {
  const target = learn ? 28 + index * 6 : 20
  const p = useTransform(count, [index, index + 1], [0, 1])
  const height = useTransform(p, (v) => `${8 + (target - 8) * v}%`)

  return (
    <div className="flex h-full min-w-0 flex-1 items-end">
      <motion.div
        style={{ height: reduce ? `${target}%` : height }}
        className={`relative w-full rounded-t-md sm:rounded-t-lg ${
          learn
            ? 'bg-gradient-to-t from-hibiscus to-marigold shadow-[0_0_18px_rgba(255,151,24,0.35)]'
            : 'bg-ink/20'
        }`}
      >
        {/* Aakhri (sabse unche) bar par dhadakta dot */}
        {learn && index === MONTHS - 1 && (
          <span
            aria-hidden="true"
            className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2"
          >
            {!reduce && (
              <span className="absolute inset-0 rounded-full bg-white/70 motion-safe:animate-ping" />
            )}
            <span className="absolute inset-0 rounded-full bg-white" />
          </span>
        )}
      </motion.div>
    </div>
  )
}

function TwelveMonths() {
  const reduce = useReducedMotion()
  const cardRef = useRef(null)
  const rangeRef = useRef(null)
  const controlsRef = useRef(null)
  const autoRef = useRef(null)
  const tabRefs = useRef({})
  const inView = useInView(cardRef, { once: true, amount: 0.35 })

  const [mode, setMode] = useState(reduce ? 'learn' : 'still')
  const [lit, setLit] = useState(0) // kitne chips jal chuke hain
  const learn = mode === 'learn'

  const modeRef = useRef(mode)
  const touchedRef = useRef(false)
  modeRef.current = mode

  const count = useMotionValue(0)
  const month = useTransform(count, (v) => Math.max(1, Math.round(v)))

  // User ne kuch chhua: autoplay band, chalti animation ruk jaye
  const touch = useCallback(() => {
    touchedRef.current = true
    clearTimeout(autoRef.current)
    controlsRef.current?.stop()
  }, [])

  // 12 mahine shuru se chalao (khatam hone par, agar user ne kuch nahi chhua, to learning mode par jao)
  const play = useCallback(() => {
    clearTimeout(autoRef.current)
    controlsRef.current?.stop()

    if (reduce) {
      count.set(MONTHS)
      return
    }

    count.set(0)
    controlsRef.current = animate(count, MONTHS, {
      duration: 2.6,
      ease: 'linear',
      onComplete: () => {
        if (modeRef.current === 'still' && !touchedRef.current) {
          autoRef.current = setTimeout(() => setMode('learn'), 1800)
        }
      },
    })
  }, [count, reduce])

  // Card screen par aate hi, aur har mode badalne par animation chalao
  useEffect(() => {
    if (inView) play()
  }, [mode, inView, play])

  // Slider + chips ko counter ke saath sync rakho (bina baar-baar re-render kiye)
  useEffect(
    () =>
      count.on('change', (v) => {
        if (rangeRef.current) rangeRef.current.value = String(v)
        setLit(
          learn
            ? Math.min(twelveMonths.length, Math.floor((v / (MONTHS * 0.85)) * twelveMonths.length))
            : 0
        )
      }),
    [count, learn]
  )

  useEffect(
    () => () => {
      clearTimeout(autoRef.current)
      controlsRef.current?.stop()
    },
    []
  )

  const pick = (id) => {
    touch()
    setMode(id)
  }

  const replay = () => {
    touch()
    play()
  }

  // Slider kheencho: mahine khud ghoomo
  const scrub = (e) => {
    touch()
    count.set(parseFloat(e.target.value))
  }

  // Keyboard: arrow keys / Home / End se raasta badlo
  const onKeyDown = (e) => {
    const toLearn = ['ArrowRight', 'ArrowDown', 'End']
    const toStill = ['ArrowLeft', 'ArrowUp', 'Home']
    if (!toLearn.includes(e.key) && !toStill.includes(e.key)) return
    e.preventDefault()
    const next = toLearn.includes(e.key) ? 'learn' : 'still'
    pick(next)
    tabRefs.current[next]?.focus()
  }

  return (
    <Section tone="mist">
      <div className="mx-auto w-full min-w-0 max-w-6xl">
        <Reveal className="max-w-2xl">
          <H2>Imagine yourself 12 months from now.</H2>
          <p className="mt-4 text-lg text-ink/75">What would change if you became...</p>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 sm:mt-10">
          <div
            ref={cardRef}
            className={`rounded-[28px] border bg-white p-4 shadow-[0_24px_60px_-30px_rgba(34,59,99,0.4)] transition-colors duration-700 sm:p-7 ${
              learn ? 'border-marigold/50' : 'border-ink/10'
            }`}
          >
            {/* Toggle: premium segmented control */}
            <div
              role="radiogroup"
              aria-label="Choose a path"
              onKeyDown={onKeyDown}
              className="relative grid grid-cols-2 rounded-full border border-ink/10 bg-gradient-to-b from-ink/[0.07] to-ink/[0.03] p-1.5 shadow-[inset_0_2px_6px_rgba(34,59,99,0.1)] sm:max-w-md"
            >
              {/* Sliding pill (ek hi element, rang aur glow badalte hain) */}
              <motion.span
                aria-hidden="true"
                initial={false}
                animate={{
                  x: learn ? '100%' : '0%',
                  backgroundColor: learn ? '#FF9718' : '#FFFFFF',
                  boxShadow: learn
                    ? '0 10px 26px -8px rgba(255,151,24,0.85)'
                    : '0 6px 16px -6px rgba(34,59,99,0.35)',
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                className="pointer-events-none absolute bottom-1.5 left-1.5 top-1.5 w-[calc(50%-0.375rem)] overflow-hidden rounded-full"
              >
                {/* Glossy upar ki chamak */}
                <span className="absolute inset-0 rounded-full bg-gradient-to-b from-white/40 to-transparent" />

                {/* Learning pill par daudti shine */}
                {learn && !reduce && (
                  <motion.span
                    animate={{ x: ['-120%', '260%'] }}
                    transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 1.6 }}
                    className="absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/60 to-transparent"
                  />
                )}
              </motion.span>

              {TABS.map(({ id, label, Icon }) => {
                const on = mode === id
                return (
                  <button
                    key={id}
                    ref={(el) => {
                      tabRefs.current[id] = el
                    }}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    tabIndex={on ? 0 : -1}
                    onClick={() => pick(id)}
                    className={`relative z-10 flex min-h-[52px] items-center justify-center gap-2 rounded-full px-2 text-sm font-extrabold outline-none transition-[color,transform] duration-300 focus-visible:ring-2 focus-visible:ring-marigold focus-visible:ring-offset-2 active:scale-[0.97] sm:px-4 ${
                      on ? 'text-ink' : 'text-ink/50 hover:text-ink/80'
                    }`}
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={on && id === 'learn' && !reduce ? { y: [0, -2.5, 0] } : { y: 0 }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
                      className="grid place-items-center"
                    >
                      <Icon size={17} strokeWidth={2.6} />
                    </motion.span>
                    <span className="truncate">{label}</span>
                  </button>
                )
              })}
            </div>

            <div className="mt-6 grid gap-5 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-5">
              {/* Sawaal */}
              <div
                aria-live="polite"
                className="min-h-[4.25rem] lg:col-span-5 lg:col-start-8 lg:row-start-1"
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.p
                    key={mode}
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className={`font-display text-xl font-bold leading-snug transition-colors duration-500 sm:text-2xl ${
                      learn ? 'text-ink' : 'text-ink/55'
                    }`}
                  >
                    {learn
                      ? 'And then ask: what could happen if I start learning differently today?'
                      : 'Now ask yourself: what happens if nothing changes?'}
                  </motion.p>
                </AnimatePresence>
              </div>

              {/* Chart panel */}
              <div
                className={`relative overflow-hidden rounded-2xl p-4 transition-colors duration-700 sm:p-6 lg:col-span-7 lg:col-start-1 lg:row-span-2 lg:row-start-1 ${
                  learn ? 'bg-ink' : 'bg-ink/[0.06]'
                }`}
              >
                {learn && !reduce && (
                  <motion.span
                    aria-hidden="true"
                    animate={{ x: ['-100%', '400%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 1.5 }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                  />
                )}

                <div className="relative">
                  {/* Counter + Replay */}
                  <div className="flex items-center justify-between gap-3">
                    <p
                      className={`text-sm font-bold tabular-nums transition-colors duration-500 ${
                        learn ? 'text-marigold' : 'text-ink/60'
                      }`}
                    >
                      Month {reduce ? MONTHS : <motion.span>{month}</motion.span>} / {MONTHS}
                    </p>

                    <button
                      type="button"
                      onClick={replay}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-marigold ${
                        learn
                          ? 'bg-white/10 text-white hover:bg-white/20'
                          : 'bg-ink/10 text-ink hover:bg-ink/15'
                      }`}
                    >
                      <RotateCcw size={13} aria-hidden="true" />
                      Replay
                    </button>
                  </div>

                  {/* Bars */}
                  <div
                    role="img"
                    aria-label={
                      learn
                        ? 'Bars rising month by month over 12 months'
                        : 'Flat bars: no growth over 12 months'
                    }
                    className="relative mt-4 flex h-44 items-end gap-1.5 sm:h-56 sm:gap-2"
                  >
                    {Array.from({ length: MONTHS }, (_, i) => (
                      <Bar
                        key={`${mode}-${i}`}
                        index={i}
                        count={count}
                        learn={learn}
                        reduce={reduce}
                      />
                    ))}

                    {/* "Agar kuch na badalta" wala level */}
                    {learn && (
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-[20%] z-10 border-t border-dashed border-white/35"
                      />
                    )}
                  </div>

                  {/* Slider: ungli se kheencho, mahine badlenge */}
                  <div className="mt-4">
                    <input
                      ref={rangeRef}
                      type="range"
                      min="0"
                      max={MONTHS}
                      step="0.01"
                      defaultValue="0"
                      onChange={scrub}
                      aria-label="Drag to move through the 12 months"
                      className="block h-7 w-full cursor-pointer accent-marigold"
                    />
                    <div
                      className={`mt-1 flex justify-between text-[11px] font-semibold transition-colors duration-500 sm:text-xs ${
                        learn ? 'text-white/55' : 'text-ink/45'
                      }`}
                    >
                      <span>Today</span>
                      <span>12 months</span>
                    </div>
                    <p
                      className={`mt-2 text-center text-xs transition-colors duration-500 ${
                        learn ? 'text-white/40' : 'text-ink/40'
                      }`}
                    >
                      Drag the slider to explore each month
                    </p>
                  </div>
                </div>
              </div>

              {/* Chips: slider/counter ke saath ek-ek karke tick ke saath jalte hain */}
              <ul className="flex flex-wrap gap-2 lg:col-span-5 lg:col-start-8 lg:row-start-2 lg:self-start">
                {twelveMonths.map((t, i) => {
                  const on = learn && i < lit
                  return (
                    <li
                      key={t}
                      className={`flex items-center rounded-full border px-3.5 py-2 text-sm font-semibold transition-all duration-500 ${
                        on
                          ? 'border-marigold bg-white text-ink shadow-md'
                          : 'border-ink/10 bg-white/50 text-ink/45'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`grid h-4 shrink-0 place-items-center overflow-hidden rounded-full bg-marigold text-ink transition-all duration-500 ${
                          on ? 'mr-2 w-4 opacity-100' : 'mr-0 w-0 opacity-0'
                        }`}
                      >
                        <Check size={11} strokeWidth={3.5} />
                      </span>
                      {t}
                    </li>
                  )
                })}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Closing line: learning mode me chamakte hue aati hai */}
        <div className="mt-8 min-h-[3rem] sm:mt-10">
          <AnimatePresence>
            {learn && (
              <motion.p
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 1.2 }}
                className="font-display text-2xl font-extrabold sm:text-3xl"
              >
                <Shimmer reduce={reduce} gradient="from-hibiscus via-[#D9822B] to-hibiscus">
                  That’s the reason EleventX exists.
                </Shimmer>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}

/* =========================================
   MAIN
========================================= */

export default function Cost() {
  return (
    <>
      <CostOfStaying />
      <TwelveMonths />
    </>
  )
}