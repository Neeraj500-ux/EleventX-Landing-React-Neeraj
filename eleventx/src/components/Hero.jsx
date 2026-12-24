import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { Mic2, MessagesSquare, Users, TrendingUp, CheckCheck, Lock, Video, ArrowRight, ArrowDown, Sparkles } from 'lucide-react'
import { Cta } from './ui'

const ease = [0.22, 1, 0.36, 1]
const loop = (duration, delay = 0) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })

const features = [
  [Mic2, 'Live masterclasses', '#FF3D6E'],
  [MessagesSquare, 'Live Q&A sessions', '#6A54F5'],
  [Users, 'Like-minded peers', '#FF9F1A'],
]

/* Chat messages appear one by one, then replay */
function useChatStep(total) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (reduced) return
    const id = setTimeout(() => setStep((s) => (s >= total ? 0 : s + 1)), step === total ? 3500 : 1200)
    return () => clearTimeout(id)
  }, [step, total, reduced])
  return reduced ? total : step
}

function Bubble({ show, outgoing, children }) {
  return (
    <motion.div initial={false}
      animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 280, damping: 20 }}
      style={{ originX: outgoing ? 1 : 0 }}
      className={`w-fit max-w-[94%] rounded-2xl px-3 py-2.5 text-[11px] leading-relaxed shadow-sm sm:text-xs ${outgoing ? 'ml-auto rounded-tr-sm bg-[#D9F8C8]' : 'rounded-tl-sm bg-white'}`}>
      {children}
    </motion.div>
  )
}

function PhoneMockup() {
  const reduced = useReducedMotion()
  const step = useChatStep(5)
  return (
    <div className="relative mx-auto w-full max-w-[270px] rounded-[42px] bg-gradient-to-br from-[#602866] via-[#171537] to-[#002f83] p-2 shadow-[0_35px_70px_-15px_rgba(17,23,67,.45)] ring-2 ring-white/90 sm:max-w-[300px]">
      <div className="overflow-hidden rounded-[34px] bg-[#F6F1EB]">
        <div className="relative flex h-10 items-center justify-between bg-[#140A3C] px-5 text-[10px] font-semibold text-white">
          <span>9:41</span>
          <span className="absolute left-1/2 top-2 h-[19px] w-[78px] -translate-x-1/2 rounded-full bg-black" />
          <span>5G</span>
        </div>
        <div className="flex items-center gap-2.5 bg-[#140A3C] px-3 pb-4 pt-2 text-white">
          <img src="/favicon.svg" alt="" className="h-10 w-10 shrink-0" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-bold sm:text-sm">EleventX Community</p>
            <p className="mt-0.5 text-[9px] text-white/60 sm:text-[10px]">{step < 5 ? 'typing…' : 'Event professionals · Free to join'}</p>
          </div>
          <Video size={17} className="shrink-0 text-white/80" />
        </div>

        <div className="space-y-3 px-3 py-4 text-[#140A3C]" style={{ backgroundImage: 'radial-gradient(rgba(20,10,60,.055) 1px, transparent 1px)', backgroundSize: '14px 14px' }}>
          <div className="mx-auto flex w-fit items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 text-[9px] text-[#140A3C]/60">
            <Lock size={10} /> A community for event professionals
          </div>
          <Bubble show={step >= 1}>Welcome to EleventX! 👋</Bubble>
          <Bubble show={step >= 2}>
            <div className="mb-2 flex items-center justify-between gap-3 rounded-lg bg-[#FFF0F3] p-2 text-[10px] font-bold text-[#D62A60]">
              <span className="flex items-center gap-1.5"><Mic2 size={13} /> Live masterclass</span>
              <span aria-hidden="true" className="flex items-center gap-[2px]">
                {[0, 1, 2, 3, 4].map((i) => (
                  <motion.span key={i} className="h-3 w-[2px] rounded-full bg-[#FF3D6E]"
                    animate={reduced ? undefined : { scaleY: [0.3, 1, 0.3] }} transition={loop(0.8, i * 0.12)} />
                ))}
              </span>
            </div>
            Starting soon. Join and learn with us.
          </Bubble>
          <Bubble show={step >= 3}>Have a career question? Ask it in the Q&A.</Bubble>
          <Bubble show={step >= 4} outgoing>
            <span className="flex items-end gap-2">I'm in! 🙌 <CheckCheck size={13} className="text-sky-500" /></span>
          </Bubble>
          <Bubble show={step >= 5}>
            <div className="flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-br from-[#65E8CE] to-[#12B5A0] text-white"><TrendingUp size={15} /></span>
              <div>
                <p className="font-bold">Learn. Connect. Grow.</p>
                <p className="text-[10px] text-[#140A3C]/55">Your next step starts here.</p>
              </div>
            </div>
          </Bubble>
        </div>

        <div aria-hidden="true" className="flex items-center gap-2 bg-[#F8F7F5] p-3">
          <div className="flex-1 rounded-full bg-white px-4 py-2.5 text-[11px] text-[#140A3C]/40">Message</div>
          <span className="grid h-9 w-9 place-items-center rounded-full bg-[#140A3C] text-white"><ArrowRight size={17} /></span>
        </div>
      </div>
    </div>
  )
}

/* Cards that float around the phone */
const floats = [
  'left-0 top-[16%]',
  'right-0 top-[42%]',
  'left-0 bottom-[18%]',
]

function PhoneStage() {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), { stiffness: 100, damping: 20 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-10, 10]), { stiffness: 100, damping: 20 })

  function handleMove(e) {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <div onPointerMove={handleMove} onPointerLeave={() => { x.set(0); y.set(0) }}
      className="relative mx-auto w-full min-w-0 max-w-[540px] px-2 py-6 sm:px-10">
      <motion.div aria-hidden="true" className="absolute inset-8 rounded-full bg-gradient-to-br from-[#6A54F5]/30 via-[#FF3D6E]/20 to-[#FFB800]/35 blur-3xl"
        animate={reduced ? undefined : { rotate: 360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />

      {/* Orbit rings with a travelling dot */}
      {[['w-[92%]', '#6A54F5', 24], ['w-[72%]', '#FF9F1A', 16]].map(([w, color, time], i) => (
        <div key={color} aria-hidden="true" className={`absolute left-1/2 top-1/2 aspect-square -translate-x-1/2 -translate-y-1/2 ${w}`}>
          <motion.div className="h-full w-full rounded-full border border-dashed" style={{ borderColor: `${color}55` }}
            animate={reduced ? undefined : { rotate: i ? -360 : 360 }} transition={{ duration: time, repeat: Infinity, ease: 'linear' }}>
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 rounded-full" style={{ background: color, boxShadow: `0 0 14px ${color}` }} />
          </motion.div>
        </div>
      ))}

      <motion.div className="relative z-10" animate={reduced ? undefined : { y: [0, -10, 0] }} transition={loop(6)}>
        <motion.div style={{ rotateX, rotateY, transformPerspective: 1000 }}>
          <PhoneMockup />
        </motion.div>
      </motion.div>

      {features.map(([Icon, label, color], i) => (
        <motion.div key={label} aria-hidden="true" className={`absolute z-20 hidden sm:block ${floats[i]}`}
          initial={reduced ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', delay: 0.8 + i * 0.25 }}>
          <motion.div className="flex items-center gap-2 rounded-2xl border border-white bg-white/90 p-2 pr-3 text-[11px] font-bold text-[#140A3C] shadow-[0_14px_30px_-10px_rgba(20,10,60,.3)] backdrop-blur"
            animate={reduced ? undefined : { y: [0, i % 2 ? 10 : -10, 0] }} transition={loop(4 + i)}>
            <span className="grid h-8 w-8 place-items-center rounded-xl text-white" style={{ background: color }}><Icon size={16} /></span>
            {label}
          </motion.div>
        </motion.div>
      ))}

      <div className="relative z-20 mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-white bg-white/90 px-4 py-2.5 text-xs font-bold shadow-lg">
        <span className="h-2 w-2 rounded-full bg-[#12B5A0] motion-safe:animate-pulse" />
        100% Free Community
      </div>
    </div>
  )
}

function HeroBadge() {
  return (
    <span className="mb-4 inline-flex max-w-full rounded-full bg-gradient-to-r from-[#FFB800] via-[#FF3D6E] to-[#6A54F5] p-[2px] shadow-[0_12px_32px_-8px_rgba(106,84,245,.45)]">
      <span className="flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4">
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#140A3C] px-3 py-1.5 text-[11px] font-extrabold text-[#FFB800]">
          <Sparkles size={13} aria-hidden="true" /> FREE
        </span>
        <span className="text-left text-[11px] font-bold leading-snug text-[#602866] sm:text-base">Where Event Professionals Learn, Connect &amp; Grow.</span>
      </span>
    </span>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()
  const rise = (delay) => ({
    initial: reduced ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease },
  })
  const shimmer = {
    animate: reduced ? undefined : { backgroundPosition: ['0% 50%', '200% 50%'] },
    transition: { duration: 5, repeat: Infinity, ease: 'linear' },
    className: 'bg-[linear-gradient(90deg,#002f83,#6A54F5,#602866,#002f83)] bg-[length:200%_100%] bg-clip-text text-transparent',
  }

  return (
    <section id="top" className="hero relative isolate overflow-hidden pb-8 pt-20 sm:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(20,10,60,.045)_1px,transparent_1px),linear-gradient(90deg,rgba(20,10,60,.045)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />

      <div className="mx-auto grid max-w-[1280px] grid-cols-1 items-center gap-8 px-4 sm:px-9 lg:grid-cols-[1.15fr_1fr] lg:px-12">
        <div className="min-w-0 text-center lg:text-left">
          <HeroBadge />
          <h1 className="mt-4 font-display text-[clamp(1.75rem,8.4vw,3.75rem)] font-extrabold leading-[1.1] tracking-[-.05em] lg:text-[clamp(2.6rem,4.45vw,3.75rem)]">
            <motion.span {...rise(0.1)} className="block">You're working hard.</motion.span>
            <motion.span {...rise(0.25)} className="block"><motion.span {...shimmer}>Is your career</motion.span></motion.span>
            <motion.span {...rise(0.4)} className="block">
              <span className="relative inline-block">
                <motion.span {...shimmer}>moving forward?</motion.span>
                <svg aria-hidden="true" viewBox="0 0 300 14" className="absolute -bottom-3 right-0 w-3/4">
                  <motion.path d="M2 12 Q150 -5 298 8" fill="none" stroke="#ff8000" strokeWidth="4" strokeLinecap="round"
                    initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, delay: 0.8, ease }} />
                </svg>
              </span>
            </motion.span>
          </h1>
          <motion.p {...rise(0.55)} className="mx-auto mt-6 max-w-lg text-base font-medium sm:text-xl lg:mx-0">Build skills for your next role with a free WhatsApp community for event professionals.</motion.p>

          {/* Feature cards */}
          <ul className="mx-auto my-8 grid max-w-lg grid-cols-3 gap-2 sm:gap-3 lg:mx-0">
            {features.map(([Icon, label, color], i) => (
              <motion.li key={label} {...rise(0.7 + i * 0.12)} className="min-w-0">
                <div className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl border bg-white/80 px-2 py-4 shadow-[0_12px_28px_-16px_rgba(20,10,60,.35)] backdrop-blur transition duration-300 hover:-translate-y-1.5" style={{ borderColor: `${color}33` }}>
                  <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-50 transition-transform duration-300 group-hover:scale-x-100" style={{ background: color }} />
                  <span aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-2xl transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 sm:h-12 sm:w-12" style={{ background: `${color}18`, color }}>
                    <Icon size={24} strokeWidth={1.8} />
                  </span>
                  <p className="mt-3 text-[11px] font-bold leading-tight text-[#140A3C] [text-wrap:balance] sm:text-[13px]">{label}</p>
                </div>
              </motion.li>
            ))}
          </ul>

          {/* Buttons */}
          <motion.div {...rise(1)} className="mx-auto flex max-w-lg flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center lg:mx-0 lg:justify-start">
            <motion.div className="relative flex overflow-hidden rounded-full shadow-[0_16px_34px_-8px_rgba(255,128,0,.7)]" whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }}>
              <Cta className="min-h-[56px] w-full justify-center !rounded-full !bg-[linear-gradient(90deg,#FFB800,#FF8A1A)] !px-8 !text-[#140A3C] ![clip-path:none]" />
              {!reduced && (
                <motion.span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/55 to-transparent"
                  animate={{ x: ['-150%', '450%'] }} transition={{ duration: 1.1, repeat: Infinity, repeatDelay: 2.5 }} />
              )}
            </motion.div>
            <a href="#inside" className="group flex min-h-[56px] items-center justify-center gap-3 rounded-full border border-[#140A3C]/15 bg-white/80 pl-6 pr-2 text-sm font-bold text-[#140A3C] transition-colors duration-300 hover:border-[#6A54F5]">
              Explore the community
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#140A3C] text-white transition-colors group-hover:bg-[#6A54F5]">
                <ArrowDown size={17} aria-hidden="true" className="transition-transform group-hover:translate-y-0.5" />
              </span>
            </a>
          </motion.div>
        </div>
        <PhoneStage />
      </div>
    </section>
  )
}