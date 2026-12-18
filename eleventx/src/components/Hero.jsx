
import { useRef } from 'react'
import {
  motion,
  MotionConfig,
  useScroll,
  useSpring,
  useReducedMotion,
  useMotionValue,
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
  {
    icon: Mic2,
    tone: 'coral',
    label: 'Live masterclasses',
    note: 'Learn directly from experienced event professionals.',
    number: '01',
  },
  {
    icon: MessagesSquare,
    tone: 'violet',
    label: 'Live Q&A sessions',
    note: 'Ask the career questions that actually matter.',
    number: '02',
  },
  {
    icon: Users,
    tone: 'teal',
    label: 'Like-minded professionals',
    note: 'Connect with people who understand your industry.',
    number: '03',
  },
]

const pillars = [
  {
    icon: Compass,
    tone: 'sky',
    title: 'Clarity',
    text: 'Know where your event career is heading and what to do next.',
  },
  {
    icon: TrendingUp,
    tone: 'coral',
    title: 'Capability',
    text: 'Build the skills that take you from delivering events to leading them.',
  },
  {
    icon: ShieldCheck,
    tone: 'violet',
    title: 'Confidence',
    text: 'Walk into every room, client call and pitch with certainty.',
  },
  {
    icon: Eye,
    tone: 'pink',
    title: 'Recognition',
    text: 'Become visible to the people who shape opportunities.',
  },
  {
    icon: Award,
    tone: 'amber',
    title: 'Growth',
    text: 'Grow at the same speed as the work you deliver.',
  },
]

const journey = [
  {
    icon: Mic2,
    tone: 'coral',
    title: 'Learn',
    text: 'Attend live masterclasses',
  },
  {
    icon: MessagesSquare,
    tone: 'violet',
    title: 'Ask',
    text: 'Get real career answers',
  },
  {
    icon: Users,
    tone: 'teal',
    title: 'Connect',
    text: 'Meet like-minded people',
  },
  {
    icon: TrendingUp,
    tone: 'amber',
    title: 'Grow',
    text: 'Move your career forward',
  },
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
  coral: {
    a: '#FF986B',
    b: '#FF3D6E',
    shadow: '#FF3D6E35',
    soft: '#FFF0F3',
  },
  violet: {
    a: '#B4A6FF',
    b: '#6A54F5',
    shadow: '#6A54F535',
    soft: '#F1EEFF',
  },
  teal: {
    a: '#65E8CE',
    b: '#12B5A0',
    shadow: '#12B5A035',
    soft: '#E9FAF6',
  },
  amber: {
    a: '#FFE18A',
    b: '#FF9F1A',
    shadow: '#FF9F1A35',
    soft: '#FFF7E4',
  },
  sky: {
    a: '#91D6FF',
    b: '#2F7DF6',
    shadow: '#2F7DF635',
    soft: '#EDF5FF',
  },
  pink: {
    a: '#FFA6CF',
    b: '#EC4899',
    shadow: '#EC489935',
    soft: '#FFF0F8',
  },
}

const gradientText =
  'bg-gradient-to-r from-[#6334F5] via-[#D51B91] to-[#C75B00] bg-clip-text text-transparent'

const container =
  'relative mx-auto w-full max-w-[1280px] px-4 sm:px-8 lg:px-12'

/* =========================================
   REVEAL ANIMATION
========================================= */

function Reveal({
  children,
  delay = 0,
  className = '',
}) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: reduced ? 0 : 0.65,
        delay: reduced ? 0 : delay,
        ease,
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/* =========================================
   PREMIUM ICON
========================================= */

function IconTile({
  icon: Icon,
  tone = 'coral',
  size = 48,
  className = '',
}) {
  const color = tones[tone] || tones.coral

  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[30%] text-white transition-transform duration-300 motion-safe:group-hover:-translate-y-1 ${className}`}
      style={{
        width: size,
        height: size,
        background: `linear-gradient(145deg, ${color.a}, ${color.b})`,
        boxShadow: `
          0 8px 20px ${color.shadow},
          inset 0 1px 2px rgba(255,255,255,.7),
          inset 0 -3px 5px rgba(0,0,0,.08)
        `,
      }}
    >
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/30 to-transparent" />

      <Icon
        size={Math.round(size * 0.48)}
        strokeWidth={2}
        className="relative"
      />
    </span>
  )
}

/* =========================================
   SECTION LABEL
========================================= */

function SectionLabel({ children, dark = false }) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.15em] sm:text-xs ${
        dark
          ? 'border-white/15 bg-white/10 text-white'
          : 'border-[#6A54F5]/15 bg-[#6A54F5]/5 text-[#6A54F5]'
      }`}
    >
      <Sparkles size={13} className="shrink-0" />
      {children}
    </span>
  )
}

/* =========================================
   SCROLL PROGRESS
========================================= */

function ScrollProgress() {
  const { scrollYProgress } = useScroll()

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.3,
  })

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-[#6A54F5] via-[#FF3D6E] to-[#FFB800]"
    />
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
      <div className="absolute right-8 top-12 h-24 w-24 opacity-60" style={{backgroundImage:'radial-gradient(white 2px, transparent 2px)',backgroundSize:'14px 14px'}} />
    </div>
  )
}

/* =========================================
   CHAT BUBBLE
========================================= */

function Bubble({
  children,
  delay = 0,
  outgoing = false,
  className = '',
}) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.45,
        delay: reduced ? 0 : delay,
        ease,
      }}
      className={`max-w-[94%] rounded-2xl px-3 py-2.5 text-[11px] leading-relaxed shadow-sm sm:text-xs ${
        outgoing
          ? 'ml-auto rounded-tr-sm bg-[#D9F8C8]'
          : 'rounded-tl-sm bg-white'
      } ${className}`}
    >
      {children}
    </motion.div>
  )
}

/* =========================================
   WHATSAPP PHONE MOCKUP
========================================= */

function PhoneMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[310px]">
      <div
        aria-hidden="true"
        className="absolute -inset-5 rounded-[60px] bg-gradient-to-br from-[#6A54F5]/15 via-[#FF3D6E]/15 to-[#FFB800]/20 blur-2xl"
      />

      <div className="relative rounded-[38px] bg-gradient-to-br from-[#B9A4FF] via-[#32108D] to-[#9D65FF] p-[7px] shadow-[0_30px_65px_-12px_rgba(77,28,190,.55)] ring-2 ring-white/90 sm:rounded-[44px] sm:p-[9px]">
        <div className="relative overflow-hidden rounded-[31px] bg-[#EEE7FA] sm:rounded-[35px]">

          {/* Phone status bar */}

          <div className="relative flex h-10 items-center justify-between bg-[#140A3C] px-5 text-[10px] font-semibold text-white">
            <span>9:41</span>

            <span className="absolute left-1/2 top-2 h-[19px] w-[78px] -translate-x-1/2 rounded-full bg-black" />

            <div className="flex items-center gap-1">
              <span>5G</span>
              <span className="h-2.5 w-4 rounded-sm border border-white/80 bg-white/70" />
            </div>
          </div>

          {/* Community header */}

          <div className="flex items-center gap-2.5 bg-[#140A3C] px-3 pb-4 pt-2 text-white">
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#FFB800] to-[#FF3D6E] text-sm font-black">
              11X
              <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-[#25D366] ring-2 ring-[#140A3C]" />
            </span>

            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-bold sm:text-sm">
                EleventX Community
              </p>

              <p className="mt-0.5 text-[9px] text-white/60 sm:text-[10px]">
                Event professionals · Free to join
              </p>
            </div>

            <Video size={17} className="shrink-0 text-white/80" />
          </div>

          {/* Chat area */}

          <div
            className="space-y-3 px-3 py-4 text-[#140A3C]"
            style={{
              backgroundImage:
                'radial-gradient(rgba(20,10,60,.055) 1px, transparent 1px)',
              backgroundSize: '14px 14px',
            }}
          >
            <div className="mx-auto flex w-fit max-w-full items-center justify-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-center text-[9px] font-medium text-[#140A3C]/60">
              <Lock size={10} className="shrink-0" />
              A community for event professionals
            </div>

            <Bubble delay={0.2}>
              Welcome to EleventX! 👋
            </Bubble>

            <Bubble delay={0.4}>
              <div className="mb-2 flex items-center justify-between gap-2 rounded-lg bg-[#FFF0F3] p-2">
                <span className="flex items-center gap-1.5 text-[10px] font-bold text-[#D62A60]">
                  <Mic2 size={13} className="shrink-0" />
                  Live masterclass
                </span>

                <span className="flex items-center gap-1 text-[9px] font-bold text-[#D62A60]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF3D6E]" />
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

            <Bubble delay={0.6}>
              Have a career question? Ask it in the Q&A.
            </Bubble>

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
                  <p className="text-[10px] text-[#140A3C]/55">
                    Your next step starts here.
                  </p>
                </div>
              </div>
            </Bubble>
          </div>

          {/* Decorative message input */}

          <div
            aria-hidden="true"
            className="flex items-center gap-2 bg-[#F8F7F5] px-3 py-3"
          >
            <div className="flex-1 rounded-full bg-white px-4 py-2.5 text-[11px] text-[#140A3C]/40">
              Message
            </div>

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

/* =========================================
   FLOATING GLASS CARD
========================================= */

function FloatingCard({
  icon,
  tone,
  title,
  subtitle,
  className,
  delay = 0,
}) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.7,
        delay: reduced ? 0 : delay,
        ease,
      }}
      className={`absolute z-20 hidden xl:block ${className}`}
    >
      <motion.div
        animate={reduced ? undefined : { y: [0, -7, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
        className="group flex items-center gap-3 rounded-2xl border border-white bg-white/85 p-3 pr-5 shadow-[0_18px_45px_-10px_rgba(91,42,180,.25)] backdrop-blur-xl"
      >
        <IconTile icon={icon} tone={tone} size={42} />

        <div>
          <p className="text-xs font-extrabold text-[#140A3C]">
            {title}
          </p>
          <p className="mt-1 text-[10px] text-[#140A3C]/55">
            {subtitle}
          </p>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* =========================================
   PREMIUM PHONE STAGE
========================================= */

function PhoneStage() {
  const reduced = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useSpring(
    useTransform(y, [-0.5, 0.5], [5, -5]),
    { stiffness: 100, damping: 22 }
  )

  const rotateY = useSpring(
    useTransform(x, [-0.5, 0.5], [-6, 6]),
    { stiffness: 100, damping: 22 }
  )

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
      className="relative mx-auto flex w-full max-w-[530px] items-center justify-center px-2 py-10 sm:px-10 sm:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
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
        <motion.div
          style={{
            rotateX: reduced ? 0 : rotateX,
            rotateY: reduced ? 0 : rotateY,
            transformPerspective: 1000,
          }}
        >
          <PhoneMockup />
        </motion.div>
      </motion.div>

      <FloatingCard
        icon={Mic2}
        tone="coral"
        title="Live masterclasses"
        subtitle="Learn from professionals"
        className="-left-5 top-[18%]"
        delay={0.5}
      />

      <FloatingCard
        icon={MessagesSquare}
        tone="violet"
        title="Career Q&A"
        subtitle="Get real answers"
        className="-right-5 top-[44%]"
        delay={0.7}
      />

      <FloatingCard
        icon={Users}
        tone="teal"
        title="Real connections"
        subtitle="Grow together"
        className="-left-4 bottom-[14%]"
        delay={0.9}
      />

      <div className="absolute bottom-0 right-0 z-20 hidden items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2.5 text-xs font-bold shadow-lg sm:flex">
        <span className="h-2 w-2 rounded-full bg-[#12B5A0]" />
        100% Free Community
      </div>
    </div>
  )
}

/* =========================================
   SMOOTH INFINITE MARQUEE
========================================= */

function Marquee({ items, reverse = false }) {
  const reduced = useReducedMotion()

  const repeated = [...items, ...items]

  return (
    <div
      className="group/marquee relative flex overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to right, transparent, black 5%, black 95%, transparent)',
      }}
    >
      <div
        className="flex w-max shrink-0"
        style={{
          animation: reduced
            ? 'none'
            : `eleventx-marquee 36s linear infinite ${reverse ? 'reverse' : 'normal'}`,
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.animationPlayState = 'paused'
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.animationPlayState = 'running'
        }}
      >
        {[0, 1].map((group) => (
          <div
            key={group}
            aria-hidden={group === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
          >
            {repeated.map(({ icon, tone, text }, index) => (
              <div
                key={`${text}-${index}`}
                aria-hidden={index >= items.length ? true : undefined}
                className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-[#140A3C]/[0.08] bg-white py-2 pl-2 pr-5 shadow-[0_5px_20px_-12px_rgba(20,10,60,.2)] sm:gap-3 sm:pr-6"
              >
                <IconTile icon={icon} tone={tone} size={36} />

                <span className="text-xs font-bold text-[#140A3C]/80 sm:text-sm">
                  {text}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* =========================================
   FEATURE CARD
========================================= */

function FeatureCard({ feature, index }) {
  const { icon, tone, label, note, number } = feature
  const color = tones[tone]

  return (
    <Reveal delay={index * 0.08} className="h-full">
      <article className="group relative flex h-full min-h-[230px] flex-col overflow-hidden rounded-[26px] border border-[#140A3C]/[0.08] bg-white p-6 shadow-[0_10px_35px_-20px_rgba(20,10,60,.2)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:border-[#6A54F5]/25 hover:shadow-[0_22px_50px_-20px_rgba(20,10,60,.22)] sm:p-8">

        <div
          aria-hidden="true"
          className="absolute -right-14 -top-14 h-40 w-40 rounded-full opacity-70 blur-2xl"
          style={{ background: color.soft }}
        />

        <div className="relative flex items-center justify-between">
          <IconTile icon={icon} tone={tone} size={58} />

          <span className="text-sm font-bold text-[#140A3C]/35">
            / {number}
          </span>
        </div>

        <h3 className="relative mt-7 font-display text-xl font-extrabold tracking-tight sm:text-2xl">
          {label}
        </h3>

        <p className="relative mt-3 flex-1 text-sm leading-relaxed text-[#140A3C]/65 sm:text-base">
          {note}
        </p>

        <div className="relative mt-6 flex items-center gap-2 text-xs font-bold text-[#6A54F5]">
          Included for free
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>

        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
          style={{
            background: `linear-gradient(90deg, ${color.a}, ${color.b})`,
          }}
        />
      </article>
    </Reveal>
  )
}

/* =========================================
   FEATURES SECTION
========================================= */

function FeaturesSection() {
  return (
    <section
      id="eleventx-benefits"
      className="scroll-mt-24 bg-white py-16 sm:py-24 lg:py-28"
    >
      <div className={container}>
        <Reveal className="mx-auto max-w-[760px] text-center">
          <SectionLabel>Inside the community</SectionLabel>

          <H2 className="mt-5">
            Everything you need to
            <span className={`mt-1 block ${gradientText}`}>
              move your career forward.
            </span>
          </H2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#140A3C]/65 sm:text-lg">
            Learn from experience, ask better questions and
            build meaningful connections in the event industry.
          </p>
        </Reveal>

        <div className="mt-10 grid min-w-0 gap-4 sm:mt-14 sm:gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.label}
              feature={feature}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

/* =========================================
   CAREER PILLARS - BENTO GRID
========================================= */

function Pillars() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
      {pillars.map(({ icon, tone, title, text }, index) => {
        const color = tones[tone]

        return (
          <Reveal
            key={title}
            delay={index * 0.07}
            className={`h-full ${
              index < 2
                ? 'lg:col-span-3'
                : 'lg:col-span-2'
            } ${
              index === 4
                ? 'sm:col-span-2 lg:col-span-2'
                : ''
            }`}
          >
            <article
              className={`group relative h-full min-h-[190px] overflow-hidden rounded-[24px] border p-6 transition-all duration-300 motion-safe:hover:-translate-y-1 sm:p-7 ${
                index === 0
                  ? 'border-[#140A3C] bg-[#140A3C] text-white'
                  : 'border-[#140A3C]/[0.07] bg-white'
              }`}
            >
              <div
                aria-hidden="true"
                className="absolute -right-12 -top-12 h-36 w-36 rounded-full blur-2xl"
                style={{
                  background:
                    index === 0 ? '#6A54F540' : color.soft,
                }}
              />

              <div className="relative flex items-center justify-between">
                <IconTile icon={icon} tone={tone} size={50} />

                <span
                  className={`text-xs font-bold ${
                    index === 0
                      ? 'text-white/40'
                      : 'text-[#140A3C]/35'
                  }`}
                >
                  0{index + 1}
                </span>
              </div>

              <h3 className="relative mt-5 font-display text-xl font-extrabold sm:text-2xl">
                {title}
              </h3>

              <p
                className={`relative mt-2 max-w-md text-sm leading-relaxed sm:text-base ${
                  index === 0
                    ? 'text-white/75'
                    : 'text-[#140A3C]/65'
                }`}
              >
                {text}
              </p>
            </article>
          </Reveal>
        )
      })}
    </div>
  )
}

/* =========================================
   JOURNEY SECTION
========================================= */

function Journey() {
  return (
    <div className="relative mt-20 sm:mt-28">
      <Reveal className="text-center">
        <SectionLabel>Your growth journey</SectionLabel>

        <H2 className="mt-5">
          Learn. Ask. Connect.
          <span className={`ml-2 ${gradientText}`}>
            Grow.
          </span>
        </H2>

        <p className="mt-3 text-sm text-[#140A3C]/60 sm:text-base">
          Four simple steps toward your next career milestone.
        </p>
      </Reveal>

      <div className="relative mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {journey.map(({ icon, tone, title, text }, index) => (
          <Reveal
            key={title}
            delay={index * 0.08}
            className="h-full"
          >
            <article className="group relative flex h-full flex-col items-center rounded-[24px] border border-[#140A3C]/[0.07] bg-white px-3 py-6 text-center shadow-sm transition-shadow duration-300 hover:shadow-lg sm:p-8">

              <span className="absolute left-3 top-3 text-[10px] font-bold text-[#140A3C]/35 sm:left-5 sm:top-5 sm:text-xs">
                STEP 0{index + 1}
              </span>

              <div className="mt-4">
                <IconTile icon={icon} tone={tone} size={54} />
              </div>

              <h3 className="mt-5 font-display text-lg font-extrabold sm:text-2xl">
                {title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#140A3C]/60 sm:text-sm">
                {text}
              </p>

              {index < journey.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute -right-[23px] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-[#140A3C]/10 bg-white text-[#6A54F5] shadow-sm lg:flex"
                >
                  <ArrowRight size={14} />
                </span>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </div>
  )
}

/* =========================================
   PREMIUM CTA SECTION
========================================= */

function FinalCTA() {
  return (
    <Reveal className="mt-16 sm:mt-24">
      <div className="relative overflow-hidden rounded-[28px] bg-[#140A3C] px-5 py-10 text-white shadow-[0_30px_70px_-30px_rgba(20,10,60,.5)] sm:rounded-[36px] sm:p-12 lg:p-16">

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-20 -top-40 h-[350px] w-[350px] rounded-full bg-[#6A54F5]/40 blur-[100px]" />

          <div className="absolute -bottom-40 left-0 h-[350px] w-[350px] rounded-full bg-[#FF3D6E]/30 blur-[100px]" />

          <div className="absolute -bottom-20 right-10 h-[250px] w-[250px] rounded-full bg-[#FFB800]/20 blur-[90px]" />

          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                'linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-[#FFB800] to-transparent" />
        </div>

        <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-12">
          <div className="text-center lg:text-left">
            <SectionLabel dark>
              Your next chapter starts here
            </SectionLabel>

            <H2 className="mt-6 max-w-3xl">
              Join the free EleventX
              <span className="mt-1 block bg-gradient-to-r from-[#FFB800] via-[#FF9B8A] to-[#FFA6CF] bg-clip-text text-transparent">
                WhatsApp community.
              </span>
            </H2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-lg">
              No fees. No complicated application.
              Just enter, learn and grow.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
              {['100% Free', 'No application', 'Real connections'].map(
                (item) => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 sm:text-sm"
                  >
                    <Check size={15} className="text-[#65E8CE]" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="flex min-w-0 flex-col items-center gap-4">
            <div className="relative max-w-full">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full bg-[#FF3D6E]/30 blur-xl"
              />

              <div className="relative">
                <Cta>JOIN EleventX FREE</Cta>
              </div>
            </div>

            <p className="flex items-center gap-2 text-center text-xs text-white/75">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#FFB800]" />
              Limited access. Join the next masterclass.
            </p>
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
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-[#B4A6FF]/15 blur-[120px]"
      />

      <div className={container}>
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_.9fr] lg:gap-20">
          <Reveal>
            <SectionLabel>Built for your growth</SectionLabel>

            <H2 className="mt-5">
              The career growth community for
              <span className={`mt-1 block ${gradientText}`}>
                event professionals.
              </span>
            </H2>

            <div className="relative mt-7 border-l-[3px] border-[#FF3D6E] pl-4 sm:pl-6">
              <p className="text-base font-bold leading-relaxed sm:text-xl">
                You work hard. You handle pressure.
                You deliver events.
              </p>

              <p className="mt-2 text-sm leading-relaxed text-[#140A3C]/65 sm:text-lg">
                But is your career growing at the same speed?
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[26px] border border-white bg-white/75 p-6 shadow-[0_15px_40px_-25px_rgba(20,10,60,.2)] backdrop-blur-sm sm:p-8">
              <div className="mb-5 flex items-center gap-3">
                <IconTile icon={Zap} tone="violet" size={44} />

                <span className="font-display text-lg font-extrabold">
                  Made for professionals like you.
                </span>
              </div>

              <div className="space-y-4 text-sm leading-[1.8] text-[#140A3C]/70 sm:text-base">
                <p>
                  If you are an early or mid-career event
                  professional who wants to become more skilled,
                  visible, confident and valuable, EleventX is
                  built for you.
                </p>

                <p>
                  Learn from experienced professionals, attend
                  live masterclasses, ask real career questions
                  and connect with people who understand the
                  event industry.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <Pillars />
        <Journey />
        <FinalCTA />
      </div>
    </section>
  )
}

/* =========================================
   MAIN HERO COMPONENT
========================================= */

export default function Hero() {
  const heroRef = useRef(null)
  const reduced = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full overflow-hidden bg-white font-sans text-[#140A3C]">

        {/* Scoped animation styles */}

        <style>{`
          @keyframes eleventx-marquee {
            from {
              transform: translate3d(0, 0, 0);
            }
            to {
              transform: translate3d(-50%, 0, 0);
            }
          }

          @media (prefers-reduced-motion: reduce) {
            [style*="eleventx-marquee"] {
              animation: none !important;
            }
          }
        `}</style>

        <ScrollProgress />

        {/* ================= HERO ================= */}

        <section
          ref={heroRef}
          id="top"
          className="relative isolate overflow-hidden pb-10 pt-10 sm:pb-14 sm:pt-16 lg:pb-12 lg:pt-16"
        >
          <HeroBackground />

          <div
            className={`${container} grid min-w-0 items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)] lg:gap-8`}
          >
            {/* LEFT CONTENT */}

            <div className="relative z-10 min-w-0 text-center lg:text-left">

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.5,
                  ease,
                }}
                className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#140A3C]/10 bg-white/85 py-1.5 pl-1.5 pr-3 text-left shadow-sm backdrop-blur-md sm:gap-3 sm:pr-4"
              >
                <span className="shrink-0 rounded-full bg-[#140A3C] px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-[#FFB800]">
                  Free
                </span>

                <span className="text-[10px] font-semibold leading-snug text-[#140A3C]/80 sm:text-xs">
                  Career-growth community for event professionals
                </span>
              </motion.div>

              {/* Main headline */}

              <motion.h1
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.8,
                  delay: reduced ? 0 : 0.1,
                  ease,
                }}
                className="mx-auto mt-6 max-w-[680px] font-display text-[clamp(1.75rem,5.5vw,3.5rem)] font-extrabold leading-[1.13] tracking-[-0.045em] sm:mt-8 lg:mx-0 lg:text-[clamp(2rem,4vw,3.75rem)]"
              >
                <span className="block">
                  You're working hard.
                </span>

                <span
                  className={`mt-2 block pb-1 ${gradientText}`}
                >
                  <span className="block">Is your career</span>
                  <span className="relative block w-fit mx-auto lg:mx-0">moving forward?
                    <svg aria-hidden="true" viewBox="0 0 300 14" preserveAspectRatio="none" className="absolute -bottom-3 right-0 h-3 w-3/4"><path d="M2 12 Q150 -5 298 8" fill="none" stroke="#FF9F1A" strokeWidth="4" strokeLinecap="round" /></svg>
                  </span>
                </span>
              </motion.h1>

              {/* Description */}

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : 0.2,
                  ease,
                }}
                className="mx-auto mt-8 max-w-[590px] text-[14px] leading-[1.8] text-[#140A3C]/70 sm:mt-6 sm:text-lg lg:mx-0"
              >
                EleventX is a free community for early and
                mid-career event professionals who want more
                clarity, capability, confidence, recognition
                and growth.
              </motion.p>

              {/* Premium benefit chips */}

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : 0.3,
                  ease,
                }}
                className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-3 lg:justify-start"
              >
                {[
                  {
                    icon: Mic2,
                    tone: 'coral',
                    text: 'Live masterclasses',
                  },
                  {
                    icon: MessagesSquare,
                    tone: 'violet',
                    text: 'Live Q&A',
                  },
                  {
                    icon: Users,
                    tone: 'teal',
                    text: 'Like-minded professionals',
                  },
                ].map(({ icon, tone, text }) => (
                  <span
                    key={text}
                    className="group flex max-w-full items-center gap-2 rounded-full border border-white bg-white/90 py-1.5 pl-1.5 pr-3 shadow-[0_8px_20px_-12px_rgba(20,10,60,.25)] backdrop-blur-md sm:pr-4"
                  >
                    <IconTile icon={icon} tone={tone} size={32} />

                    <span className="text-[11px] font-bold leading-snug sm:text-xs">
                      {text}
                    </span>
                  </span>
                ))}
              </motion.div>

              {/* CTA */}

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : 0.4,
                  ease,
                }}
                className="mt-8 flex min-w-0 flex-col items-center gap-4 sm:mt-10 lg:items-start"
              >
                <div className="flex w-full flex-wrap items-center justify-center gap-3 lg:justify-start">
                <div className="relative max-w-full">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-2 rounded-full bg-gradient-to-r from-[#FF3D6E]/25 to-[#FFB800]/30 blur-xl"
                  />

                  <div className="relative">
                    <Cta>JOIN EleventX FREE</Cta>
                  </div>
                </div>

                <a href="#eleventx-benefits" className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#6A54F5]/50 bg-white/70 px-5 py-3 text-sm font-bold text-[#140A3C] transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#6A54F5]">
                  <Play size={16} fill="currentColor" /> Explore the Community
                </a>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-medium text-[#140A3C]/65 sm:text-sm lg:justify-start">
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

            {/* RIGHT VISUAL */}

            <div className="relative min-w-0">
              <PhoneStage />
            </div>
          </div>

          {/* Scroll button */}

          <div className="relative mt-8 flex justify-center sm:mt-12">
            <a
              href="#eleventx-benefits"
              aria-label="Explore community benefits"
              className="group flex h-11 w-11 items-center justify-center rounded-full border border-[#140A3C]/10 bg-white/80 text-[#140A3C]/60 shadow-sm transition-colors hover:border-[#6A54F5]/30 hover:text-[#6A54F5] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6A54F5]"
            >
              <ChevronDown
                size={20}
                className="transition-transform duration-300 group-hover:translate-y-0.5"
              />
            </a>
          </div>
        </section>

        {/* ================= MARQUEE ================= */}

        <div className="relative space-y-3 overflow-hidden border-y border-[#140A3C]/[0.07] bg-[#FAF9FD] py-5 sm:space-y-4 sm:py-7">
          <Marquee items={rowA} />
          <Marquee items={rowB} reverse />
        </div>

        {/* ================= FEATURES ================= */}

        <FeaturesSection />

        {/* ================= ABOUT & CTA ================= */}

        <AboutSection />
      </div>
    </MotionConfig>
  )
}
