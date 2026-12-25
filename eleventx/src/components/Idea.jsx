import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Quote } from 'lucide-react'
import { Section, Label, H2 } from './ui'

const PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85', alt: 'People sharing a conversation together' },
  { src: 'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=700&q=85', alt: 'Friends exchanging ideas around a table' },
]

export default function Idea() {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  const [swapped, setSwapped] = useState(false)
  const [burst, setBurst] = useState(0)
  const main = PHOTOS[swapped ? 1 : 0]
  const small = PHOTOS[swapped ? 0 : 1]

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); io.disconnect() }
    }, { threshold: 0.15 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const move = e => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    ref.current.style.setProperty('--mx', (e.clientX - r.left) / r.width - 0.5)
    ref.current.style.setProperty('--my', (e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => ['--mx', '--my'].forEach(v => ref.current.style.setProperty(v, 0))

  return (
    <Section id="idea" className="relative overflow-hidden bg-[#F7F5EF] text-ink">
      <style>{css}</style>
      <div ref={ref} onPointerMove={move} onPointerLeave={reset} className={`ed mx-auto max-w-7xl ${visible ? 'ed-on' : ''}`}>
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div className="min-w-0">
            <div className="ed-up mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-ink/50" />
              <Label>The big idea</Label>
              <span className="h-2 w-2 rounded-full bg-marigold" />
            </div>

            <div className="ed-up" style={{ transitionDelay: '.12s' }}>
              <H2 className="!text-[clamp(1.9rem,8.5vw,3rem)] !leading-[1.12] !tracking-[-0.04em] lg:!text-[clamp(2.5rem,4.5vw,4.4rem)] lg:!leading-[1.08]">
                What if you didn't have to figure out your career{' '}
                <span className="relative inline-block font-serif font-normal italic">
                  <span className="relative z-10">alone?</span>
                  <span className="ed-mark bg-marigold/80" />
                  <svg aria-hidden="true" viewBox="0 0 250 24" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-4 w-full overflow-visible">
                    <path className="ed-draw" pathLength="1" d="M3 16 Q100 -5 247 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </span>
              </H2>
            </div>

            <div className="ed-up mt-6 flex max-w-lg items-start gap-3 sm:mt-7 sm:gap-4" style={{ transitionDelay: '.3s' }}>
              <Quote size={25} strokeWidth={1.5} className="mt-1 shrink-0 rotate-180 text-ink/35" />
              <p className="text-[15px] leading-[1.8] text-ink/70 sm:text-lg">
                Bring a question from your last event. Hear how someone who’s been there handled it.
              </p>
            </div>
          </div>

          <div className="ed-up relative mx-auto w-full max-w-[500px]">
            <div className="relative aspect-square w-full">
              <div className="ed-layer absolute right-0 top-[9%] h-[78%] w-[78%] rotate-6 rounded-[45%_45%_12%_12%] bg-[#EAE3D5]" style={{ '--depth': -20 }} />

              <div className="ed-layer absolute right-[5%] top-[3%] h-[83%] w-[76%]" style={{ '--depth': 10 }}>
                <div className="ed-frame ed-reveal h-full w-full rotate-[3deg] rounded-[45%_45%_20px_20px/38%_38%_20px_20px]">
                  <img key={main.src} src={main.src} alt={main.alt} className="ed-photo" />
                </div>
              </div>

              <div className="ed-layer absolute bottom-[1%] left-[1%] z-10 h-[48%] w-[47%]" style={{ '--depth': 30 }}>
                <button type="button" onClick={() => setSwapped(s => !s)} aria-label="Swap the two photos" className="ed-frame ed-float block h-full w-full rounded-2xl">
                  <img key={small.src} src={small.src} alt={small.alt} className="ed-photo" />
                </button>
              </div>

              <span className="ed-chip left-0 top-[8%]" style={{ '--depth': 45 }}>Got a question?</span>
              <span className="ed-chip right-0 top-[48%]" style={{ '--depth': -35, animationDelay: '-2.5s' }}>Been there.</span>

              <div className="ed-layer absolute bottom-[4%] right-[3%] z-20" style={{ '--depth': 40 }}>
                <button type="button" aria-label="Swap the two photos" className="ed-stamp bg-marigold"
                  onClick={() => { setSwapped(v => !v); setBurst(n => n + 1) }}>
                  <i className="ed-halo" />
                  <i className="ed-dots" />
                  <i className="ed-orbit" />
                  {burst > 0 && (
                    <span key={burst} className="ed-burst" aria-hidden="true">
                      {Array.from({ length: 12 }, (_, n) => <i key={n} style={{ '--a': `${n * 30}deg` }} />)}
                    </span>
                  )}
                  <i className="ed-pulse" /><i className="ed-pulse ed-pulse2" />
                  <svg viewBox="0 0 100 100" className="ed-ring">
                    <defs>
                      <path id="ed-path" d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0" />
                    </defs>
                    {/* textLength spreads the words evenly around the circle */}
                    <text fill="currentColor" fontSize="12.5" fontWeight="900">
                      <textPath href="#ed-path" textLength="231" lengthAdjust="spacing">ELEVENT X • ELEVENT X •</textPath>
                    </text>
                  </svg>
                  <span className="ed-core">
                    <ArrowUpRight className="ed-arrow" strokeWidth={1.8} />
                    <ArrowUpRight className="ed-arrow ed-arrow2" strokeWidth={1.8} />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center gap-4 lg:mt-12">
          <div className="ed-rule h-px flex-1 bg-ink/15" />
          <span className="ed-gem h-2 w-2 bg-marigold" />
          <div className="ed-rule h-px flex-1 bg-ink/15" />
        </div>
      </div>
    </Section>
  )
}

const css = `
.ed-up{opacity:0;transform:translateY(34px);filter:blur(6px);transition:opacity 1s,transform 1s cubic-bezier(.22,1,.36,1),filter 1s}
.ed-on .ed-up{opacity:1;transform:none;filter:none}
.ed-mark{position:absolute;left:0;bottom:8%;height:36%;width:100%;rotate:-2deg;transform:scaleX(0);transform-origin:left;transition:transform .8s .9s cubic-bezier(.7,0,.2,1)}
.ed-on .ed-mark{transform:scaleX(1)}
.ed-draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.2s 1.4s}
.ed-on .ed-draw{stroke-dashoffset:0}
.ed-layer,.ed-chip{translate:calc(var(--mx,0) * var(--depth) * 1px) calc(var(--my,0) * var(--depth) * 1px);transition:translate .6s cubic-bezier(.22,1,.36,1)}
.ed-frame{overflow:hidden;border:clamp(4px,1.4vw,7px) solid #fff;padding:0;background:#fff;box-shadow:0 18px 45px rgb(0 0 0/.15)}
.ed-reveal{clip-path:inset(100% -20% -20% -20%);transition:clip-path 1.4s .3s cubic-bezier(.7,0,.2,1)}
.ed-on .ed-reveal{clip-path:inset(-20%)}
.ed-photo{width:100%;height:100%;object-fit:cover;animation:ed-swap .8s cubic-bezier(.22,1,.36,1);transition:scale .9s}
.ed-float{cursor:pointer;animation:ed-float 6s ease-in-out infinite}
.ed-chip{position:absolute;z-index:20;white-space:nowrap;padding:clamp(.35rem,1.6vw,.55rem) clamp(.7rem,3vw,1rem);border-radius:99px;background:#fff;font-size:clamp(.72rem,3.2vw,.85rem);font-weight:700;box-shadow:0 10px 25px rgb(0 0 0/.13);animation:ed-bob 5s ease-in-out infinite}
.ed-stamp{isolation:isolate;border:0;padding:0;cursor:pointer;color:#1c1b3a;position:relative;display:grid;place-items:center;width:clamp(88px,25vw,128px);aspect-ratio:1;-webkit-tap-highlight-color:transparent;touch-action:manipulation;border-radius:50%;box-shadow:0 14px 30px rgb(190 120 0/.35);transition:scale .5s cubic-bezier(.2,1.6,.4,1)}
.ed-ring{position:absolute;inset:0;width:100%;height:100%;animation:ed-spin 16s linear infinite;transition:rotate .9s cubic-bezier(.22,1,.36,1)}
.ed-core{background:#1c1b3a;color:#fff;box-shadow:0 0 0 4px rgb(255 255 255/.55);position:relative;overflow:hidden;display:grid;place-items:center;width:41%;aspect-ratio:1;border-radius:50%;border:1px solid currentColor;transition:background .35s,color .35s}
.ed-stamp:active{scale:.94}
.ed-stamp:focus-visible{outline:3px solid #1c1b3a;outline-offset:16px}
.ed-halo{position:absolute;inset:-7px;z-index:-2;border-radius:50%;background:conic-gradient(#f5a623,#fff3c4,#ff6a3d,#f5a623,#fff3c4,#f5a623);filter:blur(7px);animation:ed-spin 3s linear infinite}
.ed-stamp::before{content:'';position:absolute;inset:0;z-index:-1;border-radius:50%;background:radial-gradient(circle at 30% 25%,#ffd873,#f7a81c 65%,#e58e00)}
.ed-dots{position:absolute;inset:-11%;border-radius:50%;border:2px dotted #e79a12;animation:ed-spin 20s linear infinite reverse}
.ed-orbit{position:absolute;inset:-11%;animation:ed-spin 4s linear infinite}
.ed-orbit::after{content:'';position:absolute;top:-4px;left:calc(50% - 5px);width:11px;height:11px;border-radius:50%;background:#1c1b3a;box-shadow:0 0 0 3px #fff}
.ed-burst i{position:absolute;left:calc(50% - 3px);top:calc(50% - 8px);width:6px;height:16px;border-radius:6px;background:#f5a623;opacity:0;animation:ed-burst .8s ease-out}
.ed-burst i:nth-child(even){background:#1c1b3a}
.ed-arrow{position:absolute;width:54%;height:54%;transition:translate .45s cubic-bezier(.6,0,.2,1)}
.ed-arrow2{translate:-200% 200%}
.ed-pulse{position:absolute;inset:0;border-radius:50%;border:1.5px solid #f5a623;animation:ed-pulse 3s ease-out infinite}
.ed-pulse2{animation-delay:1.5s}
.ed-rule{transform:scaleX(0);transition:transform 1.5s .6s}
.ed-on .ed-rule{transform:none}
.ed-gem{animation:ed-spin 6s linear infinite}
@media (hover:hover){
  .ed-frame:hover .ed-photo{scale:1.07}
  .ed-stamp:hover{scale:1.15}
  .ed-stamp:hover .ed-ring{rotate:180deg}
  .ed-stamp:hover .ed-core{background:#fff;color:#1c1b3a}
  .ed-stamp:hover .ed-arrow{translate:200% -200%}
  .ed-stamp:hover .ed-arrow2{translate:0 0}
}
@media (max-width:640px){
  .ed-up{filter:none}
  .ed-burst i{animation-name:ed-burst-small}
}
@keyframes ed-burst-small{from{opacity:1;transform:rotate(var(--a)) translateY(-40px)}to{opacity:0;transform:rotate(var(--a)) translateY(-70px) scaleY(.3)}}
@keyframes ed-burst{from{opacity:1;transform:rotate(var(--a)) translateY(-55px)}to{opacity:0;transform:rotate(var(--a)) translateY(-110px) scaleY(.3)}}
@keyframes ed-spin{to{transform:rotate(360deg)}}
@keyframes ed-float{0%,100%{transform:rotate(-5deg)}50%{transform:translateY(-10px) rotate(-2deg)}}
@keyframes ed-bob{50%{transform:translateY(-9px)}}
@keyframes ed-swap{from{opacity:0;transform:scale(1.25)}}
@keyframes ed-pulse{from{opacity:.8}to{opacity:0;transform:scale(1.55)}}
@media (prefers-reduced-motion:reduce){
  .ed *{animation:none!important;transition:none!important}
  .ed-pulse,.ed-burst{display:none}
}
`