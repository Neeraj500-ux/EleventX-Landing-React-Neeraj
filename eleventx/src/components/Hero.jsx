import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import {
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
  MessageCircle,
  Lock,
  Video,
  Sparkles,
  Check,
  ChevronDown,
  Zap,
  Briefcase,
  Gift,
} from 'lucide-react'

import { JOIN_URL } from '../config'

const ease = [0.22, 1, 0.36, 1]

const container =
  'relative mx-auto w-full max-w-[1320px] px-4 sm:px-8 lg:px-12'

const gradientText =
  'bg-gradient-to-r from-[#6045E8] via-[#D52E79] to-[#B86A00] bg-clip-text text-transparent'

/* =========================================
   CONTENT
========================================= */

const features = [
  {
    icon: Mic2,
    title: 'Live Masterclasses',
    text: 'Learn directly from experienced event professionals.',
    color: 'from-[#FF986B] to-[#FF3D6E]',
  },
  {
    icon: MessagesSquare,
    title: 'Live Q&A Sessions',
    text: 'Ask the career questions that actually matter.',
    color: 'from-[#A99AFF] to-[#6045E8]',
  },
  {
    icon: Users,
    title: 'Like-minded Professionals',
    text: 'Connect with people who understand your industry.',
    color: 'from-[#65DCC5] to-[#0D9488]',
  },
]

const pillars = [
  {
    icon: Compass,
    title: 'Clarity',
    text: 'Know where your event career is heading and what to do next.',
    color: 'from-blue-400 to-blue-600',
  },
  {
    icon: TrendingUp,
    title: 'Capability',
    text: 'Build the skills that take you from delivering events to leading them.',
    color: 'from-orange-400 to-rose-500',
  },
  {
    icon: ShieldCheck,
    title: 'Confidence',
    text: 'Walk into every room, client call and pitch with certainty.',
    color: 'from-violet-400 to-violet-600',
  },
  {
    icon: Eye,
    title: 'Recognition',
    text: 'Become visible to the people who shape opportunities.',
    color: 'from-pink-400 to-pink-600',
  },
  {
    icon: Award,
    title: 'Growth',
    text: 'Grow at the same speed as the work you deliver.',
    color: 'from-amber-400 to-orange-500',
  },
]

const journey = [
  {
    icon: Mic2,
    title: 'Learn',
    text: 'Attend live masterclasses',
    color: 'from-orange-400 to-rose-500',
  },
  {
    icon: MessagesSquare,
    title: 'Ask',
    text: 'Get real career answers',
    color: 'from-violet-400 to-violet-600',
  },
  {
    icon: Users,
    title: 'Connect',
    text: 'Meet like-minded people',
    color: 'from-teal-400 to-teal-600',
  },
  {
    icon: TrendingUp,
    title: 'Grow',
    text: 'Move your career forward',
    color: 'from-amber-400 to-orange-500',
  },
]

const marqueeA = [
  { icon: Mic2, text: 'Live Masterclasses' },
  { icon: MessagesSquare, text: 'Career Q&A' },
  { icon: Briefcase, text: 'Event Professionals' },
  { icon: MessageCircle, text: 'WhatsApp Community' },
]

const marqueeB = [
  { icon: TrendingUp, text: 'Skill Building' },
  { icon: Eye, text: 'Visibility' },
  { icon: ShieldCheck, text: 'Confidence' },
  { icon: Gift, text: '100% Free' },
]

/* =========================================
   REVEAL ANIMATION
========================================= */

function Reveal({ children, delay = 0, className = '' }) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 22 }}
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
   PREMIUM CTA BUTTON
========================================= */

function PremiumButton({ light = false }) {
  return (
    <a
      href={JOIN_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`
        group relative isolate inline-flex
        min-h-[62px] w-full max-w-[380px]
        items-center justify-between gap-3
        overflow-hidden rounded-[18px]
        border p-2.5 pr-3
        text-left
        transition-all duration-500
        motion-safe:hover:-translate-y-1
        active:scale-[0.98]
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-violet-500
        sm:w-auto sm:min-w-[310px]
        ${
          light
            ? 'border-white/20 bg-white text-[#140A3C] shadow-[0_15px_40px_rgba(0,0,0,.2)]'
            : 'border-white/10 bg-[#140A3C] text-white shadow-[0_15px_35px_-10px_rgba(20,10,60,.45)] hover:shadow-[0_20px_45px_-10px_rgba(20,10,60,.55)]'
        }
      `}
    >
      {/* Shine animation */}

      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          -translate-x-full skew-x-12
          bg-gradient-to-r
          from-transparent via-white/15 to-transparent
          transition-transform duration-1000
          motion-safe:group-hover:translate-x-full
        "
      />

      {/* WhatsApp icon */}

      <span
        className="
          relative flex h-11 w-11 shrink-0
          items-center justify-center
          rounded-xl
          bg-gradient-to-br
          from-[#34D399] to-[#059669]
          text-white
          shadow-[0_5px_15px_rgba(16,185,129,.25)]
        "
      >
        <MessageCircle size={23} strokeWidth={2} />
      </span>

      {/* Button content */}

      <span className="relative min-w-0 flex-1">
        <span className="block text-[13px] font-bold leading-tight sm:text-[15px]">
          Join EleventX for Free
        </span>

        <span
          className={`mt-1 block text-[10px] font-medium sm:text-[11px] ${
            light ? 'text-[#140A3C]/60' : 'text-white/60'
          }`}
        >
          Your next chapter starts here
        </span>
      </span>

      {/* Arrow */}

      <span
        className={`
          relative flex h-10 w-10 shrink-0
          items-center justify-center
          rounded-xl
          transition-all duration-300
          ${
            light
              ? 'bg-[#140A3C] text-white'
              : 'bg-white/10 text-white group-hover:bg-white group-hover:text-[#140A3C]'
          }
        `}
      >
        <ArrowUpRight
          size={20}
          className="
            transition-transform duration-300
            motion-safe:group-hover:-translate-y-0.5
            motion-safe:group-hover:translate-x-0.5
          "
        />
      </span>
    </a>
  )
}

/* =========================================
   SECONDARY BUTTON
========================================= */

function SecondaryButton() {
  return (
    <a
      href="#eleventx-benefits"
      className="
        group inline-flex min-h-[62px]
        w-full max-w-[380px]
        items-center justify-center gap-3
        rounded-[18px]
        border border-[#140A3C]/10
        bg-white/80 px-5 py-4
        text-sm font-bold text-[#140A3C]
        backdrop-blur-xl
        transition-all duration-300
        hover:border-violet-300
        hover:bg-white
        hover:shadow-lg
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-violet-500
        sm:w-auto
      "
    >
      Explore Benefits

      <ArrowRight
        size={17}
        className="
          transition-transform duration-300
          motion-safe:group-hover:translate-x-1
        "
      />
    </a>
  )
}

/* =========================================
   PREMIUM ICON
========================================= */

function IconTile({ icon: Icon, color, className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`
        relative inline-flex h-12 w-12 shrink-0
        items-center justify-center
        overflow-hidden rounded-2xl
        bg-gradient-to-br ${color}
        text-white shadow-lg
        transition-transform duration-300
        motion-safe:group-hover:-translate-y-1
        ${className}
      `}
    >
      <span className="absolute inset-0 bg-gradient-to-br from-white/25 to-transparent" />

      <Icon
        size={23}
        strokeWidth={1.9}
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
      className={`
        inline-flex max-w-full items-center
        gap-2 rounded-full border
        px-4 py-2
        text-[10px] font-bold uppercase
        tracking-[0.12em] sm:text-xs
        ${
          dark
            ? 'border-white/15 bg-white/10 text-white'
            : 'border-violet-200 bg-violet-50 text-violet-700'
        }
      `}
    >
      <Sparkles size={13} className="shrink-0" />

      {children}
    </span>
  )
}

/* =========================================
   SECTION HEADING
========================================= */

function SectionHeading({ children, className = '' }) {
  return (
    <h2
      className={`
        font-display
        text-[clamp(1.75rem,4vw,3.25rem)]
        font-extrabold
        leading-[1.15]
        tracking-[-0.04em]
        [text-wrap:balance]
        ${className}
      `}
    >
      {children}
    </h2>
  )
}

/* =========================================
   HERO BACKGROUND
========================================= */

function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#FFFFFF_0%,#F6F3FF_55%,#FFF8F1_100%)]" />

      <div className="absolute -left-40 -top-40 h-[420px] w-[420px] rounded-full bg-violet-300/20 blur-[110px]" />

      <div className="absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-amber-200/30 blur-[120px]" />

      <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] rounded-full bg-pink-200/20 blur-[100px]" />

      <div
        className="
          absolute inset-0 opacity-40
          bg-[linear-gradient(rgba(20,10,60,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(20,10,60,.045)_1px,transparent_1px)]
          bg-[size:48px_48px]
          [mask-image:linear-gradient(to_bottom,black,transparent)]
        "
      />

      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white/80 to-transparent" />
    </div>
  )
}

/* =========================================
   WHATSAPP CHAT BUBBLE
========================================= */

function Bubble({ children, delay = 0, outgoing = false }) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: reduced ? 0 : 0.5,
        delay: reduced ? 0 : delay,
        ease,
      }}
      className={`
        max-w-[94%] rounded-2xl
        px-3 py-3
        text-[11px] leading-relaxed
        shadow-sm sm:text-xs
        ${
          outgoing
            ? 'ml-auto rounded-tr-sm bg-[#D9F8C8]'
            : 'rounded-tl-sm bg-white'
        }
      `}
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
    <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[315px]">

      {/* Phone glow */}

      <div className="absolute -inset-5 rounded-[60px] bg-gradient-to-br from-violet-400/20 via-pink-300/20 to-amber-300/25 blur-2xl" />

      {/* Phone frame */}

      <div
        className="
          relative rounded-[38px]
          bg-[#140A3C] p-[7px]
          shadow-[0_35px_75px_-20px_rgba(20,10,60,.45)]
          ring-1 ring-white/30
          sm:rounded-[44px] sm:p-[9px]
        "
      >
        <div className="overflow-hidden rounded-[31px] bg-[#EFEAE2] sm:rounded-[35px]">

          {/* Status bar */}

          <div className="relative flex h-11 items-center justify-between bg-[#140A3C] px-5 text-[10px] font-semibold text-white">

            <span>9:41</span>

            <span className="absolute left-1/2 top-2 h-[19px] w-[76px] -translate-x-1/2 rounded-full bg-black" />

            <div className="flex items-center gap-1">
              <span>5G</span>

              <span className="h-2.5 w-4 rounded-sm border border-white/80 bg-white/70" />
            </div>

          </div>

          {/* Community header */}

          <div className="flex items-center gap-2.5 bg-[#140A3C] px-3 pb-4 pt-2 text-white">

            <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-to-br from-amber-400 to-rose-500 text-sm font-black">

              11X

              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-[#140A3C]" />

            </span>

            <div className="min-w-0 flex-1">

              <p className="truncate text-xs font-bold sm:text-sm">
                EleventX Community
              </p>

              <p className="mt-1 text-[9px] text-white/60 sm:text-[10px]">
                Event professionals · Free to join
              </p>

            </div>

            <Video size={18} className="shrink-0 text-white/80" />

          </div>

          {/* Chat content */}

          <div
            className="
              space-y-3 px-3 py-4
              text-[#140A3C]
              bg-[radial-gradient(rgba(20,10,60,.055)_1px,transparent_1px)]
              bg-[size:14px_14px]
            "
          >

            <div className="mx-auto flex w-fit max-w-full items-center justify-center gap-1.5 rounded-full bg-white/80 px-3 py-2 text-center text-[9px] font-medium text-[#140A3C]/60">

              <Lock size={10} className="shrink-0" />

              A community for event professionals

            </div>

            <Bubble delay={0.2}>
              Welcome to EleventX! 👋
            </Bubble>

            <Bubble delay={0.4}>

              <div className="mb-3 flex items-center justify-between gap-2 rounded-xl bg-rose-50 p-2">

                <span className="flex items-center gap-1.5 text-[10px] font-bold text-rose-600">

                  <Mic2 size={14} />

                  Live Masterclass

                </span>

                <span className="flex items-center gap-1 text-[9px] font-bold text-rose-600">

                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500 motion-safe:animate-pulse" />

                  Live

                </span>

              </div>

              Starting soon. Join and learn with us.

              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-violet-100">

                <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-violet-500 via-pink-500 to-amber-400" />

              </div>

              <div className="mt-2 flex justify-end">

                <CheckCheck size={14} className="text-sky-500" />

              </div>

            </Bubble>

            <Bubble delay={0.6}>
              Have a career question? Ask it in the Q&A.
            </Bubble>

            <Bubble delay={0.8} outgoing>

              <span className="flex items-end gap-2">

                I'm in! 🙌

                <CheckCheck size={13} className="text-sky-500" />

              </span>

            </Bubble>

            <Bubble delay={1}>

              <div className="flex items-center gap-2">

                <IconTile
                  icon={TrendingUp}
                  color="from-teal-400 to-teal-600"
                  className="!h-9 !w-9 !rounded-xl"
                />

                <div>

                  <p className="font-bold">
                    Learn. Connect. Grow.
                  </p>

                  <p className="mt-0.5 text-[10px] text-[#140A3C]/60">
                    Your next step starts here.
                  </p>

                </div>

              </div>

            </Bubble>

          </div>

          {/* Decorative input */}

          <div
            aria-hidden="true"
            className="flex items-center gap-2 bg-[#F8F7F5] px-3 py-3"
          >

            <div className="flex-1 rounded-full bg-white px-4 py-3 text-[11px] text-[#140A3C]/40">
              Message
            </div>

            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#140A3C] text-white">

              <ArrowRight size={18} />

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
   FLOATING GLASS CARDS
========================================= */

function FloatingCard({
  icon,
  color,
  title,
  subtitle,
  className = '',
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
        animate={reduced ? undefined : { y: [0, -8, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: 'easeInOut',
          delay,
        }}
        className="
          group flex items-center gap-3
          rounded-2xl border border-white
          bg-white/90 p-3 pr-5
          shadow-[0_18px_45px_-15px_rgba(20,10,60,.25)]
          backdrop-blur-xl
        "
      >

        <IconTile
          icon={icon}
          color={color}
          className="!h-10 !w-10 !rounded-xl"
        />

        <div>

          <p className="text-xs font-extrabold text-[#140A3C]">
            {title}
          </p>

          <p className="mt-1 text-[10px] text-[#140A3C]/60">
            {subtitle}
          </p>

        </div>

      </motion.div>
    </motion.div>
  )
}

/* =========================================
   PHONE STAGE
========================================= */

function PhoneStage() {
  const reduced = useReducedMotion()

  return (
    <div className="relative mx-auto flex w-full max-w-[530px] items-center justify-center px-1 py-8 sm:px-10 sm:py-14">

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >

        <div className="absolute aspect-square w-[85%] rounded-full border border-violet-300/30" />

        <div className="absolute aspect-square w-full rounded-full border border-dashed border-pink-300/30" />

        <div className="absolute aspect-square w-[70%] rounded-full bg-gradient-to-br from-violet-300/40 via-pink-200/20 to-amber-200/30 blur-[65px]" />

      </div>

      <motion.div
        initial={
          reduced
            ? false
            : { opacity: 0, y: 25, scale: 0.97 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: reduced ? 0 : 0.8,
          ease,
        }}
        className="relative z-10 w-full"
      >

        <PhoneMockup />

      </motion.div>

      <FloatingCard
        icon={Mic2}
        color="from-orange-400 to-rose-500"
        title="Live Masterclasses"
        subtitle="Learn from professionals"
        className="-left-5 top-[18%]"
        delay={0.5}
      />

      <FloatingCard
        icon={MessagesSquare}
        color="from-violet-400 to-violet-600"
        title="Career Q&A"
        subtitle="Get real answers"
        className="-right-5 top-[44%]"
        delay={0.7}
      />

      <FloatingCard
        icon={Users}
        color="from-teal-400 to-teal-600"
        title="Real Connections"
        subtitle="Grow together"
        className="-left-4 bottom-[14%]"
        delay={0.9}
      />

      <div className="absolute bottom-0 right-0 z-20 hidden items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-3 text-xs font-bold shadow-lg sm:flex">

        <span className="h-2 w-2 rounded-full bg-emerald-500" />

        100% Free Community

      </div>

    </div>
  )
}

/* =========================================
   INFINITE MARQUEE
========================================= */

function Marquee({ items, reverse = false }) {
  return (
    <div
      className="
        relative flex overflow-hidden
        [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]
      "
    >

      <div
        className={`
          eleventx-marquee flex w-max shrink-0
          hover:[animation-play-state:paused]
          ${reverse ? '[animation-direction:reverse]' : ''}
        `}
      >

        {[0, 1].map((group) => (

          <div
            key={group}
            aria-hidden={group === 1 ? true : undefined}
            className="flex shrink-0 items-center gap-3 pr-3 sm:gap-4 sm:pr-4"
          >

            {[...items, ...items].map(({ icon: Icon, text }, index) => (

              <div
                key={`${text}-${index}`}
                aria-hidden={index >= items.length ? true : undefined}
                className="
                  flex shrink-0 items-center gap-3
                  whitespace-nowrap rounded-full
                  border border-[#140A3C]/[0.08]
                  bg-white py-2 pl-2 pr-5
                  shadow-sm
                "
              >

                <span className="grid h-9 w-9 place-items-center rounded-full bg-violet-50 text-violet-600">

                  <Icon size={17} />

                </span>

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
   FEATURES SECTION
========================================= */

function FeaturesSection() {
  return (
    <section
      id="eleventx-benefits"
      className="scroll-mt-24 bg-white py-14 sm:py-20 lg:py-28"
    >

      <div className={container}>

        <Reveal className="mx-auto max-w-[760px] text-center">

          <SectionLabel>
            Inside the community
          </SectionLabel>

          <SectionHeading className="mt-5">

            Everything you need to

            <span className={`mt-1 block ${gradientText}`}>
              move your career forward.
            </span>

          </SectionHeading>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#140A3C]/65 sm:text-lg">

            Learn from experience, ask better questions and
            build meaningful connections in the event industry.

          </p>

        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:gap-6 md:grid-cols-3">

          {features.map(({ icon, title, text, color }, index) => (

            <Reveal
              key={title}
              delay={index * 0.08}
              className="h-full"
            >

              <article
                className="
                  group relative flex h-full
                  min-h-[245px] flex-col
                  overflow-hidden rounded-[28px]
                  border border-[#140A3C]/[0.08]
                  bg-white p-6
                  shadow-[0_10px_35px_-20px_rgba(20,10,60,.2)]
                  transition-all duration-500
                  motion-safe:hover:-translate-y-2
                  hover:border-violet-200
                  hover:shadow-[0_22px_50px_-20px_rgba(20,10,60,.22)]
                  sm:p-8
                "
              >

                <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-violet-100/60 blur-2xl" />

                <div className="relative flex items-center justify-between">

                  <IconTile
                    icon={icon}
                    color={color}
                    className="!h-14 !w-14"
                  />

                  <span className="text-xs font-bold text-[#140A3C]/35">
                    / 0{index + 1}
                  </span>

                </div>

                <h3 className="relative mt-7 font-display text-xl font-extrabold tracking-tight sm:text-2xl">

                  {title}

                </h3>

                <p className="relative mt-3 flex-1 text-sm leading-relaxed text-[#140A3C]/65 sm:text-base">

                  {text}

                </p>

                <div className="relative mt-6 flex items-center gap-2 text-xs font-bold text-violet-600">

                  Included for free

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
                  />

                </div>

                <span className={`absolute bottom-0 left-0 h-[3px] w-full origin-left scale-x-0 bg-gradient-to-r ${color} transition-transform duration-500 group-hover:scale-x-100`} />

              </article>

            </Reveal>

          ))}

        </div>

      </div>

    </section>
  )
}

/* =========================================
   CAREER PILLARS
========================================= */

function Pillars() {
  return (
    <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">

      {pillars.map(({ icon, title, text, color }, index) => (

        <Reveal
          key={title}
          delay={index * 0.07}
          className={`
            h-full
            ${index < 2 ? 'lg:col-span-3' : 'lg:col-span-2'}
            ${index === 4 ? 'sm:col-span-2 lg:col-span-2' : ''}
          `}
        >

          <article
            className={`
              group relative h-full min-h-[200px]
              overflow-hidden rounded-[26px]
              border p-6 sm:p-8
              transition-all duration-300
              motion-safe:hover:-translate-y-1
              hover:shadow-lg
              ${
                index === 0
                  ? 'border-[#140A3C] bg-[#140A3C] text-white'
                  : 'border-[#140A3C]/[0.07] bg-white'
              }
            `}
          >

            <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-violet-400/10 blur-2xl" />

            <div className="relative flex items-center justify-between">

              <IconTile icon={icon} color={color} />

              <span className={`text-xs font-bold ${index === 0 ? 'text-white/40' : 'text-[#140A3C]/35'}`}>

                0{index + 1}

              </span>

            </div>

            <h3 className="relative mt-6 font-display text-xl font-extrabold sm:text-2xl">

              {title}

            </h3>

            <p className={`relative mt-3 max-w-md text-sm leading-relaxed sm:text-base ${index === 0 ? 'text-white/75' : 'text-[#140A3C]/65'}`}>

              {text}

            </p>

          </article>

        </Reveal>

      ))}

    </div>
  )
}

/* =========================================
   GROWTH JOURNEY
========================================= */

function Journey() {
  return (
    <div className="relative mt-16 sm:mt-24">

      <Reveal className="text-center">

        <SectionLabel>
          Your growth journey
        </SectionLabel>

        <SectionHeading className="mt-5">

          Learn. Ask. Connect.{' '}

          <span className={gradientText}>
            Grow.
          </span>

        </SectionHeading>

        <p className="mt-4 text-sm text-[#140A3C]/65 sm:text-base">

          Four simple steps toward your next career milestone.

        </p>

      </Reveal>

      <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

        {journey.map(({ icon, title, text, color }, index) => (

          <Reveal
            key={title}
            delay={index * 0.08}
            className="h-full"
          >

            <article
              className="
                group relative flex h-full flex-col
                items-center rounded-[24px]
                border border-[#140A3C]/[0.07]
                bg-white px-3 py-6 text-center
                shadow-sm transition-all duration-300
                hover:shadow-lg sm:p-8
              "
            >

              <span className="absolute left-3 top-3 text-[9px] font-bold text-[#140A3C]/40 sm:left-5 sm:top-5 sm:text-xs">

                STEP 0{index + 1}

              </span>

              <div className="mt-4">

                <IconTile
                  icon={icon}
                  color={color}
                  className="!h-12 !w-12 sm:!h-14 sm:!w-14"
                />

              </div>

              <h3 className="mt-5 font-display text-lg font-extrabold sm:text-2xl">

                {title}

              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#140A3C]/65 sm:text-sm">

                {text}

              </p>

              {index < journey.length - 1 && (

                <span
                  aria-hidden="true"
                  className="absolute -right-[24px] top-1/2 z-10 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full border border-violet-100 bg-white text-violet-600 shadow-sm lg:flex"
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
   FINAL PREMIUM CTA
========================================= */

function FinalCTA() {
  return (
    <Reveal className="mt-16 sm:mt-24">

      <div
        className="
          relative isolate overflow-hidden
          rounded-[28px] bg-[#140A3C]
          px-5 py-10 text-white
          shadow-[0_30px_70px_-30px_rgba(20,10,60,.5)]
          sm:rounded-[36px] sm:p-12 lg:p-16
        "
      >

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >

          <div className="absolute -right-20 -top-40 h-[350px] w-[350px] rounded-full bg-violet-500/40 blur-[100px]" />

          <div className="absolute -bottom-40 left-0 h-[350px] w-[350px] rounded-full bg-rose-500/25 blur-[100px]" />

          <div className="absolute -bottom-20 right-10 h-[250px] w-[250px] rounded-full bg-amber-400/20 blur-[90px]" />

          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />

        </div>

        <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">

          <div className="text-center lg:text-left">

            <SectionLabel dark>

              Your next chapter starts here

            </SectionLabel>

            <SectionHeading className="mt-6">

              Join the free EleventX

              <span className="mt-1 block bg-gradient-to-r from-amber-300 via-orange-300 to-pink-300 bg-clip-text text-transparent">

                WhatsApp community.

              </span>

            </SectionHeading>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-white/75 sm:text-lg lg:mx-0">

              No fees. No complicated application.
              Just enter, learn and grow.

            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-4 lg:justify-start">

              {['100% Free', 'No Application', 'Real Connections'].map((item) => (

                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white/85 sm:text-sm"
                >

                  <Check size={15} className="text-emerald-300" />

                  {item}

                </span>

              ))}

            </div>

          </div>

          <div className="flex min-w-0 flex-col items-center gap-4">

            <PremiumButton light />

            <p className="flex items-center gap-2 text-center text-xs text-white/70">

              <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400" />

              Join the next masterclass.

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
    <section className="relative overflow-hidden border-t border-[#140A3C]/5 bg-[#F7F5FC] py-14 sm:py-20 lg:py-28">

      <div className="pointer-events-none absolute -right-40 top-0 h-[450px] w-[450px] rounded-full bg-violet-200/30 blur-[120px]" />

      <div className={container}>

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:gap-16">

          <Reveal>

            <SectionLabel>
              Built for your growth
            </SectionLabel>

            <SectionHeading className="mt-5">

              The career growth community for

              <span className={`mt-1 block ${gradientText}`}>

                event professionals.

              </span>

            </SectionHeading>

            <div className="mt-7 border-l-[3px] border-rose-500 pl-4 sm:pl-6">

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

            <div className="rounded-[28px] border border-white bg-white/80 p-6 shadow-[0_15px_40px_-25px_rgba(20,10,60,.2)] backdrop-blur-xl sm:p-8">

              <div className="mb-5 flex items-center gap-3">

                <IconTile
                  icon={Zap}
                  color="from-violet-400 to-violet-600"
                />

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
  const reduced = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">

      <div className="w-full overflow-hidden bg-white font-sans text-[#140A3C]">

        {/* Marquee animation */}

        <style>{`
          @keyframes eleventx-marquee {
            from {
              transform: translate3d(0, 0, 0);
            }

            to {
              transform: translate3d(-50%, 0, 0);
            }
          }

          .eleventx-marquee {
            animation-name: eleventx-marquee;
            animation-duration: 36s;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .eleventx-marquee {
              animation: none !important;
            }
          }
        `}</style>

        {/* ================= HERO ================= */}

        <section
          id="top"
          className="
            relative isolate overflow-hidden
            pb-8 pt-14
            sm:pb-14 sm:pt-20
            lg:pb-16 lg:pt-24
            xl:pt-28
          "
        >

          <HeroBackground />

          <div
            className={`
              ${container}
              grid min-w-0 items-center
              gap-8
              lg:grid-cols-[minmax(0,1.15fr)_minmax(0,.85fr)]
              lg:gap-6 xl:gap-10
            `}
          >

            {/* LEFT CONTENT */}

            <div className="relative z-10 min-w-0 text-center lg:text-left">

              {/* Top badge */}

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.5,
                  ease,
                }}
                className="
                  inline-flex max-w-full items-center
                  gap-2 rounded-full
                  border border-[#140A3C]/10
                  bg-white/85 p-1.5 pr-3
                  text-left shadow-sm backdrop-blur-xl
                  sm:gap-3 sm:pr-4
                "
              >

                <span className="shrink-0 rounded-full bg-[#140A3C] px-3 py-2 text-[10px] font-extrabold uppercase tracking-wide text-amber-300">

                  FREE

                </span>

                <span className="text-[10px] font-semibold leading-snug text-[#140A3C]/75 sm:text-xs">

                  Career-growth community for event professionals

                </span>

              </motion.div>

              {/* PREMIUM MAIN HEADING */}

              <motion.h1
                initial={reduced ? false : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.8,
                  delay: reduced ? 0 : 0.1,
                  ease,
                }}
                className="
                  mx-auto mt-6 max-w-[700px]
                  font-display
                  text-[clamp(1.85rem,6vw,3.6rem)]
                  font-extrabold
                  leading-[1.12]
                  tracking-[-0.045em]
                  sm:mt-8
                  lg:mx-0
                  lg:text-[clamp(2rem,3.6vw,3.6rem)]
                "
              >

                <span className="block text-[#140A3C]">

                  You're working hard.

                </span>

                <span className={`mt-2 block pb-2 ${gradientText}`}>

                  <span className="block">

                    Is your career

                  </span>

                  <span className="block">

                    moving forward?

                  </span>

                </span>

              </motion.h1>

              {/* Decorative heading accent */}

              <motion.div
                initial={reduced ? false : { opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{
                  duration: reduced ? 0 : 0.8,
                  delay: reduced ? 0 : 0.2,
                  ease,
                }}
                className="mx-auto mt-3 flex w-fit items-center gap-1.5 lg:mx-0"
              >

                <span className="h-[3px] w-12 rounded-full bg-violet-500" />

                <span className="h-[3px] w-5 rounded-full bg-pink-500" />

                <span className="h-[3px] w-2 rounded-full bg-amber-400" />

              </motion.div>

              {/* Description */}

              <motion.p
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : 0.2,
                  ease,
                }}
                className="
                  mx-auto mt-5 max-w-[590px]
                  text-[14px] leading-[1.8]
                  text-[#140A3C]/70
                  sm:mt-6 sm:text-[17px]
                  lg:mx-0
                "
              >

                EleventX is a free community for early and
                mid-career event professionals who want more{' '}

                <strong className="font-semibold text-[#140A3C]">

                  clarity, capability, confidence, recognition
                  and growth.

                </strong>

              </motion.p>

              {/* Benefit chips */}

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : 0.3,
                  ease,
                }}
                className="
                  mt-6 flex flex-wrap justify-center
                  gap-2 sm:mt-7 sm:gap-3
                  lg:justify-start
                "
              >

                {[
                  {
                    icon: Mic2,
                    text: 'Live Masterclasses',
                    color: 'bg-rose-50 text-rose-600',
                  },
                  {
                    icon: MessagesSquare,
                    text: 'Live Q&A',
                    color: 'bg-violet-50 text-violet-600',
                  },
                  {
                    icon: Users,
                    text: 'Like-minded Professionals',
                    color: 'bg-teal-50 text-teal-600',
                  },
                ].map(({ icon: Icon, text, color }) => (

                  <span
                    key={text}
                    className="
                      group flex max-w-full items-center
                      gap-2 rounded-full
                      border border-[#140A3C]/[0.07]
                      bg-white/90 py-1.5 pl-1.5 pr-3
                      shadow-sm
                      transition-all duration-300
                      hover:border-violet-200
                      hover:shadow-md
                    "
                  >

                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${color}`}>

                      <Icon size={16} />

                    </span>

                    <span className="text-[10px] font-bold leading-snug sm:text-xs">

                      {text}

                    </span>

                  </span>

                ))}

              </motion.div>

              {/* PREMIUM CTA BUTTONS */}

              <motion.div
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: reduced ? 0 : 0.7,
                  delay: reduced ? 0 : 0.4,
                  ease,
                }}
                className="
                  mt-7 flex min-w-0 flex-col
                  items-center gap-3
                  sm:mt-9
                  lg:items-start
                "
              >

                <div
                  className="
                    flex w-full flex-col
                    items-center justify-center
                    gap-3
                    sm:flex-row sm:flex-wrap
                    lg:justify-start
                  "
                >

                  <PremiumButton />

                  <SecondaryButton />

                </div>

                {/* Trust indicators */}

                <div className="mt-1 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] font-medium text-[#140A3C]/65 sm:text-xs lg:justify-start">

                  <span className="flex items-center gap-1.5">

                    <ShieldCheck
                      size={15}
                      className="text-emerald-600"
                    />

                    ₹0 Registration

                  </span>

                  <span className="flex items-center gap-1.5">

                    <Check
                      size={15}
                      className="text-emerald-600"
                    />

                    Free to Join

                  </span>

                  <span className="flex items-center gap-1.5">

                    <Lock
                      size={14}
                      className="text-emerald-600"
                    />

                    No Application

                  </span>

                </div>

              </motion.div>

            </div>

            {/* RIGHT PHONE VISUAL */}

            <div className="relative min-w-0">

              <PhoneStage />

            </div>

          </div>

          {/* SCROLL BUTTON */}

          <div className="relative mt-6 flex justify-center sm:mt-10">

            <a
              href="#eleventx-benefits"
              aria-label="Explore community benefits"
              className="
                group flex h-12 w-12
                items-center justify-center
                rounded-full
                border border-[#140A3C]/10
                bg-white/90
                text-[#140A3C]/60
                shadow-sm
                transition-all duration-300
                hover:border-violet-300
                hover:text-violet-600
                hover:shadow-lg
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-violet-500
              "
            >

              <ChevronDown
                size={21}
                className="transition-transform duration-300 motion-safe:group-hover:translate-y-1"
              />

            </a>

          </div>

        </section>

        {/* ================= MARQUEE ================= */}

        <div className="relative space-y-3 overflow-hidden border-y border-[#140A3C]/[0.07] bg-[#FAF9FD] py-5 sm:space-y-4 sm:py-7">

          <Marquee items={marqueeA} />

          <Marquee items={marqueeB} reverse />

        </div>

        {/* ================= FEATURES ================= */}

        <FeaturesSection />

        {/* ================= ABOUT & FINAL CTA ================= */}

        <AboutSection />

      </div>

    </MotionConfig>
  )
}