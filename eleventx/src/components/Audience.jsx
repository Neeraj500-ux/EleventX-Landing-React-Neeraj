import { Section, H2, Reveal } from './ui'
import { audience } from '../data'

export default function Audience() {
  return (
    <Section>
      <Reveal className="max-w-2xl">
        <H2>EleventX is for you if...</H2>
      </Reveal>
      <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
        {audience.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={(i % 2) * 0.08}>
            <li className="flex gap-4 border-t border-ink/15 py-6">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-marigold"><Icon className="h-5 w-5" aria-hidden="true" /></span>
              <div>
                <h3 className="font-display text-lg font-bold leading-snug">{title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink/70">{text}</p>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </Section>
  )
}
