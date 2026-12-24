import { motion, useReducedMotion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { Mic2, MessagesSquare, Users, TrendingUp, CheckCheck, Lock, Video, ArrowRight } from 'lucide-react'
import { Cta } from './ui'

const ease = [0.22, 1, 0.36, 1]

const tones = {
  coral: { a: '#FF986B', b: '#FF3D6E', shadow: '#FF3D6E35', soft: '#FFF0F3', glow: '255,61,110' },
  violet: { a: '#B4A6FF', b: '#6A54F5', shadow: '#6A54F535', soft: '#F1EEFF', glow: '106,84,245' },
  teal: { a: '#65E8CE', b: '#12B5A0', shadow: '#12B5A035', soft: '#E9FAF6', glow: '18,181,160' },
  amber: { a: '#FFE18A', b: '#FF9F1A', shadow: '#FF9F1A35', soft: '#FFF7E4', glow: '255,159,26' },
  sky: { a: '#91D6FF', b: '#2F7DF6', shadow: '#2F7DF635', soft: '#EDF5FF', glow: '47,125,246' },
  pink: { a: '#FFA6CF', b: '#EC4899', shadow: '#EC489935', soft: '#FFF0F8', glow: '236,72,153' },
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
      <div className="relative rounded-[38px] bg-gradient-to-br from-[#602866] via-[#171537] to-[#002f83] p-[7px] shadow-[0_30px_65px_-12px_rgba(17,23,67,.35)] ring-2 ring-white/90 sm:rounded-[44px] sm:p-[9px]">
        <div className="relative overflow-hidden rounded-[31px] bg-[#F6F1EB] sm:rounded-[35px]">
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
                  <span className="h-1.5 w-1.5 motion-safe:animate-pulse rounded-full bg-[#FF3D6E]" />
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
      className="relative mx-auto flex w-full max-w-[530px] items-center justify-center px-2 py-2 sm:px-10 sm:py-8"
    >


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
        <span className="h-2 w-2 motion-safe:animate-pulse rounded-full bg-[#12B5A0]" />
        100% Free Community
      </div>
    </div>
  )
}


export default function Hero() {
  const reduced = useReducedMotion()
  return (
    <section id="top" className="hero relative isolate overflow-hidden pb-8 pt-24 sm:pt-28">
      <div className="mx-auto grid max-w-[1280px] items-center gap-6 px-4 sm:px-9 lg:grid-cols-[1.15fr_1fr] lg:px-12">
        <motion.div initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .65, ease }} className="text-center lg:text-left">
          <p className="text-sm font-bold text-[#602866] sm:text-lg">Where Event Professionals Learn, Connect & Grow.</p>
          <h1 className="mt-4 font-display text-[clamp(1.8rem,8.4vw,3.75rem)] font-extrabold leading-[1.06] tracking-[-.05em] lg:text-[clamp(2.6rem,4.45vw,3.75rem)]">
            You're working hard.<br />
            <span className="text-[#002f83]">Is your career<br />
              <span className="relative inline-block">moving forward?
                <svg aria-hidden="true" viewBox="0 0 300 14" className="absolute -bottom-3 right-0 w-3/4">
                  <motion.path d="M2 12 Q150 -5 298 8" fill="none" stroke="#ff8000" strokeWidth="4"
                    initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: .9, delay: .4 }} />
                </svg>
              </span>
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-base font-medium sm:text-xl lg:mx-0">Build skills for your next role with a free WhatsApp community for event professionals.</p>
          <div className="mx-auto my-5 grid max-w-lg grid-cols-3 divide-x divide-ink/15 text-center text-xs font-bold sm:my-8 sm:text-sm lg:mx-0">
            {[[Mic2,'Live masterclasses'],[MessagesSquare,'Live Q&A sessions'],[Users,'Like-minded peers']].map(([Icon,label]) => (
              <div key={label} className="px-1 [text-wrap:balance]"><Icon className="mx-auto mb-2 text-[#602866]" />{label}</div>
            ))}
          </div>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-6 lg:justify-start">
            <Cta className="w-full sm:w-auto" />
            <a href="#inside" className="py-2 text-sm font-bold underline decoration-orange-500 underline-offset-4">Explore the community</a>
          </div>
        </motion.div>
        <PhoneStage />
      </div>
    </section>
  )
}
