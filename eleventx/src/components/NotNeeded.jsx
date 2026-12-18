import { X } from 'lucide-react'
import { Section, H2, Reveal } from './ui'
import { notNeeded } from '../data'

export default function NotNeeded() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <H2>You don’t need to...</H2>
          <ul className="mt-8 space-y-3">
            {notNeeded.map((n) => (
              <li key={n} className="flex items-center gap-3 text-[17px] font-medium">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-hibiscus/10 text-hibiscus"><X className="h-4 w-4" aria-hidden="true" /></span>
                {n}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.1} className="rounded-3xl bg-marigold p-8 text-ink sm:p-12">
          <p className="text-lg font-semibold">You simply need one thing:</p>
          <p className="mt-3 font-display text-3xl font-extrabold leading-tight sm:text-5xl">The willingness to grow.</p>
        </Reveal>
      </div>
    </Section>
  )
}
