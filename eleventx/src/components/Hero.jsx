import { useEffect, useState } from 'react'
import { motion, useReducedMotion, useMotionValue, useTransform, useSpring } from 'framer-motion'
import { Mic2, MessagesSquare, Users, TrendingUp, CheckCheck, Lock, Video, ArrowRight, ArrowDown, Sparkles, Wifi, BatteryFull, Signal, ChevronLeft, MoreVertical, Smile } from 'lucide-react'
import { Cta } from './ui'

const ease = [0.22, 1, 0.36, 1]
// icon, label, main colour, light colour
const features = [
  [Mic2, 'Live masterclasses', '#FF3D6E', '#FF8FAB'],
  [MessagesSquare, 'Live Q&A sessions', '#5B45F0', '#9C8CFF'],
  [Users, 'Like-minded peers', '#F27A00', '#FFC14D'],
]
const loop = (duration, delay = 0) => ({ duration, delay, repeat: Infinity, ease: 'easeInOut' })
const tile = (a, b) => ({ background: `linear-gradient(145deg,${b},${a})`, boxShadow: `inset 0 1px 1px rgba(255,255,255,.7), 0 8px 18px -5px ${a}99` })
const ribbons = ['bg-white text-[#140A3C]', 'bg-[#ff8000] text-[#140A3C]', 'bg-[#602866] text-white']
const cutCorner = 'polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)'
const gradientText = 'bg-[linear-gradient(105deg,#002f83_5%,#6A54F5_55%,#602866_100%)] bg-clip-text text-transparent'

/* ---------- Chat ---------- */
function useChatStep(total) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)
  useEffect(() => {
    if (reduced) return
    const t = setTimeout(() => setStep((s) => (s >= total ? 0 : s + 1)), step === total ? 6500 : 1300)
    return () => clearTimeout(t)
  }, [step, total, reduced])
  return reduced ? total : step
}

function Bubble({ show, outgoing, children }) {
  return (
    <motion.div
      initial={false}
      animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 10, scale: 0.94 }}
      transition={{ duration: 0.4, ease }}
      style={{ originX: outgoing ? 1 : 0 }}
      className={`w-fit max-w-[92%] px-3 py-2 text-[11px] font-medium leading-[1.5] shadow-[0_3px_8px_rgba(20,10,60,.08)] sm:text-xs ${outgoing ? 'ml-auto rounded-[14px] rounded-tr-[3px] bg-[#D9F8C8]' : 'rounded-[14px] rounded-tl-[3px] bg-white'}`}
    >
      {children}
    </motion.div>
  )
}

/* ---------- Phone ---------- */
function PhoneMockup() {
  const reduced = useReducedMotion()
  const step = useChatStep(5)

  return (
    <div className="relative mx-auto w-full max-w-[255px] min-[400px]:max-w-[270px] sm:max-w-[290px] lg:max-w-[300px]">
      <div aria-hidden="true" className="absolute -left-[3px] top-[20%] h-12 w-1 rounded-l bg-[#602866]" />
      <div aria-hidden="true" className="absolute -right-[3px] top-[26%] h-16 w-1 rounded-r bg-[#171537]" />

      <div className="relative rounded-[42px] bg-[linear-gradient(145deg,#d9d3ea,#3b2a5c_18%,#140A3C_60%,#8b6bb0)] p-[3px] shadow-[0_40px_70px_-22px_rgba(20,10,60,.55)]">
        <div className="rounded-[39px] bg-[#0c0720] p-[5px]">
          <div className="relative overflow-hidden rounded-[34px] bg-[#F6F1EB]">
            <div className="relative flex h-10 items-center justify-between bg-[#140A3C] px-5 text-[10px] font-semibold text-white">
              <span>9:41</span>
              <span aria-hidden="true" className="absolute left-1/2 top-[9px] h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-black" />
              <span className="flex items-center gap-1"><Signal size={10} /><Wifi size={10} /><BatteryFull size={14} /></span>
            </div>

            <div className="flex items-center gap-2 bg-[#140A3C] px-3 pb-3 pt-1 text-white">
              <ChevronLeft size={17} className="shrink-0" />
              <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-white">
                <img src="/favicon.svg" alt="" className="h-7 w-7 object-contain" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-bold">EleventX Community</p>
                <p className="truncate text-[9px] text-white/75">{step < 5 ? 'typing…' : 'Event professionals · Free to join'}</p>
              </div>
              <Video size={15} className="shrink-0" />
              <MoreVertical size={14} className="shrink-0" />
            </div>

            <div className="space-y-2 px-3 py-3 text-[#140A3C]" style={{ backgroundImage: 'radial-gradient(rgba(20,10,60,.07) 1px, transparent 1px)', backgroundSize: '16px 16px' }}>
              <p className="mx-auto flex w-fit items-center gap-1.5 rounded-lg bg-white/80 px-2 py-1.5 text-[8px] font-semibold">
                <Lock size={9} /> A community for event professionals
              </p>
              <Bubble show={step >= 1}>Welcome to EleventX! 👋</Bubble>
              <Bubble show={step >= 2}>
                <div className="mb-1.5 flex items-center justify-between gap-3 rounded-lg bg-[#FFF0F3] p-2 text-[10px] font-bold text-[#C81E55]">
                  <span className="flex items-center gap-1.5"><Mic2 size={13} /> Live masterclass</span>
                  <span aria-hidden="true" className="flex h-4 items-center gap-[2px]">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <motion.span key={i} className="h-3 w-[2px] rounded-full bg-[#FF3D6E]" animate={reduced ? undefined : { scaleY: [0.3, 1, 0.3] }} transition={loop(0.9, i * 0.12)} />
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
                <div className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white" style={tile('#0E9C8A', '#65E8CE')}><TrendingUp size={17} /></span>
                  <div>
                    <p className="font-bold">Learn. Connect. Grow.</p>
                    <p className="text-[9px] text-[#140A3C]/70">Your next step starts here.</p>
                  </div>
                </div>
              </Bubble>
            </div>

            <div aria-hidden="true" className="flex items-center gap-2 bg-[#F8F7F5] px-3 py-2">
              <span className="flex flex-1 items-center gap-2 rounded-full bg-white px-3 py-2 text-[10px] text-[#140A3C]/50"><Smile size={14} /> Message</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#140A3C] text-white"><ArrowRight size={15} /></span>
            </div>
            <div className="flex justify-center bg-[#F8F7F5] pb-2 pt-1"><span className="h-1 w-20 rounded-full bg-[#140A3C]" /></div>

            {/* Glass shine */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgba(255,255,255,.16),transparent_32%)]" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- Phone stage ---------- */
function PhoneStage() {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const spring = { stiffness: 110, damping: 25 }
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), spring)
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-9, 9]), spring)
  const positions = ['left-0 top-[17%]', 'right-0 top-[45%]', 'left-0 bottom-[20%]']

  const move = (e) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease }}
      onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0) }}
      className="relative isolate mx-auto w-full min-w-0 max-w-[520px] pb-2 pt-4 sm:py-8"
    >
      <motion.div animate={reduced ? undefined : { y: [0, -8, 0] }} transition={loop(6)}>
        <motion.div style={{ rotateX: reduced ? 0 : rotateX, rotateY: reduced ? 0 : rotateY, transformPerspective: 1200 }}>
          <PhoneMockup />
        </motion.div>
      </motion.div>

      {/* Floating brand ribbons: text only, one line each (tablet and desktop) */}
      <div className="hidden sm:contents">
        {features.map(([, label], i) => (
          <motion.div key={label} className={`absolute z-20 ${positions[i]}`}
            initial={reduced ? false : { opacity: 0, x: i === 1 ? 60 : -60 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 + i * 0.2, ease }}>
            <motion.div animate={reduced ? undefined : { y: [0, i % 2 ? 8 : -8, 0] }} transition={loop(4 + i, i * 0.3)}
              className="drop-shadow-[0_12px_14px_rgba(10,5,35,.35)]">
              <div className={`relative overflow-hidden whitespace-nowrap py-3 pl-6 pr-7 text-[13px] font-extrabold tracking-tight [clip-path:polygon(12px_0,100%_0,calc(100%-12px)_100%,0_100%)] ${ribbons[i]}`}>
                <span aria-hidden="true" className="absolute inset-y-0 right-3 w-1.5 -skew-x-[18deg] bg-[#FFB800]" />
                {label}
                {!reduced && (
                  <motion.span aria-hidden="true" className="absolute inset-y-0 left-0 w-8 -skew-x-[20deg] bg-white/35"
                    animate={{ x: [-60, 240] }} transition={{ duration: 1.1, delay: 1.5 + i * 0.5, repeat: Infinity, repeatDelay: 3.5 }} />
                )}
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>

      <p className="relative z-20 mx-auto mt-5 flex w-fit items-center gap-2 rounded-full border border-[#140A3C]/10 bg-white px-5 py-2.5 text-xs font-extrabold shadow-[0_10px_25px_rgba(20,10,60,.12)]">
        <span className="relative flex h-2 w-2">
          <span className="absolute h-full w-full rounded-full bg-[#12B5A0] opacity-50 motion-safe:animate-ping" />
          <span className="relative h-2 w-2 rounded-full bg-[#12B5A0]" />
        </span>
        100% Free Community
      </p>
    </motion.div>
  )
}

/* ---------- Badge ---------- */
function HeroBadge() {
  return (
    <div className="inline-flex max-w-full rounded-full bg-gradient-to-r from-[#FFB800] via-[#FF3D6E] to-[#6A54F5] p-px">
      <div className="flex min-w-0 items-center gap-2 rounded-full bg-white py-1.5 pl-1.5 pr-3 sm:gap-3 sm:pr-4">
        <span className="flex shrink-0 items-center gap-1.5 rounded-full bg-[#140A3C] px-2.5 py-1.5 text-[10px] font-extrabold text-[#FFB800] sm:text-xs">
          <Sparkles size={12} aria-hidden="true" /> FREE
        </span>
        <span className="min-w-0 text-left text-[11px] font-bold leading-snug text-[#602866] sm:text-[13px]">Where Event Professionals Learn, Connect &amp; Grow.</span>
      </div>
    </div>
  )
}

/* ---------- Icon boxes ---------- */
function FeatureCards() {
  const reduced = useReducedMotion()
  return (
    <ul className="mx-auto grid w-full max-w-[540px] grid-cols-3 gap-2 sm:gap-3.5 lg:mx-0">
      {features.map(([Icon, label, a, b], i) => (
        <motion.li key={label} className="min-w-0"
          initial={reduced ? false : { opacity: 0, y: 30, rotateX: -35 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8, delay: 0.45 + i * 0.12, ease }}>
          <motion.div whileHover={reduced ? undefined : { y: -7 }} whileTap={reduced ? undefined : { scale: 0.95 }}
            className="h-full p-[2px]"
            style={{ background: `linear-gradient(160deg,${a},${a}33 45%,${b})`, clipPath: cutCorner }}>
            <div className="flex h-full flex-col items-center justify-center bg-white px-1.5 py-2.5 sm:px-3 sm:py-4" style={{ clipPath: cutCorner }}>
              <span aria-hidden="true" className="hidden h-12 w-12 place-items-center text-white sm:grid" style={{ ...tile(a, b), clipPath: cutCorner }}>
                <Icon className="h-6 w-6" />
              </span>
              <p className="text-center text-[11px] font-extrabold leading-[1.35] sm:mt-3 sm:text-[13px]">{label}</p>
            </div>
          </motion.div>
        </motion.li>
      ))}
    </ul>
  )
}

/* ---------- Hero ---------- */
export default function Hero() {
  const reduced = useReducedMotion()
  const rise = (delay = 0) => ({ initial: reduced ? false : { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } })

  return (
    <section id="top" className="relative isolate w-full overflow-hidden bg-[#FFF8EE] pb-6 pt-20 text-[#140A3C] sm:pb-12 sm:pt-24 lg:pb-14 lg:pt-28">
      {/* Sharp X-inspired shapes in brand colours */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <motion.span className="absolute right-0 top-0 h-full w-full bg-[linear-gradient(160deg,#140A3C,#002f83_55%,#602866)] [clip-path:polygon(0_72%,100%_60%,100%_100%,0_100%)] lg:w-[46%] lg:[clip-path:polygon(28%_0,100%_0,100%_100%,0_100%)]"
          initial={reduced ? false : { opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, ease }} />
        <motion.span className="absolute right-0 top-[58%] h-[14%] w-[45%] bg-[#ff8000] [clip-path:polygon(35%_0,100%_0,65%_100%,0_100%)] lg:right-[34%] lg:top-0 lg:h-[34%] lg:w-[14%]"
          animate={reduced ? undefined : { y: [0, -8, 0] }} transition={loop(6)} />
        <motion.span className="absolute bottom-0 left-0 h-24 w-24 bg-[#FFB800] [clip-path:polygon(0_20%,100%_100%,0_100%)] lg:h-40 lg:w-40"
          animate={reduced ? undefined : { x: [0, 8, 0] }} transition={loop(7)} />
      </div>

      <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 items-center gap-8 px-4 sm:px-8 lg:grid-cols-[1.15fr_1fr] lg:px-12 xl:gap-14">
        <div className="min-w-0 text-center lg:text-left">
          <HeroBadge />

          <h1 className="mt-5 font-display text-[clamp(1.75rem,8vw,3.7rem)] font-extrabold leading-[1.13] tracking-[-0.055em] sm:mt-6 lg:text-[clamp(2.4rem,4.15vw,3.9rem)]">
            <motion.span {...rise(0.1)} className="block">You're working hard.</motion.span>
            <motion.span {...rise(0.2)} className={`block ${gradientText}`}>Is your career</motion.span>
            <motion.span {...rise(0.3)} className="block">
              <span className="relative inline-block pb-3">
                <span className={gradientText}>moving forward?</span>
                <svg aria-hidden="true" viewBox="0 0 320 16" preserveAspectRatio="none" className="absolute bottom-0 right-0 h-[9px] w-[90%] overflow-visible sm:h-3">
                  <motion.path d="M3 12 C90 -2 215 -1 317 8" fill="none" stroke="#ff8000" strokeWidth="3.5" strokeLinecap="round"
                    initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: 0.65, ease }} />
                </svg>
              </span>
            </motion.span>
          </h1>

          <motion.p {...rise(0.4)} className="mx-auto mt-3 max-w-[500px] text-[15px] font-semibold leading-[1.55] sm:mt-5 sm:text-lg lg:mx-0 lg:text-xl">
            Learn, ask and grow in a <strong className="bg-[linear-gradient(transparent_62%,rgba(255,184,0,.5)_62%)] font-extrabold">free WhatsApp community</strong>.
          </motion.p>

          <div className="my-4 sm:my-7"><FeatureCards /></div>

          <motion.div {...rise(0.75)} className="mx-auto flex w-full max-w-[540px] flex-col gap-2.5 sm:flex-row lg:mx-0">
            <motion.div whileTap={reduced ? undefined : { scale: 0.98 }} className="group relative flex min-w-0 overflow-hidden sm:flex-1">
              <Cta className="min-h-[52px] w-full justify-center" />
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[150%] -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent transition-transform duration-700 motion-safe:group-hover:translate-x-[450%]" />
            </motion.div>

            <a href="#inside" style={{ clipPath: cutCorner }} className="group flex min-h-[44px] min-w-0 items-center gap-2 bg-white py-1 pl-5 pr-1 text-[13px] font-extrabold sm:min-h-[52px] sm:flex-1">
              <span className="flex-1 text-center">Explore the community</span>
              <span className="grid h-9 w-9 shrink-0 place-items-center bg-[#140A3C] text-white group-hover:bg-[#602866] sm:h-11 sm:w-11"><ArrowDown size={16} aria-hidden="true" /></span>
            </a>
          </motion.div>
        </div>

        <PhoneStage />
      </div>
    </section>
  )
}