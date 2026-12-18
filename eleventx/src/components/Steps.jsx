import { Section, H2, Reveal, Cta } from './ui'
import { steps, doubts } from '../data'

export default function Steps() {
  return (
    <>
      <Section id="how" tone="mist">
        <Reveal className="max-w-2xl">
          <H2>Joining takes less than a minute.</H2>
        </Reveal>
        <ol className="mt-10 grid gap-4 md:grid-cols-5">
          {steps.map((s, i) => (
            <Reveal key={s} delay={i * 0.06}>
              <li className="h-full rounded-2xl bg-white p-5 shadow-sm">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-ink font-display font-bold text-marigold">{i + 1}</span>
                <p className="mt-4 font-semibold leading-snug">{s}</p>
              </li>
            </Reveal>
          ))}
        </ol>
        <p className="mt-6 font-display text-xl font-bold">That’s it.</p>
      </Section>

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="text-sm font-semibold text-ink/60">For the person who is thinking...</p>
            <H2 className="mt-2">“Maybe I don’t need this.”</H2>
            <p className="mt-5 text-lg text-ink/75">Maybe you don’t. But ask yourself: are you completely satisfied with where your career is today? If the answer is yes, that’s great.</p>
            <p className="mt-5 font-semibold">If the answer is:</p>
            <ul className="mt-3 flex flex-wrap justify-center gap-2.5">
              {doubts.map((d) => <li key={d} className="rounded-full bg-mist px-4 py-2 text-[15px] font-semibold">{d}</li>)}
            </ul>
            <p className="mt-6 text-lg text-ink/75">Then maybe this community is worth exploring. You don’t have to commit to anything.</p>
            <p className="mt-2 font-display text-xl font-bold">Just come in. Learn. And decide for yourself.</p>
          </Reveal>
        </div>
      </Section>

      <Section tone="ink">
        <Reveal className="mx-auto max-w-3xl text-center">
          <H2>Your career deserves more than just another busy year.</H2>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/80">You already know how to handle events. Now it’s time to learn how to handle your career with the same intention.</p>
          <p className="mt-6 font-display text-xl font-bold text-marigold">Join EleventX — Free Career Growth Community for Event Professionals</p>
          <p className="mt-2 text-white/80">Live Masterclasses + Q&amp;A + Like-Minded Professionals</p>
          <div className="mt-7"><Cta>JOIN EleventX FREE</Cta></div>
          <p className="mt-4 text-sm text-white/70">₹0 | WhatsApp Community | Built for Event Professionals</p>
        </Reveal>
      </Section>
    </>
  )
}
