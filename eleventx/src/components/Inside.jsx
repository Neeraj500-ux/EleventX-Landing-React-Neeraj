import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Quote } from 'lucide-react'
import { H2, Reveal } from './ui'
import { inside } from '../data'

const NAVY = '#223B63'
const ORANGE = '#FF9718'
const PURPLE = '#854278'
const CHARCOAL = '#474747'

const accents = [
  {
    main: ORANGE,
    soft: 'rgba(255,151,24,0.18)',
    tint: 'rgba(255,151,24,0.09)',
    line: 'rgba(255,151,24,0.32)',
    text: '#A35C00',
  },
  {
    main: PURPLE,
    soft: 'rgba(133,66,120,0.18)',
    tint: 'rgba(133,66,120,0.07)',
    line: 'rgba(133,66,120,0.28)',
    text: PURPLE,
  },
  {
    main: NAVY,
    soft: 'rgba(34,59,99,0.18)',
    tint: 'rgba(34,59,99,0.06)',
    line: 'rgba(34,59,99,0.26)',
    text: NAVY,
  },
]

/* =====================================================
   REAL 3D SHAPES (auto-rotating, floating)
===================================================== */

function Cube({ size = 56, color, className = '', duration = 26, floatDuration = 8 }) {
  const half = size / 2
  const faces = [
    'rotateY(0deg)',
    'rotateY(90deg)',
    'rotateY(180deg)',
    'rotateY(270deg)',
    'rotateX(90deg)',
    'rotateX(-90deg)',
  ]
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ width: size, height: size, perspective: 900 }}
      animate={{ y: [0, -22, 0] }}
      transition={{ duration: floatDuration, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.div
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
        transition={{ duration, repeat: Infinity, ease: 'linear' }}
      >
        {faces.map((f) => (
          <span
            key={f}
            className="absolute inset-0 rounded-lg"
            style={{
              background: `linear-gradient(135deg, ${color}26, ${color}0D)`,
              border: `1.5px solid ${color}77`,
              transform: `${f} translateZ(${half}px)`,
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  )
}

function Ring({ size = 120, color, className = '', duration = 22, dashed = false }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        border: `2px ${dashed ? 'dashed' : 'solid'} ${color}66`,
        transformPerspective: 700,
      }}
      animate={{ rotateX: [0, 360], rotateY: [0, 360] }}
      transition={{ duration, repeat: Infinity, ease: 'linear' }}
    />
  )
}

function Orb({ size = 40, className = '', duration = 9 }) {
  return (
    <motion.div
      aria-hidden="true"
      className={`absolute rounded-full ${className}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 28%, #fff 0%, ${ORANGE} 38%, ${PURPLE} 100%)`,
        boxShadow: `0 14px 28px -10px ${PURPLE}88`,
      }}
      animate={{ y: [0, -26, 0], x: [0, 12, 0] }}
      transition={{ duration, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

function Floaters({ reduce }) {
  if (reduce) return null
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden md:block">
      <Ring color={ORANGE} size={130} className="left-[2%] top-[10%]" duration={24} />
      <Ring color={PURPLE} size={84} dashed className="left-[9%] top-[20%]" duration={30} />
      <Cube color={PURPLE} size={58} className="right-[5%] top-[9%]" duration={28} floatDuration={9} />
      <Cube color={ORANGE} size={34} className="right-[14%] top-[24%]" duration={20} floatDuration={7} />
      <Ring color={NAVY} size={100} className="right-[2%] top-[34%]" duration={26} />
      <Orb size={46} className="left-[4%] bottom-[14%]" duration={10} />
      <Orb size={28} className="right-[9%] bottom-[10%]" duration={8} />
      <Cube color={NAVY} size={42} className="left-[12%] bottom-[6%]" duration={32} floatDuration={10} />
    </div>
  )
}

/* =====================================================
   BACKGROUND
===================================================== */

function Backdrop({ progress, reduce }) {
  const yA = useTransform(progress, [0, 1], [-80, 80])
  const yB = useTransform(progress, [0, 1], [60, -60])

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: '#FBFAFD' }} />

      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(900px 500px at 12% 0%, rgba(255,151,24,0.16), transparent 60%),
            radial-gradient(800px 520px at 92% 18%, rgba(133,66,120,0.14), transparent 60%),
            radial-gradient(900px 500px at 50% 105%, rgba(34,59,99,0.12), transparent 62%)
          `,
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${NAVY}0D 1px, transparent 1px), linear-gradient(90deg, ${NAVY}0D 1px, transparent 1px)`,
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, black 30%, transparent 75%)',
        }}
      />

      <motion.div
        className="absolute left-[8%] top-24 h-72 w-72 rounded-full blur-[90px]"
        style={{ background: ORANGE, opacity: 0.18, y: reduce ? 0 : yA }}
        animate={reduce ? {} : { x: [0, 60, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-24 right-[6%] h-80 w-80 rounded-full blur-[100px]"
        style={{ background: PURPLE, opacity: 0.15, y: reduce ? 0 : yB }}
        animate={reduce ? {} : { x: [0, -60, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      <Floaters reduce={reduce} />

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

/* =====================================================
   ICON TILE (glass + orbiting dot)
===================================================== */

function IconTile({ Icon, accent, index, reduce }) {
  return (
    <div className="relative h-16 w-16" style={{ transform: 'translateZ(70px)' }}>
      {/* dashed orbit */}
      <span
        aria-hidden="true"
        className="absolute -inset-2.5 rounded-full border border-dashed"
        style={{ borderColor: `${accent.main}55` }}
      />
      {!reduce && (
        <motion.span
          aria-hidden="true"
          className="absolute -inset-2.5"
          animate={{ rotate: 360 }}
          transition={{ duration: 8 + index * 2, repeat: Infinity, ease: 'linear' }}
        >
          <span
            className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: accent.main, boxShadow: `0 0 14px ${accent.main}` }}
          />
        </motion.span>
      )}

      {/* glow under the tile */}
      <span
        aria-hidden="true"
        className="absolute inset-x-1 -bottom-3 h-6 rounded-full blur-xl"
        style={{ background: accent.main, opacity: 0.45 }}
      />

      <motion.span
        animate={reduce ? {} : { y: [0, -5, 0], rotate: [0, 3, -3, 0] }}
        transition={{ duration: 5 + index * 0.7, repeat: Infinity, ease: 'easeInOut' }}
        className="relative grid h-16 w-16 place-items-center rounded-[20px] text-white"
        style={{
          background: `linear-gradient(145deg, ${accent.main} 0%, ${accent.main}c4 100%)`,
          boxShadow: `inset 0 1px 0 rgba(255,255,255,0.45), inset 0 -8px 16px rgba(0,0,0,0.12), 0 10px 24px -8px ${accent.main}99`,
        }}
      >
        <span
          aria-hidden="true"
          className="absolute inset-x-1.5 top-1 h-1/2 rounded-t-[16px] bg-gradient-to-b from-white/35 to-transparent"
        />
        <Icon className="relative h-8 w-8" strokeWidth={2} aria-hidden="true" />
      </motion.span>
    </div>
  )
}

/* =====================================================
   TOPIC CHIP (CSS-only hover, no text bug)
===================================================== */

function Chip({ label, accent, active, delay, reduce }) {
  return (
    <li className="transition-transform duration-200 hover:-translate-y-1">
      <motion.span
        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay, duration: 0.4, ease: 'easeOut' }}
        data-active={active}
        style={{ '--c': accent.main, '--line': accent.line }}
        className="group/chip flex cursor-default items-center gap-1.5 rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#223B63] shadow-sm transition-[background-color,color,box-shadow,border-color] duration-200 hover:border-[var(--c)] hover:bg-[var(--c)] hover:text-white data-[active=true]:border-[var(--c)] data-[active=true]:shadow-[0_8px_18px_-8px_var(--c)]"
      >
        <span
          className="h-1.5 w-1.5 rounded-full bg-[var(--c)] transition-all duration-300 group-hover/chip:!bg-white"
          style={{ transform: active ? 'scale(1.7)' : 'scale(1)' }}
        />
        {label}
      </motion.span>
    </li>
  )
}

/* =====================================================
   CARD
===================================================== */

function Card({ item, accent, index, reduce }) {
  const { icon: Icon, title, text, chips, note } = item
  const ref = useRef(null)
  const mx = useMotionValue(50)
  const my = useMotionValue(30)
  const [active, setActive] = useState(-1)

  const rotateX = useSpring(useTransform(my, [0, 100], [6, -6]), { stiffness: 140, damping: 18 })
  const rotateY = useSpring(useTransform(mx, [0, 100], [-6, 6]), { stiffness: 140, damping: 18 })
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mx}% ${my}%, ${accent.soft}, transparent 65%)`
  const edgeGlow = useMotionTemplate`radial-gradient(260px circle at ${mx}% ${my}%, ${accent.main}, transparent 70%)`

  /* live wave: chips light up one after another */
  useEffect(() => {
    if (!chips?.length || reduce) return
    let interval
    const start = setTimeout(() => {
      interval = setInterval(() => setActive((a) => (a + 1) % chips.length), 1300)
    }, 1200 + index * 450)
    return () => {
      clearTimeout(start)
      clearInterval(interval)
    }
  }, [chips, reduce, index])

  const onMove = (e) => {
    if (reduce) return
    const r = ref.current.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }
  const onLeave = () => {
    mx.set(50)
    my.set(30)
  }

  return (
    <div className="h-full" style={{ perspective: 1400 }}>
      {/* idle 3D float: the card keeps moving by itself */}
      <motion.div
        className="h-full"
        style={{ transformStyle: 'preserve-3d' }}
        animate={reduce ? {} : { y: [0, -10, 0], rotateX: [2.5, -2.5, 2.5], rotateY: [-3.5, 3.5, -3.5] }}
        transition={{ duration: 7 + index * 1.3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* cursor tilt on top of the float */}
        <motion.div
          ref={ref}
          onMouseMove={onMove}
          onMouseLeave={onLeave}
          style={reduce ? {} : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
          whileHover={reduce ? {} : { y: -6 }}
          transition={{ type: 'spring', stiffness: 220, damping: 20 }}
          className="group relative h-full rounded-[28px] p-px"
        >
          {/* border layer: hairline + travelling light beam */}
          <div
            aria-hidden="true"
            className="absolute inset-0 overflow-hidden rounded-[28px]"
            style={{
              background: `linear-gradient(160deg, ${accent.line}, rgba(34,59,99,0.08) 38%, rgba(34,59,99,0.06) 62%, ${accent.line})`,
            }}
          >
            {!reduce && (
              <motion.div
                className="absolute -inset-[60%]"
                style={{
                  background: `conic-gradient(from 0deg, transparent 0deg, transparent 235deg, ${accent.main} 325deg, transparent 360deg)`,
                }}
                animate={{ rotate: 360 }}
                transition={{ duration: 9 + index * 1.5, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </div>

          {/* hover border that follows the cursor */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: edgeGlow }}
          />

          {/* colored ground shadow */}
          <div
            aria-hidden="true"
            className="absolute inset-x-6 -bottom-6 h-10 rounded-full blur-2xl transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: accent.main, opacity: 0.2 }}
          />

          {/* surface (no overflow-hidden here, so 3D depth works) */}
          <div
            className="relative flex h-full flex-col rounded-[27px] bg-white p-7 sm:p-8"
            style={{ transformStyle: 'preserve-3d', boxShadow: '0 30px 60px -30px rgba(34,59,99,0.28)' }}
          >
            {/* clipped decoration layer */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden rounded-[27px]">
              <motion.div
                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                style={{ background: spotlight }}
              />
              <div
                className="absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
                style={{ background: accent.main, opacity: 0.12 }}
              />
              {!reduce && (
                <motion.div
                  className="absolute -left-10 bottom-8 h-44 w-44 rounded-full blur-3xl"
                  style={{ background: accent.main, opacity: 0.1 }}
                  animate={{ x: [0, 140, 0], y: [0, -70, 0] }}
                  transition={{ duration: 12 + index * 2, repeat: Infinity, ease: 'easeInOut' }}
                />
              )}
              {!reduce && (
                <motion.span
                  className="absolute top-0 h-full w-1/4 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent"
                  initial={{ left: '-40%' }}
                  animate={{ left: ['-40%', '140%'] }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    repeatDelay: 5 + index * 1.5,
                    ease: 'easeInOut',
                  }}
                />
              )}
              <span
                className="absolute inset-x-10 top-0 h-[3px] rounded-b-full"
                style={{ background: `linear-gradient(90deg, transparent, ${accent.main}, transparent)` }}
              />
            </div>

            {/* header row */}
            <div className="relative flex items-start justify-between">
              <IconTile Icon={Icon} accent={accent} index={index} reduce={reduce} />
              <span
                className="rounded-full border px-2.5 py-1 text-[11px] font-bold tracking-[0.18em]"
                style={{
                  color: accent.text,
                  borderColor: accent.line,
                  background: accent.tint,
                  transform: 'translateZ(30px)',
                }}
              >
                0{index + 1}
              </span>
            </div>

            {/* body */}
            <h3
              className="relative mt-8 font-display text-[1.6rem] font-extrabold leading-tight"
              style={{ color: NAVY, transform: 'translateZ(40px)' }}
            >
              {title}
            </h3>
            <p
              className="relative mt-3 text-[15px] leading-relaxed"
              style={{ color: CHARCOAL, transform: 'translateZ(18px)' }}
            >
              {text}
            </p>

            {chips && (
              <div className="relative" style={{ transform: 'translateZ(26px)' }}>
                {index === 0 && (
                  <p
                    className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em]"
                    style={{ color: accent.text }}
                  >
                    Topics can include
                  </p>
                )}
                <ul className={`${index === 0 ? 'mt-3' : 'mt-6'} flex flex-wrap gap-2`}>
                  {chips.map((c, ci) => (
                    <Chip
                      key={c}
                      label={c}
                      accent={accent}
                      active={active === ci}
                      delay={0.2 + ci * 0.04}
                      reduce={reduce}
                    />
                  ))}
                </ul>
              </div>
            )}

            <div className="flex-1" />

            {note && (
              <div
                className="relative mt-7 flex items-start gap-3 rounded-2xl border p-4"
                style={{
                  background: accent.tint,
                  borderColor: accent.line,
                  transform: 'translateZ(34px)',
                }}
              >
                <motion.span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white"
                  style={{ background: accent.main, boxShadow: `0 6px 14px -4px ${accent.main}aa` }}
                  animate={reduce ? {} : { scale: [1, 1.12, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <Quote className="h-4 w-4" aria-hidden="true" />
                </motion.span>
                <p className="text-[15px] font-semibold leading-snug" style={{ color: accent.text }}>
                  {note}
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

/* =====================================================
   SECTION
===================================================== */

export default function Inside() {
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })

  return (
    <section id="inside" ref={ref} className="relative isolate w-full overflow-hidden">
      <Backdrop progress={scrollYProgress} reduce={reduce} />

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        {/* ---------- Header ---------- */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <span
            className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border bg-white/70 px-4 py-1.5 text-sm font-bold shadow-sm backdrop-blur"
            style={{ color: '#A35C00', borderColor: 'rgba(255,151,24,0.4)' }}
          >
            {!reduce && (
              <motion.span
                aria-hidden="true"
                className="absolute top-0 h-full w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white to-transparent"
                initial={{ left: '-40%' }}
                animate={{ left: ['-40%', '140%'] }}
                transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 3.5, ease: 'easeInOut' }}
              />
            )}
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full" style={{ background: ORANGE }} />
              <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: ORANGE }} />
            </span>
            <span className="relative">It’s free to join.</span>
          </span>

          <H2 className="mt-6 !text-[#223B63]">
            But the conversations can be{' '}
            <span className="relative inline-block whitespace-nowrap">
              <motion.span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: `linear-gradient(90deg, ${ORANGE}, ${PURPLE}, ${ORANGE})`,
                  backgroundSize: '200% 100%',
                }}
                animate={reduce ? {} : { backgroundPosition: ['0% 50%', '200% 50%'] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
              >
                priceless.
              </motion.span>
              <svg aria-hidden="true" viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full" fill="none">
                <motion.path
                  d="M2 8 C 50 0, 150 0, 198 8"
                  stroke={ORANGE}
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}
                />
              </svg>
            </span>
          </H2>

          <p className="mt-7 text-lg" style={{ color: CHARCOAL }}>
            Inside EleventX, you’ll get access to:
          </p>
        </Reveal>

        {/* ---------- Cards ---------- */}
        <div className="mt-16 grid items-stretch gap-8 lg:grid-cols-3">
          {inside.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.12} className="h-full">
              <Card item={item} accent={accents[i % accents.length]} index={i} reduce={reduce} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}