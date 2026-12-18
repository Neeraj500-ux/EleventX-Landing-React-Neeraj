import { Section, H2, Reveal } from './ui'
import { anotherYear, twelveMonths } from '../data'

export default function Cost() {
  return (
    <>
      <Section tone="ink">
        <Reveal className="max-w-3xl">
          <p className="font-semibold text-marigold">The biggest cost isn’t joining.</p>
          <H2 className="mt-2">It’s staying where you are for another year.</H2>
          <p className="mt-6 text-lg text-white/75">Think about it.</p>
        </Reveal>
        <ul className="mt-6 max-w-3xl space-y-3">
          {anotherYear.map((a, i) => (
            <Reveal key={a} delay={i * 0.05}>
              <li className="border-l-4 border-hibiscus pl-4 font-display text-xl font-bold leading-snug sm:text-2xl">{a}</li>
            </Reveal>
          ))}
        </ul>
        <Reveal className="mt-10 max-w-2xl space-y-3 text-white/80">
          <p>You don’t need to have everything figured out today. But you should start paying attention to where you’re going.</p>
          <p className="font-display text-xl font-bold text-marigold">Your next opportunity may start with one conversation.</p>
        </Reveal>
      </Section>

      <Section tone="mist">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <H2>Imagine yourself 12 months from now.</H2>
            <p className="mt-5 text-lg text-ink/75">What would change if you became...</p>
            <ul className="mt-5 flex flex-wrap gap-2.5">
              {twelveMonths.map((t) => <li key={t} className="rounded-full bg-white px-4 py-2 text-sm font-semibold shadow-sm">{t}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="space-y-4 self-center">
            <p className="font-display text-2xl font-bold">Now ask yourself: what happens if nothing changes?</p>
            <p className="text-lg text-ink/75">And then ask: what could happen if I start learning differently today?</p>
            <p className="font-display text-xl font-extrabold text-hibiscus">That’s the reason EleventX exists.</p>
          </Reveal>
        </div>
      </Section>
    </>
  )
}
