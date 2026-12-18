import { Section, H2, Reveal } from './ui'
import { groups, noise, purpose } from '../data'

export default function Difference() {
  return (
    <Section tone="mist">
      <Reveal className="max-w-3xl">
        <H2>This isn’t another WhatsApp group.</H2>
        <p className="mt-5 text-lg text-ink/75">You probably already have enough WhatsApp groups.</p>
      </Reveal>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        <Reveal className="rounded-3xl border-2 border-dashed border-ink/25 p-6 sm:p-8">
          <ul className="flex flex-wrap gap-2">
            {groups.map((g) => <li key={g} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold">{g}</li>)}
          </ul>
          <p className="mt-5 text-ink/70">And most of them are filled with:</p>
          <ul className="mt-3 space-y-1.5 font-display text-xl font-bold text-ink/45 line-through decoration-hibiscus decoration-2">
            {noise.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="rounded-3xl bg-ink p-6 text-white sm:p-8">
          <p className="font-display text-2xl font-extrabold text-marigold">EleventX is different.</p>
          <p className="mt-3 text-white/80">The purpose is simple:</p>
          <ul className="mt-4 grid grid-cols-2 gap-3">
            {purpose.map((p) => <li key={p} className="rounded-2xl bg-white/10 px-4 py-4 font-display text-xl font-extrabold sm:text-2xl">{p}</li>)}
          </ul>
          <p className="mt-5 text-white/80">Every interaction should help you move one step forward.</p>
        </Reveal>
      </div>
    </Section>
  )
}
