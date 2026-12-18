import { Check } from 'lucide-react'
import { Section, H2, Reveal } from './ui'
import { imagine } from '../data'

export default function Idea() {
  return (
    <Section tone="mist">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <H2>What if you didn’t have to figure out your career alone?</H2>
          <p className="mt-6 text-lg text-ink/75">Imagine having a space where you could:</p>
          <ul className="mt-5 space-y-3">
            {imagine.map((i) => (
              <li key={i} className="flex gap-3 text-[17px] leading-snug">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-hibiscus" aria-hidden="true" />
                <span>{i}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-lg font-semibold">And most importantly... have a community that understands what working in events actually feels like.</p>
          <p className="mt-2 font-display text-2xl font-extrabold text-hibiscus">That’s EleventX.</p>
        </Reveal>

        <Reveal delay={0.1} className="self-center rounded-3xl bg-white p-7 shadow-xl shadow-ink/10 sm:p-10">
          <h3 className="font-display text-2xl font-extrabold sm:text-3xl">What is EleventX?</h3>
          <p className="mt-4 text-lg font-semibold">EleventX is a career-growth community for event professionals.</p>
          <p className="mt-3 text-ink/75">It is designed for people who don’t want to remain stuck at the same level for years.</p>
          <p className="mt-3 text-ink/75">Whether you are building your first few years of experience or already have several years behind you, EleventX gives you a place to learn, ask, connect and grow.</p>
          <p className="mt-5 text-ink/75">Think of it as your career-growth room. A place where you can step away from the daily rush and ask:</p>
          <p className="mt-3 border-l-4 border-marigold pl-4 font-display text-xl font-bold leading-snug">“What should I be doing differently to grow from here?”</p>
        </Reveal>
      </div>
    </Section>
  )
}
