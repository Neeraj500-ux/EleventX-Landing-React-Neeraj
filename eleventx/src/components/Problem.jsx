import { useEffect, useRef, useState } from 'react'
import { Section, Label, H2 } from './ui'
import { Check } from 'lucide-react'

const LINES = [
  'You deliver the event, but someone else gets the credit.',
  'You can run a show, but you’re unsure which skill to build next.',
  'You’re ready for more responsibility. How do you ask for it?',
]

export default function Problem() {
  const stage = useRef(null)
  const [live, setLive] = useState(false)
  const [active, setActive] = useState(0)
  const [hold, setHold] = useState(false)
  const [picked, setPicked] = useState([])

  // Lights on only while the section is visible
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.15 })
    io.observe(stage.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!live || hold) return
    const t = setInterval(() => setActive(a => (a + 1) % LINES.length), 3000)
    return () => clearInterval(t)
  }, [live, hold])

  const follow = e => {
    const r = stage.current.getBoundingClientRect()
    stage.current.style.setProperty('--x', `${e.clientX - r.left}px`)
    stage.current.style.setProperty('--y', `${e.clientY - r.top}px`)
  }

  const toggle = i =>
    setPicked(p => (p.includes(i) ? p.filter(x => x !== i) : [...p, i]))

  return (
    <Section id="problem">
      <style>{css}</style>
      <div ref={stage} onPointerMove={follow} className={`rk ${live ? 'rk-live' : ''}`}>
        <i className="rk-beam rk-b1" /><i className="rk-beam rk-b2" /><i className="rk-beam rk-b3" />
        <div className="rk-glow" />
        {Array.from({ length: 18 }, (_, i) => (
          <i key={i} className="rk-spark" style={{ left: `${(i * 37) % 100}%`, animationDelay: `${-(i * 0.7)}s`, animationDuration: `${6 + (i % 5)}s` }} />
        ))}

        <div className="split rk-content">
          <div>
            <Label>The career reality</Label>
            <H2>
              You entered the event industry to build a career. <span className="rk-shine">Not just to stay busy.</span>
            </H2>
            <div className="rk-eq" aria-hidden="true">
              {Array.from({ length: 32 }, (_, i) => (
                <i key={i} style={{ animationDelay: `${-((i * 7) % 13) / 10}s`, animationDuration: `${0.7 + (i % 4) * 0.2}s` }} />
              ))}
            </div>
          </div>

          <div>
            <p className="rk-hint" aria-live="polite">
              {picked.length ? `${picked.length} of ${LINES.length} sound like you` : 'Tap the ones that sound like you'}
            </p>
            <ul onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
              {LINES.map((line, i) => (
                <li key={line} className="rk-item" style={{ transitionDelay: `${i * 160}ms` }}>
                  <button type="button" aria-pressed={picked.includes(i)} onClick={() => toggle(i)}
                    onPointerEnter={() => setActive(i)}
                    onFocus={() => { setActive(i); setHold(true) }} onBlur={() => setHold(false)}
                    className={`rk-card ${active === i ? 'rk-on' : ''} ${picked.includes(i) ? 'rk-picked' : ''}`}>
                    <span className="rk-badge"><Check size={18} /></span>
                    <span>{line}</span>
                  </button>
                </li>
              ))}
            </ul>
            <p className="rk-punch">
              Working more does not automatically mean <span className="rk-shine">growing more.</span>
            </p>
          </div>
        </div>
      </div>
    </Section>
  )
}

const css = `
@property --a{syntax:'<angle>';initial-value:0deg;inherits:false}
.rk{position:relative;overflow:hidden;isolation:isolate;border-radius:28px;padding:clamp(1.5rem,5vw,4rem);color:#f8f1fa;
  background:radial-gradient(ellipse at 50% 120%,#602866,#22102a 55%,#110818)}
.rk h2,.rk h2 ~ *{color:inherit}
.rk-content{position:relative;z-index:2}
.rk-glow{position:absolute;inset:0;background:radial-gradient(320px circle at var(--x,70%) var(--y,30%),rgb(214 92 224/.25),transparent 70%)}
.rk-beam{position:absolute;top:-10%;width:220px;height:130%;transform-origin:top center;filter:blur(14px);mix-blend-mode:screen;
  background:linear-gradient(rgb(255 190 250/.45),transparent 80%);clip-path:polygon(46% 0,54% 0,100% 100%,0 100%);animation:rk-sweep 7s ease-in-out infinite alternate}
.rk-b1{left:0}.rk-b2{left:40%;animation-duration:9s;animation-delay:-3s;opacity:.6}.rk-b3{right:0;animation-duration:8s;animation-delay:-5s}
.rk-spark{position:absolute;bottom:-8px;width:4px;height:4px;border-radius:50%;background:#f5c76b;box-shadow:0 0 10px #f5c76b;animation:rk-rise linear infinite}
.rk-shine{background:linear-gradient(100deg,#f5c76b 20%,#fff 40%,#e879f9 60%,#f5c76b 80%);background-size:250% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent;animation:rk-shine 4s linear infinite}
.rk-eq{display:flex;align-items:flex-end;gap:4px;height:70px;margin-top:2.5rem}
.rk-eq i{flex:1;height:100%;border-radius:4px;transform-origin:bottom;background:linear-gradient(#f5c76b,#c04bd0 60%,#602866);animation:rk-beat ease-in-out infinite alternate}
.rk-hint{font-size:.875rem;opacity:.7;margin-bottom:.75rem}
.rk-item{margin-bottom:.9rem;opacity:0;transform:translateY(40px) scale(.94);transition:opacity .7s,transform .7s cubic-bezier(.2,1.4,.4,1)}
.rk-live .rk-item{opacity:1;transform:none}
.rk-card{display:flex;gap:1rem;align-items:center;width:100%;text-align:left;padding:1.15rem;cursor:pointer;color:inherit;border-radius:18px;border:2px solid transparent;
  background:linear-gradient(#24112c,#24112c) padding-box,linear-gradient(rgb(255 255 255/.14),rgb(255 255 255/.06)) border-box;transition:transform .35s,box-shadow .35s}
.rk-card.rk-on{transform:scale(1.035);box-shadow:0 0 36px rgb(216 90 230/.45);
  background:linear-gradient(#2d1436,#2d1436) padding-box,conic-gradient(from var(--a),#602866,#f5c76b,#fff,#e879f9,#602866) border-box;animation:rk-spin 2.5s linear infinite}
.rk-card:focus-visible{outline:3px solid #f5c76b;outline-offset:3px}
.rk-badge{display:grid;place-items:center;flex-shrink:0;width:38px;height:38px;border-radius:50%;border:1px solid #f5c76b;color:#f5c76b;transition:.4s}
.rk-picked .rk-badge{background:#f5c76b;color:#22102a;transform:rotate(360deg)}
.rk-punch{margin-top:1.5rem;font-size:1.4rem;font-weight:800}
.rk:not(.rk-live) *{animation-play-state:paused!important}
@keyframes rk-sweep{from{transform:rotate(-28deg)}to{transform:rotate(28deg)}}
@keyframes rk-rise{to{transform:translateY(-600px);opacity:0}}
@keyframes rk-shine{to{background-position:-250% 0}}
@keyframes rk-beat{from{transform:scaleY(.12)}to{transform:scaleY(1)}}
@keyframes rk-spin{to{--a:360deg}}
@media (prefers-reduced-motion:reduce){
  .rk *{animation:none!important;transition:none!important}
  .rk-spark{display:none}
}
`