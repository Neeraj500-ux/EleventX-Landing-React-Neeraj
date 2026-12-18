import { useEffect, useRef, useState } from 'react'
import {
  MotionConfig,
  motion,
  useAnimationFrame,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  Mic2,
  MessagesSquare,
  Users,
  ArrowRight,
  Compass,
  TrendingUp,
  ShieldCheck,
  Eye,
  Award,
  CheckCheck,
  Lock,
  Video,
  Briefcase,
  MessageCircle,
  Gift,
} from 'lucide-react'
import { Cta } from './ui'

const ease = [0.22, 1, 0.36, 1]

/* ---------- content ---------- */

const features = [
  { icon: Mic2, label: 'Live masterclasses', note: 'Learn directly from experienced event professionals.' },
  { icon: MessagesSquare, label: 'Live Q&A sessions', note: 'Ask the career questions that actually matter.' },
  { icon: Users, label: 'Like-minded professionals', note: 'Connect with people who understand your industry.' },
]

const pillars = [
  { icon: Compass, title: 'Clarity', text: 'Know where your event career is heading and what to do next.' },
  { icon: TrendingUp, title: 'Capability', text: 'Build the skills that take you from delivering events to leading them.' },
  { icon: ShieldCheck, title: 'Confidence', text: 'Walk into every room, client call and pitch with certainty.' },
  { icon: Eye, title: 'Recognition', text: 'Become visible to the people who shape opportunities.' },
  { icon: Award, title: 'Growth', text: 'Grow at the same speed as the work you deliver.' },
]

const journey = [
  { icon: Mic2, title: 'Learn', text: 'Attend live masterclasses' },
  { icon: MessagesSquare, title: 'Ask', text: 'Get real career answers' },
  { icon: Users, title: 'Connect', text: 'Meet like-minded people' },
  { icon: TrendingUp, title: 'Grow', text: 'Move your career forward' },
]

const perks = [
  { icon: Mic2, text: 'Live masterclasses' },
  { icon: MessagesSquare, text: 'Q&A' },
  { icon: Users, text: 'Like-minded event professionals' },
]

const rowA = [
  { icon: Mic2, text: 'Live masterclasses' },
  { icon: MessagesSquare, text: 'Career Q&A' },
  { icon: Briefcase, text: 'Event professionals' },
  { icon: MessageCircle, text: 'WhatsApp community' },
]
const rowB = [
  { icon: TrendingUp, text: 'Skill building' },
  { icon: Eye, text: 'Visibility' },
  { icon: ShieldCheck, text: 'Confidence' },
  { icon: Gift, text: '100% free' },
]

const gradientText = 'bg-gradient-to-r from-[#ff3d6e] via-[#ff6a3d] to-[#ffb800] bg-clip-text text-transparent'
const scrollerCls =
  'flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 sm:-mx-8 sm:px-8 sm:scroll-px-8'

const reveal = (delay = 0) => ({
  initial: { opacity: 0, y: 32, filter: 'blur(8px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.9, delay, ease },
})

/* ---------- helpers ---------- */

function ScrollBar() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 })
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#ff3d6e] via-[#ff6a3d] to-[#ffb800]"
      aria-hidden="true"
    />
  )
}

function Magnetic({ children, strength = 0.3 }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 })
  return (
    <motion.div
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
      whileTap={{ scale: 0.96 }}
      className="relative inline-block"
    >
      {children}
    </motion.div>
  )
}

function Words({ text, delay = 0 }) {
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={i} className="mr-[0.22em] inline-block overflow-hidden pb-1 align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0, filter: 'blur(8px)' }}
            animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, delay: delay + i * 0.08, ease }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </>
  )
}

function ScrollWord({ word, range, progress }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return (
    <motion.span style={{ opacity }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  )
}

function ScrollWords({ text, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] })
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <ScrollWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  )
}

/* soft tinted icon tile that fills with the brand gradient when its parent .group is hovered */
function IconTile({ icon: Icon, size = 44, className = '' }) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#fff4ef] to-[#ffeed8] shadow-[0_6px_16px_-8px_rgba(255,61,110,0.35)] ring-1 ring-hibiscus/15 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <span className="absolute inset-0 bg-gradient-to-br from-[#ff3d6e] to-[#ff8a3d] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <Icon size={Math.round(size * 0.46)} strokeWidth={1.9} className="relative text-hibiscus transition-colors duration-500 group-hover:text-white" />
    </span>
  )
}

/* white card with soft shadow and a cursor spotlight */
function SpotCard({ children, className = '' }) {
  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const bg = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgba(255,106,61,0.13), transparent 70%)`
  return (
    <div
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        mx.set(e.clientX - r.left)
        my.set(e.clientY - r.top)
      }}
      onMouseLeave={() => {
        mx.set(-300)
        my.set(-300)
      }}
      className={`group relative overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-[0_1px_2px_rgba(20,10,60,0.04),0_18px_40px_-22px_rgba(20,10,60,0.22)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-26px_rgba(255,61,110,0.35)] ${className}`}
    >
      <motion.div style={{ background: bg }} className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
      {children}
    </div>
  )
}

/* smooth infinite carousel: auto-scroll, eases down on hover, drag or swipe to move */
function Carousel({ items, reverse = false, speed = 48 }) {
  const x = useMotionValue(0)
  const slow = useMotionValue(1)
  const k = useSpring(slow, { stiffness: 70, damping: 20 })
  const setRef = useRef(null)
  const width = useRef(1)
  const dragging = useRef(false)

  useEffect(() => {
    const el = setRef.current
    if (!el) return
    const measure = () => {
      width.current = el.offsetWidth || 1
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  useAnimationFrame((_, dt) => {
    if (dragging.current) return
    x.set(x.get() + (reverse ? 1 : -1) * speed * k.get() * (Math.min(dt, 64) / 1000))
  })

  const tx = useTransform(x, (v) => {
    const w = width.current
    return `${((v % w) - w) % w}px`
  })

  const set = [...items, ...items, ...items]
  const renderSet = (hidden) => (
    <div ref={hidden ? undefined : setRef} className="flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4" aria-hidden={hidden || undefined}>
      {set.map(({ icon: Icon, text }, i) => (
        <span
          key={i}
          className="group flex select-none items-center gap-3 whitespace-nowrap rounded-full border border-ink/10 bg-white py-2 pl-2 pr-5 text-[13px] font-semibold text-ink/75 shadow-[0_8px_20px_-14px_rgba(20,10,60,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:text-ink hover:shadow-[0_14px_28px_-14px_rgba(255,61,110,0.45)] sm:text-[15px]"
        >
          <IconTile icon={Icon} size={34} className="!rounded-full" />
          {text}
        </span>
      ))}
    </div>
  )

  return (
    <motion.div
      onPanStart={() => {
        dragging.current = true
        slow.set(0)
      }}
      onPan={(_, info) => x.set(x.get() + info.delta.x)}
      onPanEnd={() => {
        dragging.current = false
        slow.set(1)
      }}
      onMouseEnter={() => slow.set(0.2)}
      onMouseLeave={() => !dragging.current && slow.set(1)}
      style={{ touchAction: 'pan-y' }}
      className="flex cursor-grab overflow-hidden py-1 active:cursor-grabbing [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
    >
      <motion.div style={{ x: tx }} className="flex shrink-0">
        {renderSet(false)}
        {renderSet(true)}
      </motion.div>
    </motion.div>
  )
}

/* ---------- phone ---------- */

function Bubble({ delay, className = '', children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: 'spring', stiffness: 260, damping: 22 }}
      className={`rounded-2xl bg-white px-3 py-2 text-[12.5px] leading-snug text-ink shadow-[0_1px_2px_rgba(20,10,60,0.1)] ${className}`}
    >
      {children}
    </motion.div>
  )
}

function Typing({ delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: [0, 1, 1, 0], height: [0, 34, 34, 0] }}
      transition={{ delay, duration: 1.3, times: [0, 0.15, 0.85, 1] }}
      className="overflow-hidden"
      aria-hidden="true"
    >
      <div className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-md bg-white px-3 py-2.5 shadow-sm">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-ink/40"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.14 }}
          />
        ))}
      </div>
    </motion.div>
  )
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[252px] sm:w-[300px]">
      <div className="absolute -bottom-10 left-1/2 h-12 w-[75%] -translate-x-1/2 rounded-[100%] bg-hibiscus/25 blur-2xl" aria-hidden="true" />

      {/* light titanium frame */}
      <div className="relative rounded-[2.8rem] bg-gradient-to-b from-white to-[#e7e1f3] p-[9px] shadow-[0_50px_90px_-30px_rgba(20,10,60,0.45)] ring-1 ring-ink/10">
        <div className="relative overflow-hidden rounded-[2.3rem] bg-[#efe9e1] ring-1 ring-ink/10">
          <motion.div
            className="pointer-events-none absolute inset-y-0 -left-1/2 z-30 w-1/2 skew-x-[-18deg] bg-gradient-to-r from-transparent via-white/40 to-transparent"
            animate={{ x: ['0%', '340%'] }}
            transition={{ duration: 2.8, repeat: Infinity, repeatDelay: 5, ease: 'easeInOut', delay: 3.5 }}
            aria-hidden="true"
          />
          <div className="absolute left-1/2 top-2.5 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-white/90 ring-1 ring-ink/10" aria-hidden="true" />

          <div className="relative z-10 flex items-center gap-3 bg-gradient-to-r from-[#ff3d6e] to-[#ff7a3d] px-4 pb-3 pt-11 text-white">
            <span className="relative grid h-10 w-10 place-items-center rounded-full bg-white font-display text-sm font-extrabold text-hibiscus">
              11X
              <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-[#25d366] ring-2 ring-[#ff5a55]" />
            </span>
            <div className="flex-1 leading-tight">
              <p className="text-sm font-semibold">EleventX Community</p>
              <p className="text-[11px] text-white/80">Event professionals, free to join</p>
            </div>
            <Video className="h-4 w-4 text-white/85" aria-hidden="true" />
          </div>

          <div className="relative min-h-[290px] space-y-2.5 px-3 py-4 [background-image:radial-gradient(rgba(20,10,60,0.05)_1px,transparent_1px)] [background-size:14px_14px] sm:min-h-[300px]">
            <p className="mx-auto flex w-fit items-center gap-1 rounded-full bg-white/80 px-3 py-1 text-[10px] font-medium text-ink/60">
              <Lock className="h-2.5 w-2.5" aria-hidden="true" /> A community for event professionals
            </p>

            <Bubble delay={0.8} className="max-w-[86%] rounded-tl-md">
              Welcome to EleventX 👋
            </Bubble>

            <Bubble delay={1.4} className="max-w-[92%] rounded-tl-md">
              <span className="mb-1.5 flex items-center justify-between rounded-lg bg-mist px-2 py-1 text-[11px] font-bold text-hibiscus">
                <span className="flex items-center gap-1.5">
                  <Mic2 className="h-3 w-3" aria-hidden="true" /> Live masterclass
                </span>
                <span className="flex items-center gap-1">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hibiscus opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-hibiscus" />
                  </span>
                  Live
                </span>
              </span>
              Starting soon. Join and learn with us.
              <span className="mt-2 block h-1 overflow-hidden rounded-full bg-ink/10">
                <motion.span
                  className="block h-full rounded-full bg-gradient-to-r from-[#ff3d6e] to-[#ffb800]"
                  initial={{ width: '0%' }}
                  animate={{ width: '72%' }}
                  transition={{ delay: 2, duration: 1.8, ease }}
                />
              </span>
              <span className="mt-1 flex justify-end">
                <CheckCheck className="h-3 w-3 text-sky-500" aria-hidden="true" />
              </span>
            </Bubble>

            <Typing delay={2.4} />

            <Bubble delay={3.7} className="max-w-[86%] rounded-tl-md">
              Have a career question? Ask it in the Q&amp;A.
            </Bubble>

            <Bubble delay={4.5} className="ml-auto w-fit max-w-[80%] rounded-tr-md bg-[#dcf8c6]">
              I’m in! 🙌
            </Bubble>
          </div>

          <div className="flex items-center gap-2 bg-white/90 px-3 py-3">
            <span className="flex-1 rounded-full bg-mist px-4 py-2 text-[11px] text-ink/40">Message</span>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#ff3d6e] to-[#ff7a3d] text-white">
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

function TiltStage() {
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const rx = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 })
  const ry = useSpring(useTransform(px, [-0.5, 0.5], [-11, 11]), { stiffness: 120, damping: 18 })
  const cx = useSpring(useTransform(px, [-0.5, 0.5], [16, -16]), { stiffness: 90, damping: 16 })
  const cy = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), { stiffness: 90, damping: 16 })

  const chips = [
    { icon: Mic2, text: 'Live masterclasses', cls: 'left-0 top-24 lg:-left-10', delay: 1.4, from: -30, dur: 6 },
    { icon: MessagesSquare, text: 'Live Q&A', cls: 'right-0 top-48 lg:-right-8', delay: 1.7, from: 30, dur: 7 },
    { icon: Users, text: 'Real connections', cls: 'left-2 bottom-24 lg:-left-4', delay: 2, from: -30, dur: 8 },
  ]

  return (
    <div
      className="relative px-2 py-8 sm:px-4 sm:py-10"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        px.set((e.clientX - r.left) / r.width - 0.5)
        py.set((e.clientY - r.top) / r.height - 0.5)
      }}
      onMouseLeave={() => {
        px.set(0)
        py.set(0)
      }}
    >
      <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-hidden="true">
        {[0, 1].map((i) => (
          <motion.span
            key={i}
            className="absolute rounded-full border border-hibiscus/20"
            style={{ width: `min(88vw, ${340 + i * 130}px)`, height: `min(88vw, ${340 + i * 130}px)` }}
            animate={{ scale: [1, 1.05, 1], opacity: [0.7, 0.2, 0.7] }}
            transition={{ duration: 6, repeat: Infinity, delay: i * 1.2, ease: 'easeInOut' }}
          />
        ))}
        <motion.span
          className="absolute h-[300px] w-[300px] rounded-full bg-[conic-gradient(from_0deg,rgba(255,106,61,0.38),rgba(255,184,0,0.3),rgba(139,123,255,0.35),rgba(255,106,61,0.38))] blur-3xl sm:h-[340px] sm:w-[340px]"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        />
      </div>

      <motion.div initial={{ opacity: 0, y: 70, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 1.1, delay: 0.25, ease }}>
        <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}>
          <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}>
            <PhoneMockup />
          </motion.div>
        </motion.div>
      </motion.div>

      {chips.map(({ icon: Icon, text, cls, delay, from, dur }) => (
        <motion.div key={text} style={{ x: cx, y: cy }} className={`absolute z-10 hidden sm:block ${cls}`}>
          <motion.div initial={{ opacity: 0, x: from, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} transition={{ delay, duration: 0.9, ease }}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut' }}
              className="group flex items-center gap-3 rounded-2xl border border-white/80 bg-white/85 py-2 pl-2 pr-4 shadow-[0_24px_48px_-16px_rgba(20,10,60,0.3)] backdrop-blur-xl"
            >
              <IconTile icon={Icon} size={36} />
              <span className="text-xs font-semibold text-ink">{text}</span>
            </motion.div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}

/* ---------- journey (scroll-linked) ---------- */

function JourneyStep({ icon: Icon, title, text, index, progress, total }) {
  const start = index / total
  const end = (index + 0.6) / total
  const scale = useTransform(progress, [start, end], [0.85, 1])
  const opacity = useTransform(progress, [start, end], [0.45, 1])
  const glow = useTransform(progress, [start, end], [0, 1])
  return (
    <motion.div style={{ opacity }} className="relative flex flex-col items-center text-center">
      <motion.span style={{ scale }} className="group relative grid place-items-center">
        <motion.span style={{ opacity: glow }} className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-hibiscus/35 to-marigold/35 blur-xl" aria-hidden="true" />
        <IconTile icon={Icon} size={60} className="!bg-white ring-4 !ring-mist" />
        <span className="absolute -right-2 -top-2 grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-[#ff3d6e] to-[#ff7a3d] text-[11px] font-bold text-white ring-2 ring-mist">
          {index + 1}
        </span>
      </motion.span>
      <p className="mt-4 font-display text-lg font-bold text-ink">{title}</p>
      <p className="mt-1 max-w-[12rem] text-sm text-ink/60">{text}</p>
    </motion.div>
  )
}

function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.8', 'end 0.6'] })
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 22 })
  return (
    <div ref={ref} className="relative mt-20 sm:mt-24">
      <motion.p {...reveal()} className="text-center font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
        Learn. Ask. Connect. <span className={gradientText}>Grow.</span>
      </motion.p>
      <div className="relative mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        <div className="absolute left-[12.5%] right-[12.5%] top-[30px] hidden h-px bg-ink/10 lg:block" aria-hidden="true" />
        <motion.div
          style={{ scaleX: line }}
          className="absolute left-[12.5%] right-[12.5%] top-[30px] hidden h-px origin-left bg-gradient-to-r from-[#ff3d6e] via-[#ff6a3d] to-[#ffb800] lg:block"
          aria-hidden="true"
        />
        {journey.map((s, i) => (
          <JourneyStep key={s.title} {...s} index={i} total={journey.length} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  )
}

/* ---------- Hero ---------- */

const sparks = [
  { l: '8%', t: '22%', d: 5 },
  { l: '22%', t: '70%', d: 7 },
  { l: '48%', t: '15%', d: 6 },
  { l: '66%', t: '78%', d: 8 },
  { l: '82%', t: '30%', d: 5.5 },
  { l: '92%', t: '62%', d: 7.5 },
]

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const stageY = useTransform(scrollYProgress, [0, 1], [0, 60])

  const mx = useMotionValue(600)
  const my = useMotionValue(300)
  const spot = useMotionTemplate`radial-gradient(520px circle at ${mx}px ${my}px, rgba(255,106,61,0.11), transparent 70%)`

  const [hovered, setHovered] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <ScrollBar />
      <section
        ref={ref}
        id="top"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect()
          mx.set(e.clientX - r.left)
          my.set(e.clientY - r.top)
        }}
        className="relative overflow-hidden bg-chalk pt-20 text-ink"
      >
        {/* ===== Background ===== */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <motion.div
            style={{ y: glowY }}
            className="absolute -top-48 left-1/2 h-[520px] w-[900px] max-w-[160vw] -translate-x-1/2 rounded-full bg-gradient-to-r from-marigold/40 via-hibiscus/25 to-[#8b7bff]/30 blur-[120px]"
          />
          <motion.div
            className="absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-marigold/30 blur-[100px]"
            animate={{ x: [0, 70, 0], y: [0, 40, 0] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute -right-32 top-1/4 h-96 w-96 rounded-full bg-[#8b7bff]/25 blur-[110px]"
            animate={{ x: [0, -70, 0], y: [0, 50, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          />
          <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(20,10,60,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,10,60,0.045)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_72%)]" />
          <motion.div style={{ background: spot }} className="absolute inset-0" />
          <div className="grain absolute inset-0 opacity-50" />
        </div>

        {/* ===== HERO ===== */}
        <div className="relative mx-auto grid max-w-6xl gap-4 px-5 pb-14 pt-8 sm:px-8 sm:pt-14 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:gap-6 lg:pb-24">
          <div className="text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, ease }}
              className="relative inline-flex max-w-full items-center gap-2.5 overflow-hidden rounded-full border border-ink/10 bg-white/85 py-1.5 pl-1.5 pr-4 text-xs font-medium shadow-[0_2px_16px_rgba(20,10,60,0.06)] backdrop-blur sm:text-sm"
            >
              <motion.span
                className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-marigold/40 to-transparent"
                animate={{ x: ['0%', '450%'] }}
                transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 3, ease: 'easeInOut' }}
                aria-hidden="true"
              />
              <span className="relative rounded-full bg-gradient-to-r from-[#ff3d6e] to-[#ff7a3d] px-2.5 py-0.5 text-[11px] font-bold text-white">Free</span>
              <span className="relative truncate">Career-growth community for event professionals</span>
            </motion.div>

            <h1 className="mt-6 font-display text-[2.1rem] font-extrabold leading-[1.07] tracking-[-0.03em] sm:mt-7 sm:text-[3.4rem] lg:text-[3.8rem]">
              <Words text="You’re working hard." delay={0.15} />
              <motion.span
                initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)', backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
                transition={{
                  opacity: { duration: 0.9, delay: 0.6, ease },
                  y: { duration: 0.9, delay: 0.6, ease },
                  filter: { duration: 0.9, delay: 0.6, ease },
                  backgroundPosition: { duration: 9, repeat: Infinity, ease: 'linear', delay: 1.6 },
                }}
                className="mt-2 block bg-[linear-gradient(90deg,#ff3d6e,#ff6a3d,#ffb800,#ff6a3d,#ff3d6e)] bg-[length:200%_auto] bg-clip-text pb-2 pr-2 text-transparent [text-wrap:balance]"
              >
                But is your career actually moving forward?
              </motion.span>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.9, delay: 0.9, ease }}
              className="mx-auto mt-5 max-w-xl text-[15px] leading-[1.7] text-ink/65 sm:text-lg lg:mx-0"
            >
              EleventX is a free community for early and mid-career event professionals who want more clarity, capability,
              confidence, recognition and growth.
            </motion.p>

            <ul className="mt-7 grid grid-cols-3 gap-2.5 sm:gap-3 md:flex md:flex-nowrap md:justify-center lg:justify-start">
              {perks.map(({ icon: Icon, text }, i) => (
                <motion.li
                  key={text}
                  initial={{ opacity: 0, y: 14, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ delay: 1.1 + i * 0.12, type: 'spring', stiffness: 260, damping: 20 }}
                  whileHover={{ y: -3 }}
                  className="group relative flex min-w-0 items-center justify-center gap-1 overflow-hidden rounded-2xl border border-ink/10 bg-white/90 py-1.5 pl-1.5 pr-1.5 text-[10px] font-semibold leading-tight text-ink shadow-[0_8px_22px_-12px_rgba(20,10,60,0.3)] backdrop-blur sm:gap-1.5 sm:text-xs md:justify-start md:gap-2.5 md:rounded-full md:pr-4 md:text-[13px]"
                >
                  <motion.span
                    className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-marigold/35 to-transparent"
                    animate={{ x: ['0%', '480%'] }}
                    transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 3.5 + i * 0.7, ease: 'easeInOut', delay: 2 + i * 0.5 }}
                    aria-hidden="true"
                  />
                  <IconTile icon={Icon} size={30} className="!rounded-full" />
                  <span className="relative min-w-0 text-center font-sans [overflow-wrap:anywhere] md:text-left">{text}</span>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.3, ease }}
              className="mt-9 flex flex-col items-center gap-3 lg:items-start"
            >
              <div onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} className="relative">
                <motion.span
                  className="absolute -inset-2 rounded-full bg-gradient-to-r from-hibiscus/50 to-marigold/50 blur-xl"
                  animate={{ opacity: hovered ? 1 : [0.45, 0.85, 0.45], scale: hovered ? 1.12 : [1, 1.06, 1] }}
                  transition={hovered ? { duration: 0.4 } : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                />
                <Magnetic>
                  <Cta>JOIN EleventX FREE</Cta>
                </Magnetic>
              </div>
              <p className="text-sm text-ink/55">₹0. Come in, learn and see for yourself.</p>
            </motion.div>
          </div>

          <motion.div style={{ y: stageY }} className="relative">
            <TiltStage />
          </motion.div>
        </div>

        {/* ===== Carousel ===== */}
        <div className="relative space-y-3 overflow-hidden border-y border-ink/10 bg-white/60 py-5 backdrop-blur sm:space-y-4 sm:py-6">
          <Carousel items={rowA} speed={46} />
          <Carousel items={rowB} reverse speed={54} />
        </div>

        {/* ===== What you get ===== */}
        <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-28">
          <div className={`${scrollerCls} md:mx-0 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible md:px-0 md:pb-0`}>
            {features.map(({ icon: Icon, label, note }, i) => (
              <motion.div key={label} {...reveal(i * 0.1)} className="min-w-[84%] snap-center sm:min-w-[60%] md:min-w-0">
                <SpotCard className="h-full p-6 sm:p-7">
                  <IconTile icon={Icon} size={52} className="relative" />
                  <p className="relative mt-6 font-display text-xl font-bold tracking-tight">{label}</p>
                  <p className="relative mt-2 text-[15px] leading-relaxed text-ink/60">{note}</p>
                  <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-[#ff3d6e] to-[#ffb800] transition-all duration-700 group-hover:w-full" aria-hidden="true" />
                </SpotCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ===== About ===== */}
        <div className="relative bg-mist/60">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-ink/15 to-transparent" aria-hidden="true" />

          <div className="relative mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-28">
            <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
              <div>
                <motion.h2
                  {...reveal()}
                  className="font-display text-[1.9rem] font-extrabold leading-[1.12] tracking-[-0.025em] [text-wrap:balance] sm:text-5xl"
                >
                  The career growth community for <span className={gradientText}>event professionals</span>
                </motion.h2>

                <div className="relative mt-8 pl-5">
                  <motion.span
                    className="absolute left-0 top-0 h-full w-[3px] origin-top rounded-full bg-gradient-to-b from-[#ff3d6e] to-[#ffb800]"
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3, ease }}
                    aria-hidden="true"
                  />
                  <ScrollWords text="You work hard. You handle pressure. You deliver events." className="text-lg font-semibold sm:text-xl" />
                  <ScrollWords text="But is your career growing at the same speed?" className="mt-1 text-lg text-ink/70" />
                </div>
              </div>

              <div className="space-y-5 text-[15px] leading-[1.75] text-ink/70 sm:text-lg lg:pt-10">
                <motion.p {...reveal(0.1)}>
                  If you are an early or mid-career event professional who wants to become more skilled, visible, confident and valuable,
                  EleventX is built for you.
                </motion.p>
                <motion.p {...reveal(0.2)}>
                  Learn from experienced professionals, attend live masterclasses, ask real career questions and connect with people who
                  understand the event industry.
                </motion.p>
              </div>
            </div>

            {/* Pillars: swipe carousel on mobile, grid on desktop */}
            <div className={`${scrollerCls} mt-12 md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:mt-16 lg:grid-cols-5`}>
              {pillars.map(({ icon: Icon, title, text }, i) => (
                <motion.div key={title} {...reveal(i * 0.08)} className="min-w-[78%] snap-center sm:min-w-[46%] md:min-w-0">
                  <SpotCard className="h-full p-6">
                    <IconTile icon={Icon} size={46} className="relative" />
                    <p className="relative mt-7 font-display text-xl font-bold tracking-tight">{title}</p>
                    <p className="relative mt-2 text-sm leading-relaxed text-ink/60">{text}</p>
                  </SpotCard>
                </motion.div>
              ))}
            </div>

            <Journey />

            {/* CTA band: light card with a moving gradient border */}
            <motion.div
              {...reveal()}
              className="relative mt-16 overflow-hidden rounded-[1.75rem] p-[1.5px] shadow-[0_40px_80px_-34px_rgba(255,61,110,0.4)] sm:mt-24 sm:rounded-[2rem]"
            >
              <motion.div
                className="absolute -inset-[100%] bg-[conic-gradient(from_0deg,transparent_0_55%,#ff3d6e,#ffb800,#8b7bff,transparent_95%)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[calc(1.75rem-1.5px)] bg-gradient-to-br from-white via-[#fff7f2] to-[#f4f0ff] p-6 sm:rounded-[calc(2rem-1.5px)] sm:p-12">
                <motion.div
                  className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-hibiscus/20 blur-[90px]"
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                />
                <motion.div
                  className="pointer-events-none absolute -bottom-28 left-10 h-72 w-72 rounded-full bg-marigold/25 blur-[90px]"
                  animate={{ x: [0, 60, 0] }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:linear-gradient(to_right,rgba(20,10,60,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,10,60,0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
                  aria-hidden="true"
                />
                {sparks.map((s, i) => (
                  <motion.span
                    key={i}
                    className="pointer-events-none absolute h-1.5 w-1.5 rounded-full bg-gradient-to-br from-[#ff3d6e] to-[#ffb800]"
                    style={{ left: s.l, top: s.t }}
                    animate={{ y: [0, -22, 0], opacity: [0.2, 0.9, 0.2] }}
                    transition={{ duration: s.d, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
                    aria-hidden="true"
                  />
                ))}

                <div className="relative grid items-center gap-8 text-center lg:grid-cols-[1fr_auto] lg:gap-14 lg:text-left">
                  <div>
                    <p className="font-display text-[1.65rem] font-extrabold leading-tight tracking-tight [text-wrap:balance] sm:text-4xl">
                      Join the free EleventX <span className={gradientText}>WhatsApp community</span>
                    </p>
                    <p className="mt-3 text-[15px] text-ink/65 sm:text-lg">No fees. No complicated application. Just enter, learn and grow.</p>
                    <p className="mt-5 inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/80 px-4 py-2 text-left text-xs font-medium text-ink/80 shadow-sm backdrop-blur sm:text-sm">
                      <span className="relative flex h-2 w-2 shrink-0">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-hibiscus opacity-75" />
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-hibiscus" />
                      </span>
                      Limited access. Join now and start with the next masterclass.
                    </p>
                  </div>
                  <div className="flex justify-center lg:justify-end">
                    <Magnetic strength={0.25}>
                      <Cta>JOIN EleventX FREE</Cta>
                    </Magnetic>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </MotionConfig>
  )
}