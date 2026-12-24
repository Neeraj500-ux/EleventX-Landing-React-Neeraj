import { Section, H2 } from './ui'
import { Check } from 'lucide-react'

export default function Audience() {
  return (
    <Section id="audience">
      <div className="split">
        <div>
          <H2>EleventX is for you if…</H2>
          <ul className="mt-6 space-y-3">
            {['You’re starting out and want to build the right skills.', 'You’re experienced and ready to move from coordinating events to leading them.', 'You work with clients, vendors or teams and want to make better decisions.', 'You’re unsure what’s next or how to get recognised.'].map(line => (
              <li key={line} className="flex gap-3"><Check className="shrink-0 text-[#002f83]" />{line}</li>
            ))}
          </ul>
        </div>
        <div className="border-l-4 border-marigold pl-5">
          <h3 className="font-display text-2xl font-bold">What you don’t need</h3>
          <p className="my-3">A management title, ten years of experience, a personal brand or a perfect career plan.</p>
          <p className="font-display text-2xl font-bold">You simply need one thing: <span className="accent">The willingness to grow.</span></p>
        </div>
      </div>
    </Section>
  )
}
