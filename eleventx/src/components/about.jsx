import { motion, MotionConfig, useReducedMotion } from 'framer-motion'
import { MessageCircle, Mic, Users } from 'lucide-react'
import { Cta } from './ui'

const list = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const perks = [
  { Icon: Mic, text: 'Live masterclasses', note: 'Learn from experienced professionals', tone: 'from-[#6A54F5] to-[#9B6BFF]' },
  { Icon: MessageCircle, text: 'Career questions', note: 'Ask what you really want to know', tone: 'from-[#FF3D6E] to-[#FF7A8A]' },
  { Icon: Users, text: 'Industry network', note: 'Connect with people who get events', tone: 'from-[#FF8A1A] to-[#FFB800]' },
]

const badges = [
  { Icon: Mic, label: 'Live masterclass', pos: '-left-3 top-[34%] sm:-left-10', delay: 0 },
  { Icon: MessageCircle, label: 'Career Q&A', pos: '-right-3 top-[62%] sm:-right-10', delay: 1 },
  { Icon: Users, label: 'Free community', pos: 'left-2 -bottom-4 sm:left-4', delay: 2 },
]

const dots = [
  ['8%', '12%', 10, 0], ['88%', '8%', 7, 1], ['46%', '4%', 6, 2], ['94%', '46%', 12, 0.5],
  ['4%', '58%', 8, 1.5], ['52%', '92%', 10, 2.5], ['78%', '82%', 6, 0.8], ['22%', '88%', 7, 1.8],
]

export default function AboutUs() {
  const calm = useReducedMotion()
  const loop = (animate, duration, delay = 0) =>
    calm ? {} : { animate, transition: { duration, delay, repeat: Infinity, ease: 'easeInOut' } }

  return (
    <MotionConfig reducedMotion="user">
      <section id="about-us" className="relative scroll-mt-20 overflow-hidden py-12 sm:py-20">
        {/* rising particles */}
        {dots.map(([left, top, size, delay]) => (
          <motion.span key={left + top} aria-hidden="true" style={{ left, top, width: size, height: size }}
            {...loop({ y: [0, -28, 0], opacity: [0.25, 0.9, 0.25], scale: [1, 1.4, 1] }, 4, delay)}
            className="absolute hidden rounded-full bg-gradient-to-br from-[#6A54F5] to-[#FF3D6E] opacity-40 sm:block" />
        ))}

        {/* drifting background glows */}
        <motion.div aria-hidden="true" {...loop({ x: [0, 60, 0], y: [0, 40, 0] }, 12)}
          className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#6A54F5]/20 blur-3xl" />
        <motion.div aria-hidden="true" {...loop({ x: [0, -50, 0], y: [0, -40, 0] }, 14)}
          className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#FFB800]/25 blur-3xl" />

        <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 px-6 sm:gap-16 sm:px-9 lg:grid-cols-[.85fr_1.15fr]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative mx-auto w-full max-w-[270px] min-[400px]:max-w-[300px] sm:max-w-[400px]"
          >
            {[0, 1.5].map((delay) => (
              <motion.span key={delay} aria-hidden="true" {...loop({ scale: [1, 1.14], opacity: [0.6, 0] }, 3, delay)}
                className="absolute inset-0 rounded-b-[32px] rounded-t-full border-2 border-[#6A54F5] opacity-0" />
            ))}
            <motion.div aria-hidden="true" {...loop({ rotate: [-6, 4, -6] }, 8)}
              className="absolute inset-0 -rotate-6 rounded-b-[32px] rounded-t-full bg-gradient-to-br from-[#6A54F5] via-[#FF3D6E] to-[#FFB800]" />
            <img src="/Neraj1.jpeg" alt="Man in a black sweater with arms crossed" loading="lazy"
              className="relative aspect-[4/5] w-full rounded-b-[32px] rounded-t-full border-4 border-white object-cover object-top shadow-2xl" />

            <motion.div aria-hidden="true" className="absolute -inset-3 sm:-inset-6"
              {...(calm ? {} : { animate: { rotate: 360 }, transition: { duration: 18, repeat: Infinity, ease: 'linear' } })}>
              <span className="absolute left-1/2 top-0 h-4 w-4 rounded-full bg-[#FFB800] shadow-[0_0_16px_#FFB800]" />
              <span className="absolute bottom-0 left-1/2 h-3 w-3 rounded-full bg-[#FF3D6E] shadow-[0_0_14px_#FF3D6E]" />
            </motion.div>

            {badges.map(({ Icon, label, pos, delay }) => (
              <motion.div key={label} {...loop({ y: [0, -12, 0] }, 3.5, delay)}
                className={`absolute ${pos} flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white/95 py-1 pl-1 pr-3 text-[11px] sm:gap-2 sm:py-2 sm:pl-2 sm:pr-4 font-bold text-[#140A3C] shadow-xl backdrop-blur sm:text-sm`}>
                <span className="grid h-6 w-6 place-items-center sm:h-8 sm:w-8 rounded-full bg-gradient-to-br from-[#FFB800] to-[#FF8A1A]">
                  <Icon size={16} />
                </span>
                {label}
              </motion.div>
            ))}
          </motion.div>

          <motion.div variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}
            className="mx-auto w-full max-w-[640px] text-left text-[#140A3C]">
            <motion.h2 variants={item} className="font-display text-[32px] font-extrabold leading-tight tracking-tight sm:text-5xl">
              <motion.span {...loop({ backgroundPosition: ['0% 50%', '200% 50%'] }, 6)}
                className="inline-block bg-[linear-gradient(90deg,#140A3C,#6A54F5,#FF3D6E,#6A54F5,#140A3C)] bg-[length:200%_100%] bg-clip-text text-transparent">
                About EleventX
              </motion.span>
            </motion.h2>
            <motion.p variants={item} className="mt-2 text-[17px] font-bold leading-snug text-[#602866] sm:text-lg">
              The Career Growth Community for Event Professionals
            </motion.p>
            <motion.p variants={item} className="mt-5 text-[15px] leading-7 sm:text-base">
              You work hard. You handle pressure. You deliver events.{' '}
              <motion.strong
                initial={{ backgroundSize: '0% 40%' }}
                whileInView={{ backgroundSize: '100% 40%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.8 }}
                className="bg-gradient-to-r from-[#FFB800]/60 to-[#FF8A1A]/60 bg-left-bottom bg-no-repeat [box-decoration-break:clone]"
              >
                But is your career growing at the same speed?
              </motion.strong>
            </motion.p>
            <motion.p variants={item} className="mt-4 text-[15px] leading-7 text-[#140A3C]/75 sm:text-base">
              If you are an early or mid-career event professional who wants to become more skilled, visible, confident and valuable, EleventX is built for you.
            </motion.p>
            <motion.p variants={item} className="mt-4 text-[15px] leading-7 text-[#140A3C]/75 sm:text-base">
              A free community where you can learn from experienced professionals who understand the event industry.
            </motion.p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-3">
              {perks.map(({ Icon, text, note, tone }) => (
                <motion.li key={text} variants={item} whileHover={{ y: -6 }} whileTap={{ scale: 0.98 }}
                  className="relative flex items-center gap-4 overflow-hidden rounded-2xl border border-[#6A54F5]/15 bg-white p-4 shadow-[0_14px_30px_-18px_rgba(20,10,60,0.4)] sm:flex-col sm:items-start sm:gap-3">
                  <span aria-hidden="true" className={`absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b sm:inset-x-0 sm:bottom-auto sm:h-1.5 sm:w-auto sm:bg-gradient-to-r ${tone}`} />
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-md ${tone}`}>
                    <Icon size={22} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[15px] font-extrabold leading-tight">{text}</span>
                    <span className="mt-1 block text-[13px] leading-snug text-[#140A3C]/65">{note}</span>
                  </span>
                </motion.li>
              ))}
            </ul>

            <motion.div variants={item} className="mt-7 flex justify-start">
              <motion.div {...loop({ scale: [1, 1.05, 1] }, 2)} className="relative w-full overflow-hidden rounded-full sm:w-auto">
                <Cta className="min-h-[56px] !w-full sm:!w-auto justify-center !rounded-full !bg-[linear-gradient(90deg,#FFB800,#FF8A1A)] !px-8 !text-[#140A3C] ![clip-path:none]" />
                {!calm && (
                  <motion.span aria-hidden="true" initial={{ x: '-150%' }} animate={{ x: '450%' }}
                    transition={{ duration: 1.4, repeat: Infinity, repeatDelay: 1.2 }}
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/4 -skew-x-12 bg-white/50 blur-sm" />
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}