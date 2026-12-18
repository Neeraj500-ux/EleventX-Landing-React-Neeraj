import { Section, H2, Reveal } from './ui'
import { feelings, growthQuestions } from '../data'

export default function Problem() {
  return (
    <Section id="problem">
      <Reveal className="max-w-3xl">
        <H2>You entered the event industry to build a career. Not just to stay busy.</H2>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">
          You attend meetings. You coordinate vendors. You handle clients. You solve last-minute problems. You stay late. You manage pressure. You make things happen.
        </p>
        <p className="mt-6 text-lg text-ink/75">And yet, somewhere along the way, you may have started asking yourself:</p>
        <p className="mt-3 font-display text-3xl font-extrabold text-hibiscus sm:text-5xl">“Am I actually growing?”</p>
      </Reveal>

      <Reveal className="mt-12">
        <p className="font-display text-xl font-bold">Maybe you feel...</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {feelings.map((f) => (
            <li key={f} className="rounded-xl border-l-4 border-hibiscus bg-white px-4 py-4 text-[15px] font-medium leading-snug shadow-sm">{f}</li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mt-14 rounded-3xl bg-ink p-6 text-white sm:p-10">
        <p className="text-white/70">And here’s the uncomfortable truth:</p>
        <p className="mt-2 font-display text-2xl font-extrabold text-marigold [text-wrap:balance] sm:text-4xl">Working more does not automatically mean growing more.</p>
        <p className="mt-5 max-w-2xl text-white/80">The event industry rewards people who can do the work. But long-term career growth also requires you to know:</p>
        <ul className="mt-5 flex flex-wrap gap-2.5">
          {growthQuestions.map((q) => (
            <li key={q} className="rounded-full border border-white/25 px-4 py-2 text-sm font-semibold">{q}</li>
          ))}
        </ul>
        <p className="mt-8 font-display text-xl font-bold">That’s where EleventX comes in.</p>
      </Reveal>
    </Section>
  )
}
