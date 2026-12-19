import { useRef } from 'react'
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion'
import { audience } from '../data'

const NAVY = '#223B63'
const ORANGE = '#FF9718'
const PURPLE = '#854278'
const CHARCOAL = '#474747'
const EASE = [0.22, 1, 0.36, 1]

const accents = [
  { main: ORANGE, alt: PURPLE, tint: 'rgba(255,151,24,0.10)', line: 'rgba(255,151,24,0.32)', soft: 'rgba(255,151,24,0.16)', text: '#A35C00' },
  { main: PURPLE, alt: NAVY, tint: 'rgba(133,66,120,0.08)', line: 'rgba(133,66,120,0.30)', soft: 'rgba(133,66,120,0.15)', text: PURPLE },
  { main: NAVY, alt: ORANGE, tint: 'rgba(34,59,99,0.07)', line: 'rgba(34,59,99,0.28)', soft: 'rgba(34,59,99,0.14)', text: NAVY },
]

/* ---------------- Full-width premium background ---------------- */
function Backdrop({ reduce }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: '#FBFAFD' }} />

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(800px 480px at 8% 0%, rgba(255,151,24,0.15), transparent 60%),
            radial-gradient(800px 500px at 96% 55%, rgba(133,66,120,0.13), transparent 60%),
            radial-gradient(900px 480px at 40% 110%, rgba(34,59,99,0.10), transparent 62%)
          `,
        }}
      />

      {/* fading grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${NAVY}0D 1px, transparent 1px), linear-gradient(90deg, ${NAVY}0D 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 35%, black 30%, transparent 75%)',
        }}
      />

      {/* floating blobs */}
      <motion.div
        className="absolute left-[4%] top-16 h-48 w-48 rounded-full blur-[80px] sm:h-64 sm:w-64 sm:blur-[90px]"
        style={{ background: ORANGE, opacity: 0.16 }}
        animate={reduce ? {} : { x: [0, 50, 0], y: [0, 30, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-12 right-[3%] h-56 w-56 rounded-full blur-[90px] sm:h-72 sm:w-72 sm:blur-[100px]"
        style={{ background: PURPLE, opacity: 0.14 }}
        animate={reduce ? {} : { x: [0, -50, 0], y: [0, -30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* floating diamonds */}
      {[
        { l: '12%', t: '22%', c: ORANGE, s: 10, d: 7 },
        { l: '88%', t: '30%', c: PURPLE, s: 12, d: 9 },
        { l: '78%', t: '78%', c: ORANGE, s: 8, d: 8 },
        { l: '6%', t: '70%', c: NAVY, s: 10, d: 10 },
      ].map((p, i) => (
        <motion.span
          key={i}
          className="absolute hidden rotate-45 rounded-[3px] sm:block"
          style={{ left: p.l, top: p.t, width: p.s, height: p.s, background: p.c, opacity: 0.35 }}
          animate={reduce ? {} : { y: [0, -16, 0], rotate: [45, 135, 45] }}
          transition={{ duration: p.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      <div
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${NAVY}22, transparent)` }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: `linear-gradient(90deg, transparent, ${NAVY}22, transparent)` }}
      />
    </div>
  )
}

/* ---------------- Card ---------------- */
function AudienceCard({ icon: Icon, title, text, index, total, reduce }) {
  const accent = accents[index % accents.length]
  const ref = useRef(null)

  /* 3D tilt (mouse only, springs, no re-render) */
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(py, [0, 1], [5, -5]), { stiffness: 180, damping: 18 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-5, 5]), { stiffness: 180, damping: 18 })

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

  const isLastOdd = total % 2 === 1 && index === total - 1

  return (
    <motion.li
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      initial={reduce ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: (index % 2) * 0.1, ease: EASE }}
      whileHover={reduce ? {} : { y: -6 }}
      className={`group relative min-w-0 rounded-[26px] p-px sm:rounded-[30px] ${
        isLastOdd ? 'md:col-span-2 md:mx-auto md:w-[calc(50%-0.875rem)] lg:w-[calc(50%-0.875rem)]' : ''
      }`}
      style={{
        '--mx': '50%',
        '--my': '30%',
        rotateX: reduce ? 0 : rotateX,
        rotateY: reduce ? 0 : rotateY,
        transformPerspective: 1000,
        transformStyle: 'preserve-3d',
      }}
    >
      {/* resting hairline border */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit]"
        style={{
          background: `linear-gradient(160deg, ${accent.line}, rgba(34,59,99,0.08) 40%, rgba(34,59,99,0.06) 60%, ${accent.line})`,
        }}
      />
      {/* hover border following the cursor */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 md:group-hover:opacity-100"
        style={{ background: `radial-gradient(260px circle at var(--mx) var(--my), ${accent.main}, transparent 70%)` }}
      />
      {/* soft colored shadow */}
      <div
        aria-hidden="true"
        className="absolute inset-x-8 -bottom-5 h-10 rounded-full blur-2xl transition-opacity duration-300 md:group-hover:opacity-100"
        style={{ background: accent.main, opacity: 0.16 }}
      />

      {/* surface */}
      <div
        className="relative flex h-full min-w-0 flex-col overflow-hidden rounded-[25px] bg-white p-5 sm:rounded-[29px] sm:p-7 lg:p-8"
        style={{ boxShadow: '0 28px 56px -30px rgba(34,59,99,0.30)' }}
      >
        {/* cursor spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 md:group-hover:opacity-100"
          style={{ background: `radial-gradient(380px circle at var(--mx) var(--my), ${accent.soft}, transparent 65%)` }}
        />
        {/* left accent bar */}
        <span
          aria-hidden="true"
          className="absolute bottom-8 left-0 top-8 w-[3px] rounded-r-full"
          style={{ background: `linear-gradient(180deg, ${accent.main}, ${accent.alt})` }}
        />
        {/* corner tint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full blur-3xl"
          style={{ background: accent.main, opacity: 0.1 }}
        />
        {/* decorative rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full border sm:h-52 sm:w-52"
          style={{ borderColor: accent.line }}
        >
          <div className="absolute inset-5 rounded-full border" style={{ borderColor: accent.line }} />
          <div className="absolute inset-10 rounded-full border" style={{ borderColor: accent.line }} />
        </div>
        {/* big outline number watermark */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 right-3 select-none font-display text-[96px] font-extrabold leading-none tracking-[-0.06em] sm:text-[120px]"
          style={{ color: 'transparent', WebkitTextStroke: `1.5px ${accent.line}`, opacity: 0.75 }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        {/* shine sweep on hover (desktop) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-1/2 top-0 hidden h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent opacity-0 transition-all duration-[1100ms] ease-out md:block md:group-hover:left-[140%] md:group-hover:opacity-100"
        />
        {/* top accent line */}
        <span
          aria-hidden="true"
          className="absolute inset-x-10 top-0 h-[3px] rounded-b-full"
          style={{ background: `linear-gradient(90deg, transparent, ${accent.main}, transparent)` }}
        />

        {/* header row: icon + number */}
        <div className="relative flex items-start justify-between gap-3" style={{ transform: 'translateZ(30px)' }}>
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute inset-x-1 -bottom-3 h-6 rounded-full blur-xl"
              style={{ background: accent.main, opacity: 0.45 }}
            />
            <motion.span
              animate={reduce ? {} : { y: [0, -4, 0] }}
              transition={{ duration: 4.5 + (index % 3) * 0.6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative grid h-14 w-14 place-items-center rounded-[18px] text-white sm:h-16 sm:w-16 sm:rounded-[20px]"
              style={{
                background: `linear-gradient(145deg, ${accent.main}, ${accent.alt})`,
                boxShadow: `inset 0 1px 0 rgba(255,255,255,0.5), inset 0 -8px 16px rgba(0,0,0,0.14), 0 12px 26px -8px ${accent.main}aa`,
              }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-1.5 top-1 h-1/2 rounded-t-[14px] bg-gradient-to-b from-white/40 to-transparent"
              />
              <Icon
                className="relative h-6 w-6 transition-transform duration-500 motion-safe:group-hover:scale-110 motion-safe:group-hover:-rotate-6 sm:h-7 sm:w-7"
                strokeWidth={2}
                aria-hidden="true"
              />
            </motion.span>
          </div>

          <span
            className="rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-[0.18em]"
            style={{ color: accent.text, borderColor: accent.line, background: accent.tint }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* content */}
        <div className="relative mt-6 min-w-0 flex-1 sm:mt-7" style={{ transform: 'translateZ(20px)' }}>
          <h3
            className="break-words font-display text-[19px] font-extrabold leading-[1.3] tracking-[-0.02em] min-[400px]:text-[20px] sm:text-[23px] lg:text-[25px]"
            style={{ color: NAVY }}
          >
            {title}
          </h3>
          <p
            className="mt-3 break-words text-[14px] leading-[1.8] sm:text-[15px] lg:text-base"
            style={{ color: CHARCOAL }}
          >
            {text}
          </p>
        </div>

        {/* bottom accent */}
        <div aria-hidden="true" className="relative mt-6 flex items-center gap-3 sm:mt-7">
          <div
            className="h-[3px] w-10 shrink-0 rounded-full transition-all duration-500 md:group-hover:w-20"
            style={{ background: `linear-gradient(90deg, ${accent.main}, ${accent.alt})` }}
          />
          <div
            className="h-px flex-1"
            style={{ background: `linear-gradient(90deg, ${accent.line}, transparent)` }}
          />
          <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: accent.main }} />
        </div>
      </div>
    </motion.li>
  )
}

/* ---------------- Section ---------------- */
export default function Audience() {
  const reduce = useReducedMotion()
  const items = Array.isArray(audience) ? audience : []

  return (
    <section className="relative isolate w-full overflow-hidden py-16 sm:py-24 lg:py-28">
      <Backdrop reduce={reduce} />

      <div className="relative mx-auto w-full min-w-0 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ---------- Heading ---------- */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mx-auto max-w-4xl text-center"
        >
          {/* eyebrow pill */}
          <div
            className="mx-auto mb-5 inline-flex items-center gap-2.5 rounded-full border bg-white/80 px-4 py-1.5 backdrop-blur"
            style={{ borderColor: 'rgba(255,151,24,0.35)', boxShadow: '0 10px 28px -14px rgba(255,151,24,0.5)' }}
          >
            <span aria-hidden="true" className="relative flex h-2.5 w-2.5">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-sm rotate-45"
                style={{ background: ORANGE, opacity: 0.5 }}
              />
              <span className="relative inline-flex h-2.5 w-2.5 rotate-45 rounded-sm" style={{ background: ORANGE }} />
            </span>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] sm:text-xs" style={{ color: NAVY }}>
              Who it&apos;s for
            </span>
          </div>

          <h2
            className="font-display text-[clamp(1.9rem,5.4vw,4rem)] font-extrabold leading-[1.12] tracking-[-0.04em]"
            style={{ color: NAVY }}
          >
            <motion.span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${ORANGE}, ${PURPLE}, ${ORANGE})`,
                backgroundSize: '200% 100%',
              }}
              animate={reduce ? {} : { backgroundPosition: ['0% 50%', '200% 50%'] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            >
              EleventX
            </motion.span>{' '}
            is for you if...
          </h2>

          <div aria-hidden="true" className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span
              className="h-px w-10 sm:w-16"
              style={{ background: `linear-gradient(90deg, transparent, ${ORANGE})` }}
            />
            <span
              className="h-1 w-24 rounded-full sm:w-32"
              style={{ background: `linear-gradient(90deg, ${ORANGE}, ${PURPLE}, ${NAVY})` }}
            />
            <span
              className="h-px w-10 sm:w-16"
              style={{ background: `linear-gradient(270deg, transparent, ${NAVY})` }}
            />
          </div>
        </motion.div>

        {/* ---------- Cards: 1 col on mobile, 2 col from md ---------- */}
        <ul className="mt-10 grid grid-cols-1 gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:mt-16 lg:gap-7">
          {items.map(({ icon, title, text }, index) => (
            <AudienceCard
              key={title}
              icon={icon}
              title={title}
              text={text}
              index={index}
              total={items.length}
              reduce={reduce}
            />
          ))}
        </ul>
      </div>
    </section>
  )
}