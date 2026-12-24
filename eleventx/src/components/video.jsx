import { useEffect, useRef, useState } from 'react'
import { Play } from 'lucide-react'

// Put your 4 YouTube video IDs here (for Shorts: the part after "/shorts/")
const videos = [
  { id: '', title: 'Live masterclasses' },
  { id: '', title: 'Live Q&A sessions' },
  { id: '', title: 'Like-minded people' },
  { id: '', title: 'Career growth' },
]

function Card({ id, title, playing, onPlay, copy }) {
  return (
    <li aria-hidden={copy || undefined} className={`group relative w-[62%] shrink-0 sm:w-[40%] md:w-auto ${copy ? 'md:hidden' : ''} aspect-[9/16] overflow-hidden rounded-3xl border-4 border-white bg-gradient-to-br from-[#2A1A6E] to-[#140A3C] shadow-[0_18px_40px_-18px_rgba(20,10,60,0.55)] ring-1 ring-[#6A54F5]/30 transition duration-300 motion-safe:hover:-translate-y-2 hover:ring-2 hover:ring-[#FFB800]`}>
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={onPlay}
          tabIndex={copy ? -1 : undefined}
          disabled={!id}
          aria-label={`Play ${title}`}
          className="relative block h-full w-full focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-[#FFB800]"
        >
          {id && (
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 motion-safe:group-hover:scale-105"
            />
          )}
          <span className="absolute inset-0 bg-gradient-to-t from-[#140A3C]/90 via-[#140A3C]/10 to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-gradient-to-br from-[#FFB800] to-[#FF8A1A] pl-1 text-[#140A3C] shadow-lg ring-8 ring-white/15 transition motion-safe:group-hover:scale-110 lg:h-16 lg:w-16">
            <Play size={24} fill="currentColor" />
          </span>
          <span className="absolute inset-x-0 bottom-0 p-3 text-center text-sm font-bold leading-snug text-white sm:p-4 sm:text-base lg:text-lg">
            {title}
          </span>
        </button>
      )}
    </li>
  )
}

export default function Video() {
  const [active, setActive] = useState(null) // only one video plays at a time
  const track = useRef(null)
  const pausedUntil = useRef(0)

  // Mobile only: keep the reels moving right to left
  useEffect(() => {
    if (active !== null) return
    const el = track.current
    const mobile = window.matchMedia('(max-width: 767px)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame
    let last = performance.now()
    let pos = el.scrollLeft

    const tick = (now) => {
      const passed = Math.min(now - last, 50)
      last = now
      const loop = el.children[videos.length].offsetLeft - el.children[0].offsetLeft
      if (mobile.matches && !calm.matches && loop > 0 && now > pausedUntil.current) {
        pos = (pos + passed * 0.04) % loop // 0.04 = speed
        el.scrollLeft = pos
      } else {
        pos = el.scrollLeft
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active])

  const hold = () => (pausedUntil.current = Infinity)
  const release = () => (pausedUntil.current = performance.now() + 1500)

  return (
    <section id="videos" className="py-12 sm:py-16 lg:flex lg:min-h-screen lg:items-center lg:py-8">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-9">
        <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-[#140A3C] sm:text-5xl">
          Watch and learn
        </h2>
        {/* On desktop the width follows screen height, so all 4 reels fit in one screen */}
        <ul
          ref={track}
          onTouchStart={hold}
          onTouchEnd={release}
          onTouchCancel={release}
          className="relative mx-auto mt-8 flex gap-3 overflow-x-auto pb-3 [scrollbar-width:none] sm:gap-4 md:grid md:grid-cols-4 md:overflow-visible lg:max-w-[max(640px,min(1110px,calc((100vh_-_200px)*2.2)))] lg:gap-5 [&::-webkit-scrollbar]:hidden"
        >
          {[...videos, ...videos].map((v, i) => (
            <Card key={i} {...v} copy={i >= videos.length} playing={active === i} onPlay={() => setActive(i)} />
          ))}
        </ul>
      </div>
    </section>
  )
}