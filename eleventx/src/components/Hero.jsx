import { useEffect, useId, useRef } from 'react'
import {
  motion,
  MotionConfig,
  animate,
  useInView,
  useScroll,
  useSpring,
  useReducedMotion,
  useMotionValue,
  useMotionTemplate,
  useTransform,
} from 'framer-motion'
import {
  Play,
  Mic2,
  MessagesSquare,
  Users,
  ArrowRight,
  ArrowUpRight,
  Compass,
  TrendingUp,
  ShieldCheck,
  Eye,
  Award,
  CheckCheck,
  Briefcase,
  MessageCircle,
  Gift,
  Lock,
  Video,
  Sparkles,
  Check,
  ChevronDown,
  Zap,
} from 'lucide-react'
import { Cta, H2 } from './ui'

const ease = [0.22, 1, 0.36, 1]

/* =========================================
   CONTENT
========================================= */

const features = [
  { icon: Mic2, tone: 'coral', label: 'Live masterclasses', note: 'Learn directly from experienced event professionals.', number: '01' },
  { icon: MessagesSquare, tone: 'violet', label: 'Live Q&A sessions', note: 'Ask the career questions that actually matter.', number: '02' },
  { icon: Users, tone: 'teal', label: 'Like-minded professionals', note: 'Connect with people who understand your industry.', number: '03' },
]

const pillars = [
  { icon: Compass, tone: 'sky', title: 'Clarity', text: 'Know where your event career is heading and what to do next.' },
  { icon: TrendingUp, tone: 'coral', title: 'Capability', text: 'Build the skills that take you from delivering events to leading them.' },
  { icon: ShieldCheck, tone: 'violet', title: 'Confidence', text: 'Walk into every room, client call and pitch with certainty.' },
  { icon: Eye, tone: 'pink', title: 'Recognition', text: 'Become visible to the people who shape opportunities.' },
  { icon: Award, tone: 'amber', title: 'Growth', text: 'Grow at the same speed as the work you deliver.' },
]

const journey = [
  { icon: Mic2, tone: 'coral', title: 'Learn', text: 'Attend live masterclasses' },
  { icon: MessagesSquare, tone: 'violet', title: 'Ask', text: 'Get real career answers' },
  { icon: Users, tone: 'teal', title: 'Connect', text: 'Meet like-minded people' },
  { icon: TrendingUp, tone: 'amber', title: 'Grow', text: 'Move your career forward' },
]

const stats = [
  { to: 0, from: 100, prefix: '₹', label: 'Registration fee', icon: Gift, tone: 'coral' },
  { to: 3, label: 'Ways to learn & connect', icon: Users, tone: 'teal' },
  { to: 5, label: 'Career growth pillars', icon: Award, tone: 'amber' },
  { to: 4, label: 'Steps to your next level', icon: TrendingUp, tone: 'violet' },
]

const rowA = [
  { icon: Mic2, tone: 'coral', text: 'Live masterclasses' },
  { icon: MessagesSquare, tone: 'violet', text: 'Career Q&A' },
  { icon: Briefcase, tone: 'sky', text: 'Event professionals' },
  { icon: MessageCircle, tone: 'teal', text: 'WhatsApp community' },
]

const rowB = [
  { icon: TrendingUp, tone: 'amber', text: 'Skill building' },
  { icon: Eye, tone: 'pink', text: 'Visibility' },
  { icon: ShieldCheck, tone: 'violet', text: 'Confidence' },
  { icon: Gift, tone: 'coral', text: '100% free' },
]

const tones = {
  coral: { a: '#FF986B', b: '#FF3D6E', shadow: '#FF3D6E35', soft: '#FFF0F3', glow: '255,61,110' },
  violet: { a: '#B4A6FF', b: '#6A54F5', shadow: '#6A54F535', soft: '#F1EEFF', glow: '106,84,245' },
  teal: { a: '#65E8CE', b: '#12B5A0', shadow: '#12B5A035', soft: '#E9FAF6', glow: '18,181,160' },
  amber: { a: '#FFE18A', b: '#FF9F1A', shadow: '#FF9F1A35', soft: '#FFF7E4', glow: '255,159,26' },
  sky: { a: '#91D6FF', b: '#2F7DF6', shadow: '#2F7DF635', soft: '#EDF5FF', glow: '47,125,246' },
  pink: { a: '#FFA6CF', b: '#EC4899', shadow: '#EC489935', soft: '#FFF0F8', glow: '236,72,153' },
}

const gradientText =
  'bg-gradient-to-r from-[#6334F5] via-[#D51B91] to-[#C75B00] bg-clip-text text-transparent'

const container = 'relative mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12'

/* =========================================
   SMALL HELPERS
========================================= */

function Reveal({ children, delay = 0, className = '' }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: reduced ? 0 : 0.65, delay: reduced ? 0 : delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

function IconTile({ icon: Icon, tone = 'coral', size = 48, className = '' }) {
  const color = tones[tone] || tones.coral
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[30%] text-white transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:rotate-[-4deg] ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${color.a}, ${color.b})`,
        boxShadow: `0 8px 20px ${color.shadow}, inset 0 1px 2px rgba(255,255,255,.7), inset 0 -3px 5px rgba(0,0,0,.08)`,
      }}
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/30 to-transparent" />
      <Icon size={Math.round(size * 0.48)} strokeWidth={2} className="relative" />
    </span>
  )
}

function SectionLabel({ children, dark = false }) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] sm:text-xs ${
        dark ? 'border-white/15 bg-white/10 text-white' : 'border-[#6A54F5]/15 bg-[#6A54F5]/5 text-[#6A54F5]'
      }`}
    >
      <Sparkles size={13} className="shrink-0" />
      {children}
    </span>
  )
}

function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#6A54F5] via-[#FF3D6E] to-[#FFB800]"
    />
  )
}

/* Count-up number that starts when it scrolls into view */
function CountUp({ to, from = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!inView || !ref.current) return
    if (reduced) {
      ref.current.textContent = `${prefix}${to}${suffix}`
      return
    }
    const controls = animate(from, to, {
      duration: 1.6,
      ease,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefix}${Math.round(v)}${suffix}`
      },
    })
    return () => controls.stop()
  }, [inView, to, from, prefix, suffix, reduced])

  return <span ref={ref}>{`${prefix}${from}${suffix}`}</span>
}

/* Card with a soft glow that follows the mouse */
function SpotlightCard({ children, glow = '106,84,245', className = '', dark = false }) {
  const mx = useMotionValue(-300)
  const my = useMotionValue(-300)
  const background = useMotionTemplate`radial-gradient(260px circle at ${mx}px ${my}px, rgba(${glow}, ${dark ? 0.28 : 0.14}), transparent 70%)`

  return (
    <article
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
      className={`group relative overflow-hidden ${className}`}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0" style={{ background }} />
      <div className="relative z-10 h-full">{children}</div>
    </article>
  )
}

/* =========================================
   HERO BACKGROUND
========================================= */

function HeroBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden bg-[#F8F5FF]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_35%,#D8C4FF_0%,transparent_48%),linear-gradient(125deg,#FFFFFF_0%,#F5F0FF_55%,#FCE8F4_100%)]" />
      <div className="absolute -right-[15%] bottom-[-40%] h-[85%] w-[80%] rotate-[-25deg] rounded-[50%] bg-gradient-to-r from-[#FFB800]/40 via-[#E93679]/40 to-[#6A54F5]/70 blur-[45px]" />
      <div className="absolute -right-[20%] bottom-[-45%] h-[90%] w-[85%] rotate-[-25deg] rounded-[50%] border-[35px] border-white/40" />
      <div className="absolute -right-[12%] bottom-[-32%] h-[80%] w-[75%] rotate-[-25deg] rounded-[50%] border border-white/80" />
      <div className="absolute right-8 top-12 h-24 w-24 opacity-60" style={{ backgroundImage: 'radial-gradient(white 2px, transparent 2px)', backgroundSize: '14px 14px' }} />
    </div>
  )
}

/* =========================================
   PHONE MOCKUP
========================================= */

function Bubble({ children, delay = 0, outgoing = false, className = '' }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : delay, ease }}
      className={`max-w-[94%] rounded-2xl px-3 py-2.5 text-[11px] leading-relaxed shadow-sm sm:text-xs ${
        outgoing ? 'ml-auto rounded-tr-sm bg-[#D9F8C8]' : 'rounded-tl-sm bg-white'
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[310px]">
      <div aria-hidden="true" className="absolute -inset-5 rounded-[60px] bg-gradient-to-br from-[#6A54F5]/15 via-[#FF3D6E]/15 to-[#FFB800]/20 blur-2xl" />
      <div className="relative rounded-[38px] bg-gradient-to-br from-[#B9A4FF] via-[#32108D] to-[#9D65FF] p-[7px] shadow-[0_30px_65px_-12px_rgba(77,28,190,.55)] ring-2 ring-white/90 sm:rounded-[44px] sm:p-[9px]">
        <div className="relative overflow-hidden rounded-[31px] bg-[#EEE7FA] sm:rounded-[35px]">
          <div className="relative flex h-10 items-center justify-between bg-[#140A3C] px-5 text-[10px] font-semibold text-white">
            <span>9:41</span>
            <span className="absolute left-1/2 top-2 h-[19px] w-[78px] -translate-x-1/2 rounded-full bg-black" />
            <div className="flex items-center gap-1">
              <span>5G</span>
              <span className="h-2.5 w-4 rounded-sm border border-white/80 bg-white/70" />
            </div>
          </div>

          <div className="flex items-center gap-2.5 bg-[#140A3C] px-3 pb-4 pt-2 text-white">
            <span className="relative h-10 w-10 shrink-0">
              <img src="/favicon.svg" alt="" className="h-full w-full" />
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#25D366] ring-2 ring-[#140A3C]" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-bold sm:text-sm">EleventX Community</p>
              <p className="mt-0.5 text-[9px] text-white/60 sm:text-[10px]">Event professionals · Free to join</p>
            </div>
            <Video size={17} className="shrink-0 text-white/80" />
          </div>

          <div
            className="space-y-3 px-3 py-4 text-[#140A3C]"
            style={{ backgroundImage: 'radial-gradient(rgba(20,10,60,.055) 1px, transparent 1px)', backgroundSize: '14px 14px' }}
          >
            <div className="mx-auto flex w-fit max-w-full items-center justify-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-center text-[9px] font-medium text-[#140A3C]/60">
              <Lock size={10} className="shrink-0" />
              A community for event professionals
            </div>

            <Bubble delay={0.2}>Welcome to EleventX! 👋</Bubble>

            <Bubble delay={0.4}>
              <div className="mb-2 flex items-center justify-between gap-2 rounded-lg bg-[#FFF0F3] p-2">
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#D62A60]">
                  <Mic2 size={13} className="shrink-0" />
                  Live masterclass
                </span>
                <span className="flex items-center gap-1 text-[9px] font-bold text-[#D62A60]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#FF3D6E]" />
                  Live
                </span>
              </div>
              Starting soon. Join and learn with us.
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#140A3C]/5">
                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-[#6A54F5] via-[#FF3D6E] to-[#FFB800]" />
              </div>
              <div className="mt-2 flex justify-end">
                <CheckCheck size={14} className="text-sky-500" />
              </div>
            </Bubble>

            <Bubble delay={0.6}>Have a career question? Ask it in the Q&A.</Bubble>

            <Bubble outgoing delay={0.8}>
              <span className="flex items-end gap-2">
                I'm in! 🙌
                <CheckCheck size={13} className="text-sky-500" />
              </span>
            </Bubble>

            <Bubble delay={1}>
              <div className="flex items-center gap-2">
                <IconTile icon={TrendingUp} tone="teal" size={30} />
                <div>
                  <p className="font-bold">Learn. Connect. Grow.</p>
                  <p className="text-[10px] text-[#140A3C]/55">Your next step starts here.</p>
                </div>
              </div>
            </Bubble>
          </div>

          <div aria-hidden="true" className="flex items-center gap-2 bg-[#F8F7F5] px-3 py-3">
            <div className="flex-1 rounded-full bg-white px-4 py-2.5 text-[11px] text-[#140A3C]/40">Message</div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#140A3C] text-white">
              <ArrowRight size={17} />
            </span>
          </div>
          <div className="flex justify-center bg-[#F8F7F5] pb-2">
            <span className="h-1 w-24 rounded-full bg-[#140A3C]/70" />
          </div>
        </div>
      </div>
    </div>
  )
}

function FloatingCard({ icon, tone, title, subtitle, className, delay = 0 }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : delay, ease }}
      className={`absolute z-20 hidden xl:block ${className}`}
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, -7, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay }}
        className="group flex items-center gap-3 rounded-2xl border border-white bg-white/85 p-3 pr-5 shadow-[0_18px_45px_-10px_rgba(91,42,180,.25)] backdrop-blur-xl"
      >
        <IconTile icon={icon} tone={tone} size={42} />
        <div>
          <p className="text-xs font-extrabold text-[#140A3C]">{title}</p>
          <p className="mt-1 text-[10px] text-[#140A3C]/55">{subtitle}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

function PhoneStage() {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [5, -5]), { stiffness: 100, damping: 22 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 100, damping: 22 })

  function handleMove(event) {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left) / rect.width - 0.5)
    y.set((event.clientY - rect.top) / rect.height - 0.5)
  }
  function resetTilt() {
    x.set(0)
    y.set(0)
  }

  return (
    <div
      onPointerMove={handleMove}
      onPointerLeave={resetTilt}
      className="relative mx-auto flex w-full max-w-[530px] items-center justify-center px-2 py-2 sm:px-10 sm:py-14"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute aspect-square w-[85%] rounded-full border border-[#6A54F5]/15" />
        <div className="absolute aspect-square w-[100%] rounded-full border border-dashed border-[#FF3D6E]/15" />
        <div className="absolute aspect-square w-[70%] rounded-full bg-gradient-to-br from-[#B4A6FF]/40 via-[#FF3D6E]/15 to-[#FFB800]/25 blur-[65px]" />
      </div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 25, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduced ? 0 : 0.8, ease }}
        className="relative z-10 w-full"
      >
        <motion.div style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, transformPerspective: 1000 }}>
          <PhoneMockup />
        </motion.div>
      </motion.div>

      <FloatingCard icon={Mic2} tone="coral" title="Live masterclasses" subtitle="Learn from professionals" className="-left-5 top-[18%]" delay={0.5} />
      <FloatingCard icon={MessagesSquare} tone="violet" title="Career Q&A" subtitle="Get real answers" className="-right-5 top-[44%]" delay={0.7} />
      <FloatingCard icon={Users} tone="teal" title="Real connections" subtitle="Grow together" className="-left-4 bottom-[14%]" delay={0.9} />

      <div className="absolute bottom-0 right-0 z-20 hidden items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2.5 text-xs font-bold shadow-lg sm:flex">
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#12B5A0]" />
        100% Free Community
      </div>
    </div>
  )
}

/* =========================================
   MARQUEE
========================================= */

function Marquee({ items, reverse = false }) {
  const reduced = useReducedMotion()
  return (
    <div
      className="relative flex overflow-hidden"
      style={{ maskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)', WebkitMaskImage: 'linear-gradient(to right, transparent, black 5%, black 95%, transparent)' }}
    >
      <div
        className="flex w-max shrink-0"
        style={{ animation: reduced ? 'none' : `eleventx-marquee 36s linear infinite ${reverse ? 'reverse' : 'normal'}` }}
        onMouseEnter={(e) => { e.currentTarget.style.animationPlayState = 'paused' }}
        onMouseLeave={(e) => { e.currentTarget.style.animationPlayState = 'running' }}
      >
        {[0, 1].map((group) => (
          <div key={group} aria-hidden={group === 1 ? true : undefined} className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4">
            {[...items, ...items].map(({ icon, tone, text }, index) => (
              <div
                key={`${text}-${index}`}
                aria-hidden={index >= items.length ? true : undefined}
                className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-[#140A3C]/[0.08] bg-white py-2 pl-2 pr-5 shadow-[0_5px_20px_-12px_rgba(20,10,60,.2)] sm:gap-3 sm:pr-6"
              >
                <IconTile icon={icon} tone={tone} size={36} />
                <span className="text-xs font-bold text-[#140A3C]/80 sm:text-sm">{text}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* =========================================
   FEATURES
========================================= */

function FeatureCard({ feature, index }) {
  const { icon, tone, label, note, number } = feature
  const color = tones[tone]
  return (
    <Reveal delay={index * 0.08} className="h-full">
      <SpotlightCard
        glow={color.glow}
        className="flex h-full min-h-[240px] flex-col rounded-[26px] border border-[#140A3C]/[0.08] bg-white p-6 shadow-[0_10px_35px_-20px_rgba(20,10,60,.2)] transition-all duration-300 motion-safe:hover:-translate-y-1.5 hover:border-[#6A54F5]/25 hover:shadow-[0_22px_50px_-20px_rgba(20,10,60,.28)] sm:p-8"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between">
            <IconTile icon={icon} tone={tone} size={58} />
            <span className="text-sm font-bold text-[#140A3C]/35">/ {number}</span>
          </div>
          <h3 className="mt-7 font-display text-xl font-extrabold tracking-tight sm:text-2xl">{label}</h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-[#140A3C]/65 sm:text-base">{note}</p>
          <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#6A54F5]">
            Included for free
            <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </div>
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 z-10 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
          style={{ background: `linear-gradient(90deg, ${color.a}, ${color.b})` }}
        />
      </SpotlightCard>
    </Reveal>
  )
}

function FeaturesSection() {
  return (
    <section id="eleventx-benefits" className="scroll-mt-24 bg-white py-16 sm:py-24 lg:py-28">
      <div className={container}>
        <Reveal className="mx-auto max-w-[760px] text-center">
          <SectionLabel>Inside the community</SectionLabel>
          <H2 className="mt-5">
            Everything you need to
            <span className={`mt-1 block ${gradientText}`}>move your career forward.</span>
          </H2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#140A3C]/65 sm:text-lg">
            Learn from experience, ask better questions and build meaningful connections in the event industry.
          </p>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-4 sm:mt-14 sm:gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.label} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* =========================================
   STATS STRIP
========================================= */

function StatCard({ stat, index }) {
  const { to, from, prefix, label, icon, tone } = stat
  const color = tones[tone]
  const reduced = useReducedMotion()
  const gid = useId().replace(/:/g, '')

  return (
    <Reveal delay={index * 0.09} className="h-full">
      <motion.div
        whileHover={reduced ? undefined : { y: -6 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="h-full"
      >
        <SpotlightCard
          glow={color.glow}
          className="flex h-full flex-col items-center rounded-[22px] border border-white bg-white/90 px-3 pb-5 pt-5 text-center shadow-[0_14px_40px_-22px_rgba(20,10,60,.35)] sm:rounded-[26px] sm:px-5 sm:pb-7 sm:pt-7"
        >
          {/* soft glow blob */}
          <div aria-hidden="true" className="absolute -right-10 -top-10 h-28 w-28 rounded-full blur-2xl" style={{ background: color.soft }} />

          {/* live dot */}
          <span aria-hidden="true" className="absolute right-3 top-3 flex h-2 w-2 sm:right-4 sm:top-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60" style={{ background: color.b }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: color.b }} />
          </span>

          {/* ring + number */}
          <div className="relative grid h-[104px] w-[104px] place-items-center sm:h-[128px] sm:w-[128px]">
            <svg aria-hidden="true" viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
              <defs>
                <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor={color.a} />
                  <stop offset="100%" stopColor={color.b} />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="44" fill="none" stroke={color.b} strokeOpacity="0.12" strokeWidth="5" />
              <motion.circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke={`url(#${gid})`}
                strokeWidth="5"
                strokeLinecap="round"
                initial={reduced ? false : { pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: reduced ? 0 : 1.6, delay: index * 0.09, ease }}
              />
            </svg>

            {/* spinning dashed orbit with a travelling dot */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-[-7px]"
              animate={reduced ? undefined : { rotate: 360 }}
              transition={{ duration: 8 + index * 2, repeat: Infinity, ease: 'linear' }}
            >
              <span className="absolute inset-0 rounded-full border border-dashed" style={{ borderColor: `${color.b}40` }} />
              <span
                className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
                style={{ background: color.b, boxShadow: `0 0 10px ${color.b}` }}
              />
            </motion.span>

            {/* inner disc */}
            <span
              aria-hidden="true"
              className="absolute inset-[11px] rounded-full sm:inset-[13px]"
              style={{ background: `radial-gradient(circle at 30% 25%, #fff, ${color.soft})` }}
            />

            <motion.span
              animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: index * 0.4 }}
              className="relative font-display text-[34px] font-black leading-none tracking-tight sm:text-5xl"
              style={{
                backgroundImage: `linear-gradient(135deg, ${color.a}, ${color.b} 70%)`,
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                WebkitTextFillColor: 'transparent',
                display: 'inline-block',
              }}
            >
              <CountUp to={to} from={from} prefix={prefix} />
            </motion.span>
          </div>

          {/* label with icon */}
          <div className="relative mt-4 flex min-w-0 flex-1 flex-col items-center gap-2.5">
            <IconTile icon={icon} tone={tone} size={30} />
            <p className="max-w-[150px] text-xs font-bold leading-snug text-[#140A3C]/75 sm:max-w-[190px] sm:text-sm">{label}</p>
          </div>

          {/* shimmer sweep */}
          {!reduced && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-20 w-1/3 bg-gradient-to-r from-transparent via-white/70 to-transparent"
              initial={{ x: '-150%', skewX: -18 }}
              animate={{ x: ['-150%', '400%', '400%'] }}
              transition={{ duration: 6, times: [0, 0.35, 1], repeat: Infinity, ease: 'easeInOut', delay: 1.2 + index * 0.8 }}
            />
          )}

          {/* bottom accent that fills in */}
          <motion.span
            aria-hidden="true"
            className="absolute bottom-0 left-0 z-10 h-[3px] w-full origin-left"
            style={{ background: `linear-gradient(90deg, ${color.a}, ${color.b})` }}
            initial={reduced ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: reduced ? 0 : 1.2, delay: 0.3 + index * 0.09, ease }}
          />
        </SpotlightCard>
      </motion.div>
    </Reveal>
  )
}

function StatsStrip() {
  return (
    <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-4 lg:gap-5">
      {stats.map((stat, index) => (
        <StatCard key={stat.label} stat={stat} index={index} />
      ))}
    </div>
  )
}

/* =========================================
   PILLARS (BENTO)
========================================= */

function Pillars() {
  const reduced = useReducedMotion()

  return (
    <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
      {pillars.map(({ icon, tone, title, text }, index) => {
        const color = tones[tone]
        const dark = index === 0
        const span = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'
        const last = index === 4 ? 'sm:col-span-2' : ''

        return (
          <Reveal key={title} delay={index * 0.07} className={`h-full ${span} ${last}`}>
            <SpotlightCard
              dark={dark}
              glow={color.glow}
              className={`h-full min-h-[210px] rounded-[26px] border p-6 transition-all duration-300 motion-safe:hover:-translate-y-1.5 sm:p-7 ${
                dark
                  ? 'border-[#140A3C] bg-[#140A3C] text-white shadow-[0_30px_60px_-30px_rgba(20,10,60,.7)]'
                  : 'border-[#140A3C]/[0.07] bg-white hover:shadow-[0_22px_50px_-24px_rgba(20,10,60,.28)]'
              }`}
            >
              {/* soft color blob */}
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-40 w-40 rounded-full blur-2xl"
                style={{ background: dark ? '#6A54F550' : color.soft }}
              />

              {/* big ghost number */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute -bottom-6 right-4 select-none font-display text-[110px] font-black leading-none transition-transform duration-500 group-hover:-translate-y-2 ${
                  dark ? 'text-white/[0.05]' : 'text-[#140A3C]/[0.04]'
                }`}
              >
                0{index + 1}
              </span>

              {/* orbiting dot on featured card */}
              {dark && !reduced && (
                <motion.span
                  aria-hidden="true"
                  className="absolute right-8 top-8 h-16 w-16"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                >
                  <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#FFB800] shadow-[0_0_12px_#FFB800]" />
                  <span className="absolute inset-0 rounded-full border border-dashed border-white/15" />
                </motion.span>
              )}

              <div className="relative flex h-full flex-col">
                <IconTile icon={icon} tone={tone} size={52} />
                <h3 className="mt-6 font-display text-xl font-extrabold sm:text-2xl">{title}</h3>
                <p className={`mt-2 max-w-md text-sm leading-relaxed sm:text-base ${dark ? 'text-white/75' : 'text-[#140A3C]/65'}`}>
                  {text}
                </p>
              </div>

              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 z-10 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ background: `linear-gradient(90deg, ${color.a}, ${color.b})` }}
              />
            </SpotlightCard>
          </Reveal>
        )
      })}
    </div>
  )
}

/* =========================================
   JOURNEY
========================================= */

function Journey() {
  const reduced = useReducedMotion()
  return (
    <div className="relative mt-16 sm:mt-24">
      <Reveal className="text-center">
        <SectionLabel>Your growth journey</SectionLabel>
        <H2 className="mt-4">
          Learn. Ask. Connect. <span className={gradientText}>Grow.</span>
        </H2>
        <p className="mt-3 text-sm text-[#140A3C]/65 sm:text-base">Four simple steps toward your next career milestone.</p>
      </Reveal>

      <div className="relative mt-10 sm:mt-14">
        <div
          aria-hidden="true"
          className="absolute bottom-8 left-5 top-8 w-[3px] overflow-hidden rounded-full bg-[#6A54F5]/15 lg:bottom-auto lg:left-[12.5%] lg:right-[12.5%] lg:top-5 lg:h-[3px] lg:w-auto"
        >
          <div className="h-full w-full origin-top bg-gradient-to-b from-[#FF3D6E] via-[#6A54F5] to-[#FFB800] motion-safe:animate-[exJourneyVertical_8s_linear_infinite] lg:origin-left lg:bg-gradient-to-r lg:motion-safe:animate-[exJourneyHorizontal_8s_linear_infinite]" />
        </div>

        <style>{`
          @keyframes exJourneyVertical { 0% {transform:scaleY(0)} 85%,100% {transform:scaleY(1)} }
          @keyframes exJourneyHorizontal { 0% {transform:scaleX(0)} 85%,100% {transform:scaleX(1)} }
          @keyframes exJourneyGlow { 0%,25%,100% {opacity:0} 8%,18% {opacity:1} }
        `}</style>

        <ol className="relative grid gap-4 lg:grid-cols-4 lg:gap-5">
          {journey.map(({ icon, tone, title, text }, index) => {
            const color = tones[tone]
            return (
              <li key={title} className="relative grid min-w-0 grid-cols-[42px_minmax(0,1fr)] items-center gap-3 lg:grid-cols-1 lg:justify-items-center lg:gap-5">
                <div
                  className="relative z-10 grid h-[42px] w-[42px] place-items-center rounded-full border-2 border-white bg-white text-xs font-black shadow-md"
                  style={{ color: color.b }}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-full border-2 opacity-0 motion-safe:animate-[exJourneyGlow_8s_linear_infinite]"
                    style={{ borderColor: color.b, animationDelay: `${index * 2}s` }}
                  />
                  0{index + 1}
                </div>

                <Reveal delay={index * 0.1} className="h-full w-full min-w-0">
                  <motion.article
                    whileHover={reduced ? undefined : { y: -6 }}
                    className="group relative flex h-full min-w-0 items-center gap-3 overflow-hidden rounded-[22px] border border-white bg-white/90 p-4 shadow-[0_12px_35px_-22px_rgba(20,10,60,.4)] sm:p-6 lg:min-h-[220px] lg:flex-col lg:justify-center lg:gap-4 lg:text-center"
                  >
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-[22px] border-2 opacity-0 motion-safe:animate-[exJourneyGlow_8s_linear_infinite]"
                      style={{ borderColor: color.b, boxShadow: `inset 0 0 28px ${color.shadow}`, animationDelay: `${index * 2}s` }}
                    />
                    <div aria-hidden="true" className="absolute -right-8 -top-8 h-24 w-24 rounded-full blur-2xl" style={{ background: color.soft }} />
                    <div className="relative shrink-0">
                      <IconTile icon={icon} tone={tone} size={50} />
                    </div>
                    <div className="relative min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: color.b }}>
                        Step 0{index + 1}
                      </span>
                      <h3 className="mt-1 font-display text-xl font-extrabold sm:text-2xl">{title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#140A3C]/65 sm:text-sm">{text}</p>
                    </div>
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px]" style={{ background: `linear-gradient(90deg,${color.a},${color.b})` }} />
                  </motion.article>
                </Reveal>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

/* =========================================
   FINAL CTA
========================================= */

const sparks = [
  { l: '8%', t: '22%', s: 5, d: 0 },
  { l: '22%', t: '78%', s: 4, d: 1.2 },
  { l: '46%', t: '14%', s: 3, d: 2.1 },
  { l: '63%', t: '70%', s: 6, d: 0.6 },
  { l: '78%', t: '26%', s: 4, d: 1.8 },
  { l: '92%', t: '62%', s: 5, d: 2.7 },
]

function FinalCTA() {
  const reduced = useReducedMotion()

  return (
    <Reveal className="mt-16 sm:mt-24">
      {/* animated gradient border */}
      <div className="relative overflow-hidden rounded-[30px] p-[2px] sm:rounded-[38px]">
        <motion.span
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2"
          style={{ background: 'conic-gradient(from 0deg, #6A54F5, #FF3D6E, #FFB800, #12B5A0, #6A54F5)' }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        />

        <div className="relative overflow-hidden rounded-[28px] bg-[#140A3C] px-5 py-10 text-white shadow-[0_30px_70px_-30px_rgba(20,10,60,.6)] sm:rounded-[36px] sm:p-12 lg:p-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute -right-20 -top-40 h-[350px] w-[350px] rounded-full bg-[#6A54F5]/45 blur-[100px]"
              animate={reduced ? undefined : { x: [0, -40, 0], y: [0, 30, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -bottom-40 left-0 h-[350px] w-[350px] rounded-full bg-[#FF3D6E]/30 blur-[100px]"
              animate={reduced ? undefined : { x: [0, 50, 0], y: [0, -30, 0] }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute -bottom-20 right-10 h-[250px] w-[250px] rounded-full bg-[#FFB800]/20 blur-[90px]"
              animate={reduced ? undefined : { scale: [1, 1.2, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage: 'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
                backgroundSize: '48px 48px',
              }}
            />
            {!reduced &&
              sparks.map((p, i) => (
                <motion.span
                  key={i}
                  className="absolute rounded-full bg-white"
                  style={{ left: p.l, top: p.t, width: p.s, height: p.s }}
                  animate={{ opacity: [0, 0.9, 0], y: [0, -24, -48], scale: [0.6, 1, 0.6] }}
                  transition={{ duration: 4.5, repeat: Infinity, delay: p.d, ease: 'easeInOut' }}
                />
              ))}
          </div>

          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-14">
            <div className="text-center lg:text-left">
              <SectionLabel dark>Your next chapter starts here</SectionLabel>

              <H2 className="mt-6 max-w-3xl">
                Join the free EleventX
                <span className="mt-1 block bg-gradient-to-r from-[#FFB800] via-[#FF9B8A] to-[#FFA6CF] bg-clip-text text-transparent">
                  WhatsApp community.
                </span>
              </H2>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-lg">
                No fees. No complicated application. Just enter, learn and grow.
              </p>

              <ul className="mt-6 flex flex-wrap justify-center gap-2.5 lg:justify-start">
                {['100% Free', 'No application', 'Real connections'].map((item) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/90 backdrop-blur-sm sm:text-sm"
                  >
                    <Check size={15} className="text-[#65E8CE]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex min-w-0 flex-col items-center gap-4">
              <div className="relative max-w-full">
                {/* pulsing halo */}
                <motion.div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-full bg-gradient-to-r from-[#FF3D6E]/50 to-[#FFB800]/50 blur-xl"
                  animate={reduced ? undefined : { opacity: [0.5, 1, 0.5], scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                />
                <motion.div
                  className="relative"
                  whileHover={reduced ? undefined : { scale: 1.05 }}
                  whileTap={reduced ? undefined : { scale: 0.97 }}
                >
                  <Cta>JOIN EleventX FREE</Cta>
                </motion.div>
              </div>

              <p className="flex items-center gap-2 text-center text-xs text-white/75">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FFB800] opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FFB800]" />
                </span>
                Limited access. Join the next masterclass.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

/* =========================================
   ABOUT SECTION
========================================= */

function AboutSection() {
  return (
    <section className="relative overflow-hidden border-t border-[#140A3C]/5 bg-[#F7F5FC] py-16 sm:py-24 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#B4A6FF]/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 bottom-40 h-[380px] w-[380px] rounded-full bg-[#FF3D6E]/10 blur-[120px]" />

      <div className={container}>
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <Reveal>
            <SectionLabel>Built for your growth</SectionLabel>

            <H2 className="mt-5">
              The career growth community for
              <span className={`mt-1 block ${gradientText}`}>event professionals.</span>
            </H2>

            <div className="relative mt-7 border-l-[3px] border-[#FF3D6E] pl-4 sm:pl-6">
              <p className="text-base font-bold leading-relaxed sm:text-xl">
                You work hard. You handle pressure. You deliver events.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#140A3C]/65 sm:text-lg">
                But is your career growing at the same speed?
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SpotlightCard
              glow="106,84,245"
              className="rounded-[26px] border border-white bg-white/80 p-6 shadow-[0_15px_40px_-25px_rgba(20,10,60,.25)] backdrop-blur-sm sm:p-8"
            >
              <div className="mb-5 flex items-center gap-3">
                <IconTile icon={Zap} tone="violet" size={44} />
                <span className="font-display text-lg font-extrabold">Made for professionals like you.</span>
              </div>

              <div className="space-y-4 text-sm leading-[1.8] text-[#140A3C]/70 sm:text-base">
                <p>
                  If you are an early or mid-career event professional who wants to become more skilled, visible,
                  confident and valuable, EleventX is built for you.
                </p>
                <p>
                  Learn from experienced professionals, attend live masterclasses, ask real career questions and
                  connect with people who understand the event industry.
                </p>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>

        <StatsStrip />
        <Pillars />
        <Journey />
        <FinalCTA />
      </div>
    </section>
  )
}

/* =========================================
   MAIN HERO
========================================= */

export default function Hero() {
  const heroRef = useRef(null)
  const reduced = useReducedMotion()

  const underline = (
    <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-3 right-0 h-3 w-3/4">
      <motion.path
        d="M2 12 Q150 -5 298 8"
        fill="none"
        stroke="#FF9F1A"
        strokeWidth="4"
        strokeLinecap="round"
        initial={reduced ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: reduced ? 0 : 0.9, delay: 0.9, ease }}
      />
    </svg>
  )

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full overflow-hidden bg-white font-sans text-[#140A3C]">
        <style>{`
          @keyframes eleventx-marquee {
            from { transform: translate3d(0, 0, 0); }
            to { transform: translate3d(-50%, 0, 0); }
          }
        `}</style>

        <ScrollProgress />

        {/* ================= HERO ================= */}
        <section ref={heroRef} id="top" className="relative isolate overflow-hidden pb-6 pt-24 sm:pb-14 sm:pt-28 lg:pb-12 lg:pt-28">
          <HeroBackground />

          <div className={`${container} grid min-w-0 items-center gap-3 sm:gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-8`}>
            {/* LEFT */}
            <div className="relative z-10 flex min-w-0 flex-col items-center text-center lg:items-start lg:text-left">
              {/* badge */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.5, ease }}
                className="order-0 relative isolate inline-flex w-fit max-w-full overflow-hidden rounded-full p-px text-left shadow-[0_4px_18px_-8px_rgba(99,52,245,.35)]"
              >
                <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 aspect-square h-auto w-[120%] -translate-x-1/2 -translate-y-1/2">
                  <motion.span
                    className="absolute inset-0 rounded-full"
                    style={{ background: 'conic-gradient(from 0deg, #e7dfff, #6A54F5, #FF3D6E, #FFB800, #e7dfff)' }}
                    animate={{ rotate: reduced ? 0 : 360 }}
                    transition={{ duration: reduced ? 0 : 7, repeat: reduced ? 0 : Infinity, ease: 'linear' }}
                  />
                </span>
                <span className="relative flex min-w-0 items-center gap-2 overflow-hidden rounded-full bg-white/95 py-1.5 pl-1.5 pr-3 backdrop-blur-md sm:gap-3 sm:pr-4">
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-violet-200/50 to-transparent"
                    initial={{ x: '-120%', skewX: -20 }}
                    animate={reduced ? { opacity: 0 } : { x: ['-120%', '420%', '420%'] }}
                    transition={{ duration: 5, times: [0, 0.4, 1], repeat: reduced ? 0 : Infinity, ease: 'linear' }}
                  />
                  <span className="relative inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#140A3C] px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-[#FFB800] sm:px-3">
                    <motion.span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#FFB800]"
                      animate={reduced ? undefined : { opacity: [0.65, 1, 0.65], boxShadow: ['0 0 0px #FFB800', '0 0 8px #FFB800', '0 0 0px #FFB800'] }}
                      transition={{ duration: 2.5, repeat: reduced ? 0 : Infinity, ease: 'easeInOut' }}
                    />
                    Free
                  </span>
                  <span className="relative min-w-0 text-[10px] font-semibold leading-snug text-[#140A3C]/80 sm:text-xs">
                    Career-growth community for event professionals
                  </span>
                </span>
              </motion.div>

              {/* headline */}
              <motion.h1
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.8, delay: reduced ? 0 : 0.1, ease }}
                className="order-1 mx-auto mt-4 max-w-[680px] font-display text-[clamp(1.35rem,6.8vw,1.95rem)] font-extrabold leading-[1.13] tracking-[-0.045em] sm:mt-8 sm:text-[clamp(1.75rem,5.5vw,3.5rem)] lg:mx-0 lg:text-[clamp(2rem,4vw,3.75rem)]"
              >
                <span className="block whitespace-nowrap sm:hidden">You're working hard. Is</span>
                <span className="hidden sm:block">You're working hard.</span>

                <span className={`mt-1 block pb-1 ${gradientText}`}>
                  <span className="block whitespace-nowrap sm:hidden">
                    your career{' '}
                    <span className="relative inline-block">
                      moving forward?
                      {underline}
                    </span>
                  </span>
                  <span className="hidden sm:block">
                    <span className="block">Is your career</span>
                    <span className="relative mx-auto block w-fit lg:mx-0">
                      moving forward?
                      {underline}
                    </span>
                  </span>
                </span>
              </motion.h1>

              {/* description */}
              <motion.p
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.2, ease }}
                className="order-2 mx-auto mt-5 max-w-[590px] text-[clamp(0.875rem,3.8vw,1.05rem)] font-semibold leading-[1.55] text-[#140A3C]/80 sm:mt-6 sm:text-lg lg:mx-0"
              >
                EleventX is a free community for early and mid-career event professionals who want more clarity,
                capability, confidence, recognition and growth.
              </motion.p>

              {/* chips */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.3, ease }}
                className="order-4 mt-3 grid w-full grid-cols-3 divide-x divide-[#140A3C]/10 overflow-hidden rounded-2xl border border-[#140A3C]/10 bg-white/90 shadow-sm sm:mt-7 sm:flex sm:flex-wrap sm:justify-center sm:gap-3 sm:divide-x-0 sm:overflow-visible sm:rounded-none sm:border-0 sm:bg-transparent sm:shadow-none lg:justify-start"
              >
                {[
                  { icon: Mic2, tone: 'coral', text: 'Live masterclasses' },
                  { icon: MessagesSquare, tone: 'violet', text: 'Live Q&A' },
                  { icon: Users, tone: 'teal', text: 'Like-minded professionals' },
                ].map(({ icon, tone, text }) => (
                  <span
                    key={text}
                    className="group flex min-w-0 flex-col items-center justify-center gap-1.5 px-1 py-2.5 text-center transition-transform duration-300 sm:flex-row sm:gap-2 sm:rounded-full sm:border sm:border-white sm:bg-white/90 sm:py-1.5 sm:pl-1.5 sm:pr-4 sm:shadow-sm sm:hover:-translate-y-0.5"
                  >
                    <IconTile icon={icon} tone={tone} size={32} />
                    <span className="text-[10px] font-bold leading-tight sm:text-xs">{text}</span>
                  </span>
                ))}
              </motion.div>

              {/* CTA */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduced ? 0 : 0.7, delay: reduced ? 0 : 0.4, ease }}
                className="order-3 mt-4 flex w-full min-w-0 flex-col items-center gap-2 sm:order-5 sm:mt-8 sm:gap-4 lg:items-start"
              >
                <div className="flex w-full flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-3 lg:justify-start">
                  <div className="relative w-full max-w-full sm:w-auto">
                    <motion.span
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-r from-[#FF3D6E]/25 to-[#FFB800]/30 blur-xl"
                      animate={reduced ? undefined : { opacity: [0.6, 1, 0.6] }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    />
                    <div className="relative [&>a]:!flex [&>a]:!w-full [&>a]:!justify-center [&>button]:!flex [&>button]:!w-full [&>button]:!justify-center">
                      <Cta>JOIN EleventX FREE</Cta>
                    </div>
                  </div>

                  <a
                    href="#eleventx-benefits"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#6A54F5]/50 bg-white/70 px-5 py-3 text-sm font-bold text-[#140A3C] transition hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6A54F5] sm:min-h-[48px] sm:w-auto"
                  >
                    <Play size={16} fill="currentColor" /> Explore the Community
                  </a>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[10px] font-medium text-[#140A3C]/65 sm:text-sm lg:justify-start">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={15} className="text-[#12B5A0]" />
                    ₹0 Registration
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check size={15} className="text-[#12B5A0]" />
                    Free to join
                  </span>
                </div>
              </motion.div>
            </div>

            {/* RIGHT */}
            <div className="relative min-w-0">
              <PhoneStage />
            </div>
          </div>

          {/* scroll button */}
          <div className="relative mt-4 flex justify-center sm:mt-12">
            <a
              href="#eleventx-benefits"
              aria-label="Explore community benefits"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#140A3C]/10 bg-white/80 text-[#140A3C]/60 shadow-sm transition-colors hover:border-[#6A54F5]/30 hover:text-[#6A54F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A54F5]"
            >
              <motion.span animate={reduced ? undefined : { y: [0, 4, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
                <ChevronDown size={20} />
              </motion.span>
            </a>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}
        <div className="relative space-y-3 overflow-hidden border-y border-[#140A3C]/[0.07] bg-[#FAF9FD] py-5 sm:space-y-4 sm:py-7">
          <Marquee items={rowA} />
          <Marquee items={rowB} reverse />
        </div>

        <FeaturesSection />
        <AboutSection />
      </div>
    </MotionConfig>
  )
}