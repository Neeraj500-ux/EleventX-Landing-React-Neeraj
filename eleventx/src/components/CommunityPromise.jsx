import { Section, H2, Reveal } from './ui'
import { promise, freeList } from '../data'

export default function CommunityPromise() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <H2>No unrealistic promises.</H2>
          <p className="mt-5 text-ink/75">We won’t tell you: “Join this group and become successful overnight.” That’s not how careers work. Instead, EleventX gives you something more useful:</p>
          <ul className="mt-5 space-y-2.5">
            {promise.map((p) => <li key={p} className="border-b border-ink/10 pb-2.5 text-[17px] font-semibold">{p}</li>)}
          </ul>
          <p className="mt-5 text-ink/75">Because small improvements, repeated consistently, can change the direction of a career.</p>
        </Reveal>

        <Reveal delay={0.1} className="relative overflow-hidden rounded-3xl bg-ink p-7 text-white sm:p-10">
          <p className="font-display text-xl font-bold text-marigold">Yes. It’s completely free.</p>
          <p className="mt-2 font-display text-7xl font-extrabold leading-none sm:text-8xl">₹0</p>
          <p className="mt-2 text-lg font-semibold">to join.</p>
          <p className="mt-5 text-white/80">No subscription. No joining fee. No complicated registration. No payment details. Just join the WhatsApp community.</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {freeList.map((f) => <li key={f} className="rounded-full border border-white/25 px-3.5 py-1.5 text-sm font-semibold">{f}</li>)}
          </ul>
          <p className="mt-5 text-white/80">See if EleventX is useful for you. There is no pressure.</p>
        </Reveal>
      </div>
    </Section>
  )
}
