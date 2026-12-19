import { useRef, useState, useEffect, useCallback } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Play, ChevronLeft, ChevronRight, X } from 'lucide-react'

import { Section, H2, Reveal } from './ui'

/* =========================================
   1. APNI YOUTUBE SHORTS IDs YAHAN DAALEIN
   (URL: youtube.com/shorts/XXXXXXXXXXX  -> XXXXXXXXXXX)
   Optional: poster ke liye { id, poster: '/img.jpg' } bhi de sakte hain.
========================================= */

const VIDEOS = [
  { id: 'YOUR_VIDEO_ID_1' },
  { id: 'YOUR_VIDEO_ID_2' },
  { id: 'YOUR_VIDEO_ID_3' },
  { id: 'YOUR_VIDEO_ID_4' },
]

const AUTOPLAY_DELAY = 3000 // har slide kitne ms baad badle (3000 = 3 sec)
const AUTOPLAY_MAX_WIDTH = 1024 // is width se neeche hi auto-slide chalega

const TITLE = 'EleventX intro video'
const ACCENTS = ['#FF9718', '#854278', '#223B63', '#FF9718']
const isValidId = (id) => /^[a-zA-Z0-9_-]{11}$/.test(id)

/* ---- Carousel helpers: card ko slider ke center me laane ke liye ---- */

const cardsOf = (slider) => Array.from(slider.querySelectorAll('[data-card]'))

// scrollLeft ki wo value jis par card bilkul center me aayega
const centerLeft = (slider, card) => {
  const s = slider.getBoundingClientRect()
  const c = card.getBoundingClientRect()
  return slider.scrollLeft + (c.left + c.width / 2) - (s.left + s.width / 2)
}

// Abhi kaun sa card center ke sabse paas hai
const nearestIndex = (slider) => {
  let best = 0
  let bestDist = Infinity
  cardsOf(slider).forEach((card, i) => {
    const dist = Math.abs(centerLeft(slider, card) - slider.scrollLeft)
    if (dist < bestDist) {
      bestDist = dist
      best = i
    }
  })
  return best
}

/* =========================================
   REEL CARD
========================================= */

function ReelCard({ video, index, playing, onPlay, onClose }) {
  const [imgError, setImgError] = useState(false)

  const valid = isValidId(video.id)
  const accent = ACCENTS[index % ACCENTS.length]
  const thumb =
    video.poster || (valid ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` : '')
  const embed = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1`

  return (
    <article className="relative aspect-[9/16] w-full overflow-hidden rounded-3xl border border-[#223B63]/10 bg-[#F3F1F8] shadow-[0_8px_30px_rgba(34,59,99,0.08)] transition-shadow duration-300 hover:shadow-[0_15px_40px_rgba(34,59,99,0.16)]">
      {playing && valid ? (
        <>
          <iframe
            src={embed}
            title={`${TITLE} ${index + 1}`}
            className="absolute inset-0 h-full w-full border-0"
            allow="autoplay; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="absolute right-2 top-2 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/95 text-[#223B63] shadow-lg transition-colors hover:bg-[#FF9718]"
          >
            <X size={19} />
          </button>
        </>
      ) : (
        <button
          type="button"
          onClick={onPlay}
          disabled={!valid}
          aria-label={`Play ${TITLE} ${index + 1}`}
          className="group absolute inset-0 h-full w-full outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-[#FF9718] disabled:cursor-default"
        >
          {/* Fallback background (jab thumbnail na ho) */}
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 15% 15%, ${accent}40, transparent 55%), linear-gradient(145deg, #fff, #F3F1F8)`,
            }}
          />

          {thumb && !imgError && (
            <>
              <img
                src={thumb}
                alt=""
                loading="lazy"
                onError={() => setImgError(true)}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#223B63]/60 via-transparent to-transparent"
              />
            </>
          )}

          {/* Play button */}
          <span className="absolute inset-0 grid place-items-center">
            <span className="grid h-[68px] w-[68px] place-items-center rounded-full bg-white/90 shadow-[0_12px_35px_rgba(34,59,99,0.25)] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-active:scale-95 sm:h-[74px] sm:w-[74px]">
              <Play
                className="ml-1 h-7 w-7"
                fill={accent}
                color={accent}
                strokeWidth={0}
                aria-hidden="true"
              />
            </span>
          </span>

          {/* Label */}
          <span className="absolute inset-x-3 bottom-3 flex items-center gap-2 rounded-2xl bg-white/90 px-3 py-3 text-xs font-bold text-[#223B63] shadow-lg backdrop-blur-md">
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ background: accent }}
            />
            Tap to watch
          </span>
        </button>
      )}
    </article>
  )
}

/* =========================================
   MAIN SECTION
========================================= */

export default function VideoIntro() {
  const reduce = useReducedMotion()
  const sliderRef = useRef(null)
  const resumeRef = useRef(null)

  const [paused, setPaused] = useState(false)
  const [playing, setPlaying] = useState(null)
  const [active, setActive] = useState(0)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(true)

  const behavior = reduce ? 'auto' : 'smooth'

  /* Dots + arrows update (rAF se, taaki scroll smooth rahe) */
  const update = useCallback(() => {
    const slider = sliderRef.current
    if (!slider) return
    const i = nearestIndex(slider)
    setActive(i)
    setCanPrev(i > 0)
    setCanNext(i < VIDEOS.length - 1)
  }, [])

  useEffect(() => {
    const slider = sliderRef.current
    if (!slider) return

    // Shuru me pehla video center me
    const first = cardsOf(slider)[0]
    if (first && window.innerWidth < AUTOPLAY_MAX_WIDTH) {
      slider.scrollTo({ left: centerLeft(slider, first), behavior: 'auto' })
    }
    update()

    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    slider.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      slider.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [update])

  /* i-th video ko center me lao */
  const goTo = useCallback(
    (i) => {
      const slider = sliderRef.current
      const card = slider && cardsOf(slider)[i]
      if (!card) return
      slider.scrollTo({ left: centerLeft(slider, card), behavior })
    },
    [behavior]
  )

  const move = (dir) => {
    const slider = sliderRef.current
    if (!slider) return
    const next = Math.min(VIDEOS.length - 1, Math.max(0, nearestIndex(slider) + dir))
    goTo(next)
  }

  /* Auto-slide: har video center me aake AUTOPLAY_DELAY tak ruke, phir agla */
  useEffect(() => {
    if (reduce || playing !== null || paused) return

    const timer = setInterval(() => {
      const slider = sliderRef.current
      if (!slider || window.innerWidth >= AUTOPLAY_MAX_WIDTH) return
      const i = nearestIndex(slider)
      goTo(i >= VIDEOS.length - 1 ? 0 : i + 1)
    }, AUTOPLAY_DELAY)

    return () => clearInterval(timer)
  }, [reduce, playing, paused, goTo])

  /* User touch kare to autoplay ruk jaye, chhodne ke 4 sec baad chalu */
  const pause = () => {
    clearTimeout(resumeRef.current)
    setPaused(true)
  }
  const resume = () => {
    clearTimeout(resumeRef.current)
    resumeRef.current = setTimeout(() => setPaused(false), 4000)
  }

  useEffect(() => () => clearTimeout(resumeRef.current), [])

  return (
    <Section>
      <div className="relative mx-auto w-full min-w-0 max-w-7xl">
        {/* Heading */}
        <Reveal className="mx-auto max-w-4xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FF9718]/30 bg-white px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#223B63] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#FF9718]" aria-hidden="true" />
            Watch the intro
          </span>

          <H2 className="mx-auto mt-5 !text-[clamp(1.9rem,5vw,4rem)] !leading-[1.12] !tracking-[-0.04em] !text-[#223B63] sm:mt-7">
            See what{' '}
            <span className="bg-gradient-to-r from-[#854278] to-[#B95E15] bg-clip-text text-transparent">
              EleventX
            </span>{' '}
            is all about
          </H2>

          <motion.div
            initial={{ scaleX: reduce ? 1 : 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mx-auto mt-6 h-[3px] w-24 rounded-full bg-gradient-to-r from-[#FF9718] to-[#854278]"
          />
        </Reveal>

        {/* Reels: mobile = swipe slider, desktop (lg) = 4 column grid */}
        <div className="mt-8 sm:mt-12">
          <div
            ref={sliderRef}
            onTouchStart={pause}
            onTouchEnd={resume}
            onTouchCancel={resume}
            onMouseEnter={pause}
            onMouseLeave={resume}
            className="
              flex w-full snap-x snap-mandatory items-start gap-4
              overflow-x-auto overscroll-x-contain pb-6
              [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
              sm:gap-5
              lg:grid lg:grid-cols-4 lg:overflow-visible lg:gap-6
            "
          >
            <span
              aria-hidden="true"
              className="-mr-4 shrink-0 basis-[10%] min-[480px]:basis-[22%] sm:-mr-5 sm:basis-[29%] md:basis-[34%] lg:hidden"
            />
            {VIDEOS.map((video, i) => (
              <motion.div
                key={`${video.id}-${i}`}
                data-card
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="min-w-0 shrink-0 basis-[80%] snap-center snap-always min-[480px]:basis-[56%] sm:basis-[42%] md:basis-[32%] lg:w-full"
              >
                <ReelCard
                  video={video}
                  index={i}
                  playing={playing === i}
                  onPlay={() => {
                    setPlaying(i)
                    goTo(i)
                  }}
                  onClose={() => setPlaying(null)}
                />
              </motion.div>
            ))}
            <span
              aria-hidden="true"
              className="-ml-4 shrink-0 basis-[10%] min-[480px]:basis-[22%] sm:-ml-5 sm:basis-[29%] md:basis-[34%] lg:hidden"
            />
          </div>

          {/* Controls (sirf mobile/tablet par) */}
          <div className="mt-1 flex items-center justify-center gap-5 lg:hidden">
            <button
              type="button"
              onClick={() => move(-1)}
              disabled={!canPrev}
              aria-label="Previous video"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#223B63]/10 bg-white text-[#223B63] shadow-sm transition-colors hover:border-[#FF9718] hover:bg-[#FF9718] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#223B63]/10 disabled:hover:bg-white"
            >
              <ChevronLeft size={21} />
            </button>

            <div className="flex items-center">
              {VIDEOS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Go to video ${i + 1}`}
                  aria-current={active === i ? 'true' : undefined}
                  className="grid h-9 place-items-center px-1"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      active === i ? 'w-6 bg-[#FF9718]' : 'w-2 bg-[#DCE1E9]'
                    }`}
                  />
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => move(1)}
              disabled={!canNext}
              aria-label="Next video"
              className="grid h-11 w-11 place-items-center rounded-full border border-[#223B63]/10 bg-white text-[#223B63] shadow-sm transition-colors hover:border-[#FF9718] hover:bg-[#FF9718] disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-[#223B63]/10 disabled:hover:bg-white"
            >
              <ChevronRight size={21} />
            </button>
          </div>
        </div>
      </div>
    </Section>
  )
}