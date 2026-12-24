import { Section, H2, Cta } from './ui'
import Privacy from './Privacy'

const steps = [
  'Click “Join EleventX Free”.',
  'Join the WhatsApp community.',
  'Start learning, asking questions and connecting.',
]

export default function FinalCta() {
  return (
    <>
      <Section id="join" className="bg-marigold text-center">
        <H2>Join EleventX today.</H2>
        <ol className="mx-auto my-7 grid max-w-4xl gap-4 text-left sm:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step} className="flex items-start gap-3 font-semibold">
              <span className="grid h-7 w-7 shrink-0 place-items-center bg-ink text-sm text-white">{i+1}</span>{step}
            </li>
          ))}
        </ol>
        <Cta className="inverse" />
        <p className="mt-4 text-sm">No fee. No pressure.</p>
      </Section>
      <footer className="bg-ink px-5 py-7 text-center text-sm text-white">
        <a href="#top"><img src="/Neeraj.png" alt="EleventX home" width="2172" height="724" className="mx-auto mb-3 w-40 bg-white" /></a>
        <p>Where Event Professionals Learn, Connect & Grow.</p>
        <Privacy />
      </footer>
    </>
  )
}
