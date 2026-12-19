import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { BellOff, ArrowRight, Check, Sparkles } from 'lucide-react'
import { Section, H2, Reveal } from './ui'
import { groups, noise, purpose } from '../data'

const NAVY = '#223B63'
const ORANGE = '#FF9718'
const PURPLE = '#854278'
const EASE = [0.22, 1, 0.36, 1]

/* ---------------- Marquee row (never overflows its parent) ---------------- */
function MarqueeRow({ items, reverse = false, duration = 30, reduce }) {
  if (reduce) {
    return (
      <ul className="flex min-w-0 flex-wrap gap-2 px-5 sm:px-8">
        {items.map((g) => (
          <li
            key={g}
            className="rounded-full border border-ink/10 bg-white px-3 py-1.5 text-[13px] font-semibold sm:text-sm"
          >
            {g}
          </li>
        ))}
      </ul>
    )
  }

  /* repeat the set so one half is always wider than the screen */
  const base = [...items, ...items, ...items]

  const renderHalf = (prefix, hidden) =>
    base.map((g, i) => (
      <li
        key={`${prefix}-${i}`}
        aria-hidden={hidden || undefined}
        className="mr-2 shrink-0 whitespace-nowrap rounded-full border border-ink/10 bg-white px-3 py-1.5 text-[13px] font-semibold shadow-[0_8px_18px_-12px_rgba(34,59,99,0.4)] sm:mr-2.5 sm:px-3.5 sm:text-sm"
      >
        {g}
      </li>
    ))

  return (
    <div
      className="relative w-full max-w-full min-w-0 overflow-hidden"
      style={{
        maskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, black 8%, black 92%, transparent)',
      }}
    >
      <motion.ul
        className="flex w-max"
        animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {renderHalf('a', false)}
        {renderHalf('b', true)}
      </motion.ul>
    </div>
  )
}

/* ---------------- Left card: the noise ---------------- */
function NoiseCard({ reduce }) {
  const half = Math.ceil(groups.length / 2)
  const rowA = groups.length >= 4 ? groups.slice(0, half) : groups
  const rowB = groups.length >= 4 ? groups.slice(half) : groups

  return (
    <Reveal className="relative h-full min-w-0">
      <div className="relative h-full min-w-0 overflow-hidden rounded-[24px] border-2 border-dashed border-ink/25 bg-white/70 py-5 backdrop-blur-sm sm:rounded-[30px] sm:py-8">
        {/* dotted texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(${NAVY}16 1.2px, transparent 1.2px)`,
            backgroundSize: '18px 18px',
            maskImage: 'linear-gradient(180deg, black, transparent 80%)',
            WebkitMaskImage: 'linear-gradient(180deg, black, transparent 80%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-12 -top-12 h-44 w-44 rounded-full blur-3xl"
          style={{ background: PURPLE, opacity: 0.09 }}
        />

        {/* label */}
        <div className="relative px-5 sm:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-3 py-1">
            <BellOff className="h-3.5 w-3.5 text-ink/45" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/55">The usual</span>
          </div>
        </div>

        {/* marquee rows (full card width) */}
        <div className="relative mt-5 min-w-0 space-y-2.5">
          <MarqueeRow items={rowA} duration={30} reduce={reduce} />
          <MarqueeRow items={rowB} reverse duration={36} reduce={reduce} />
        </div>

        <div className="relative px-5 sm:px-8">
          <p className="mt-6 text-[15px] text-ink/70 sm:text-base">And most of them are filled with:</p>

          {/* noise as muted chat bubbles with drawn strike lines */}
          <ul className="mt-4 space-y-2.5">
            {noise.map((n, i) => (
              <motion.li
                key={n}
                initial={reduce ? false : { opacity: 0, x: i % 2 ? 18 : -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
                className={`flex min-w-0 ${i % 2 ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`relative min-w-0 max-w-[94%] px-3.5 py-2.5 sm:max-w-[90%] sm:px-4 ${
                    i % 2
                      ? 'rounded-2xl rounded-br-md bg-ink/[0.07]'
                      : 'rounded-2xl rounded-bl-md bg-white shadow-[0_8px_20px_-14px_rgba(34,59,99,0.4)]'
                  }`}
                >
                  <span className="relative block break-words font-display text-[clamp(1rem,4.2vw,1.25rem)] font-bold leading-snug text-ink/45">
                    {n}
                    <motion.span
                      aria-hidden="true"
                      initial={reduce ? { scaleX: 1 } : { scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true, margin: '-30px' }}
                      transition={{ duration: 0.6, delay: 0.35 + i * 0.12, ease: EASE }}
                      className="absolute inset-x-0 top-1/2 h-[2.5px] origin-left rounded-full bg-hibiscus"
                    />
                  </span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </Reveal>
  )
}

/* ---------------- Right card: EleventX ---------------- */
function PurposeCard({ reduce }) {
  const ref = useRef(null)

  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), { stiffness: 160, damping: 18 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-4, 4]), { stiffness: 160, damping: 18 })

  const onMove = (e) => {
    if (reduce || e.pointerType !== 'mouse') return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const x = e.clientX - r.left
    const y = e.clientY - r.top
    px.set(x / r.width)
    py.set(y / r.height)
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <Reveal delay={0.1} className="h-full min-w-0">
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="group relative h-full min-w-0 rounded-[24px] p-px sm:rounded-[30px]"
        style={{
          '--mx': '50%',
          '--my': '20%',
          rotateX: reduce ? 0 : rotateX,
          rotateY: reduce ? 0 : rotateY,
          transformPerspective: 1100,
        }}
      >
        {/* animated gradient border */}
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
        {/* outer glow */}
        <div
          aria-hidden="true"
          className="absolute inset-x-8 -bottom-5 h-10 rounded-full blur-2xl"
          style={{ background: ORANGE, opacity: 0.28 }}
        />

        <div className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-[23px] bg-ink p-5 text-white sm:rounded-[29px] sm:p-8">
          {/* glows */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full blur-3xl"
            style={{ background: ORANGE, opacity: 0.24 }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-52 w-52 rounded-full blur-3xl"
            style={{ background: PURPLE, opacity: 0.32 }}
          />
          {/* orbit ring */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full border border-white/10 sm:-right-20 sm:-top-20 sm:h-64 sm:w-64"
            animate={reduce ? {} : { rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
          >
            <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold shadow-[0_0_14px_rgba(255,151,24,0.9)]" />
            <div className="absolute inset-7 rounded-full border border-white/10" />
          </motion.div>
          {/* cursor spotlight (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 lg:block lg:group-hover:opacity-100"
            style={{ background: 'radial-gradient(380px circle at var(--mx) var(--my), rgba(255,255,255,0.10), transparent 65%)' }}
          />
          {/* grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
              backgroundSize: '36px 36px',
              maskImage: 'radial-gradient(ellipse 80% 70% at 70% 20%, black, transparent 75%)',
              WebkitMaskImage: 'radial-gradient(ellipse 80% 70% at 70% 20%, black, transparent 75%)',
            }}
          />

          {/* label */}
          <div className="relative mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-marigold" aria-hidden="true" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/80">The difference</span>
          </div>

          <p className="relative break-words font-display text-[clamp(1.5rem,6vw,2rem)] font-extrabold leading-tight tracking-[-0.02em]">
            <motion.span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${ORANGE}, #FFD08A, ${ORANGE})`,
                backgroundSize: '200% 100%',
              }}
              animate={reduce ? {} : { backgroundPosition: ['0% 50%', '200% 50%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
            >
              EleventX is different.
            </motion.span>
          </p>
          <p className="relative mt-3 text-[15px] text-white/80 sm:text-base">The purpose is simple:</p>

          {/* purpose tiles */}
          <ul className="relative mt-5 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2">
            {purpose.map((p, i) => (
              <motion.li
                key={p}
                initial={reduce ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.5, delay: 0.12 + i * 0.08, ease: EASE }}
                whileHover={reduce ? {} : { y: -5 }}
                className="relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.08] px-3.5 py-3.5 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.14] sm:px-4 sm:py-4"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-4 top-0 h-[2px] rounded-b-full"
                  style={{ background: `linear-gradient(90deg, transparent, ${i % 2 ? PURPLE : ORANGE}, transparent)` }}
                />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-white/45">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid h-5 w-5 shrink-0 place-items-center rounded-full text-white"
                    style={{ background: `linear-gradient(145deg, ${ORANGE}, ${PURPLE})` }}
                  >
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </span>
                </div>
                <span className="mt-1.5 block break-words font-display text-[clamp(1.1rem,4.6vw,1.5rem)] font-extrabold leading-tight">
                  {p}
                </span>
              </motion.li>
            ))}
          </ul>

          {/* step track */}
          <div aria-hidden="true" className="relative mt-6 px-1 sm:mt-7">
            <div className="absolute inset-x-1 top-1/2 h-px -translate-y-1/2 bg-white/15" />
            <motion.div
              className="absolute left-1 top-1/2 h-[3px] -translate-y-1/2 rounded-full"
              style={{ background: `linear-gradient(90deg, ${ORANGE}, ${PURPLE})` }}
              initial={reduce ? { width: 'calc(100% - 8px)' } : { width: '0%' }}
              whileInView={{ width: 'calc(100% - 8px)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, delay: 0.4, ease: EASE }}
            />
            <div className="relative flex items-center justify-between">
              {purpose.map((p, i) => (
                <motion.span
                  key={p}
                  initial={reduce ? false : { scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.4 + (i / Math.max(purpose.length - 1, 1)) * 1.3,
                    type: 'spring',
                    stiffness: 260,
                    damping: 16,
                  }}
                  className="h-3 w-3 rounded-full border-2 border-white bg-marigold shadow-[0_0_12px_rgba(255,151,24,0.85)]"
                />
              ))}
            </div>
          </div>

          <p className="relative mt-4 text-[15px] leading-relaxed text-white/80 sm:text-base">
            Every interaction should help you move one step forward.
          </p>
        </div>
      </motion.div>
    </Reveal>
  )
}

/* ---------------- Section ---------------- */
export default function Difference() {
  const reduce = useReducedMotion()

  return (
    <Section tone="mist">
      {/* wrapper: guarantees no horizontal scroll on any screen */}
      <div className="relative mx-auto w-full min-w-0 max-w-6xl" style={{ overflowX: 'clip' }}>
        {/* background accents */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div
            className="absolute -left-16 top-0 h-52 w-52 rounded-full blur-[80px] sm:h-64 sm:w-64 sm:blur-[90px]"
            style={{ background: ORANGE, opacity: 0.12 }}
          />
          <div
            className="absolute -right-16 bottom-0 h-56 w-56 rounded-full blur-[90px] sm:h-72 sm:w-72 sm:blur-[100px]"
            style={{ background: PURPLE, opacity: 0.12 }}
          />
        </div>

        {/* heading */}
        <Reveal className="relative min-w-0 max-w-3xl">
          <div className="mb-4 flex items-center gap-3" aria-hidden="true">
            <span
              className="h-1 w-10 rounded-full"
              style={{ background: `linear-gradient(90deg, ${ORANGE}, ${PURPLE})` }}
            />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink/55">Why EleventX</span>
          </div>
          <H2>This isn’t another WhatsApp group.</H2>
          <p className="mt-4 text-base text-ink/75 sm:mt-5 sm:text-lg">
            You probably already have enough WhatsApp groups.
          </p>
        </Reveal>

        {/* cards: stacked until lg, two columns from lg */}
        <div className="relative mx-auto mt-8 grid w-full min-w-0 max-w-2xl grid-cols-[minmax(0,1fr)] gap-3 sm:mt-10 lg:mt-12 lg:max-w-none lg:grid-cols-2 lg:gap-8">
          <NoiseCard reduce={reduce} />

          {/* center badge: between cards on mobile/tablet, centered on desktop */}
          <div
            aria-hidden="true"
            className="relative z-10 mx-auto -my-1 lg:absolute lg:left-1/2 lg:top-1/2 lg:my-0 lg:-translate-x-1/2 lg:-translate-y-1/2"
          >
            <motion.span
              className="absolute inset-0 rounded-full"
              style={{ background: ORANGE, opacity: 0.35 }}
              animate={reduce ? {} : { scale: [1, 1.6], opacity: [0.35, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
            />
            <span
              className="relative grid h-11 w-11 place-items-center rounded-full text-white sm:h-12 sm:w-12 lg:h-14 lg:w-14"
              style={{
                background: `linear-gradient(145deg, ${ORANGE}, ${PURPLE})`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.5), 0 14px 30px -10px ${ORANGE}cc`,
              }}
            >
              <ArrowRight className="h-5 w-5 rotate-90 lg:rotate-0" strokeWidth={2.5} />
            </span>
          </div>

          <PurposeCard reduce={reduce} />
        </div>
      </div>
    </Section>
  )
}