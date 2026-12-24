import { Section, Label, H2 } from './ui'
import { Check } from 'lucide-react'

export default function Problem() {
  return (
    <Section id="problem">
      <div className="split">
        <div>
          <Label>The career reality</Label>
          <H2>You entered the event industry to build a career. <span className="accent">Not just to stay busy.</span></H2>
        </div>
        <div>
          <ul className="divide-y divide-ink/10">
            {['You deliver the event, but someone else gets the credit.', 'You can run a show, but you’re unsure which skill to build next.', 'You’re ready for more responsibility. How do you ask for it?'].map(line => (
              <li key={line} className="flex gap-3 py-3"><Check className="shrink-0 text-[#602866]" />{line}</li>
            ))}
          </ul>
          <p className="mt-4 text-xl font-bold">Working more does not automatically mean growing more.</p>
        </div>
      </div>
    </Section>
  )
}
