import { Section, Label, H2 } from './ui'
export default function Idea() {
  return (
    <Section id="idea" className="cross bg-ink text-white">
      <div className="max-w-3xl">
        <Label>The big idea</Label>
        <H2>What if you didn't have to figure out your career <span className="text-marigold">alone?</span></H2>
        <p className="mt-5 max-w-xl text-lg">Bring a question from your last event. Hear how someone who’s been there handled it.</p>
      </div>
    </Section>
  )
}
